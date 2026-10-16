'use client';

/* eslint-disable react-hooks/immutability -- three.js uniforms, materials and the camera are mutated every frame by design (standard React Three Fiber pattern). */

import { Line } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { cities, GLOBE_RADIUS, heroState, latLonToVec3 } from './heroState';

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uProgress;
  uniform vec2 uMouse;
  uniform float uSize;
  uniform float uPixelRatio;
  attribute vec3 aGrid;
  attribute float aRandom;
  varying float vAlpha;
  varying float vHeat;

  mat3 rotY(float a) { float c = cos(a), s = sin(a); return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c); }
  mat3 rotX(float a) { float c = cos(a), s = sin(a); return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c); }

  void main() {
    // Organic globe: slow breathing noise along the normal, rotation follows time and pointer.
    vec3 sphere = position;
    float n = sin(sphere.x * 3.1 + uTime * 0.6) * sin(sphere.y * 2.7 + uTime * 0.45) * sin(sphere.z * 3.3 + uTime * 0.5);
    sphere += normalize(sphere) * n * 0.07;
    sphere = rotY(uTime * 0.08 + uMouse.x * 0.35) * rotX(0.35 - uMouse.y * 0.2) * sphere;

    // Digitalize: each particle travels to its grid slot, slightly staggered by aRandom.
    float p = smoothstep(0.0, 1.0, clamp(uProgress * 1.25 - aRandom * 0.25, 0.0, 1.0));
    vec3 pos = mix(sphere, aGrid, p);

    // Pointer ripple: particles near the cursor swell outward and light up.
    vec2 m = uMouse * vec2(3.2, 1.9);
    float d = distance(pos.xy, m);
    float ripple = exp(-d * d * 2.4);
    pos += normalize(pos + 1e-4) * ripple * 0.28 * (1.0 - p);
    pos.z += ripple * 0.5 * p;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPixelRatio * (1.0 + ripple * 1.2) / -mv.z;

    float depth = clamp(pos.z / ${GLOBE_RADIUS.toFixed(2)} * 0.5 + 0.5, 0.0, 1.0);
    vAlpha = mix(0.18 + depth * 0.82, 0.7, p);
    vHeat = ripple;
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uAccent;
  uniform float uOpacity;
  varying float vAlpha;
  varying float vHeat;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float soft = smoothstep(0.5, 0.05, d);
    vec3 color = mix(uColor, uAccent, clamp(vHeat * 1.5, 0.0, 1.0));
    gl_FragColor = vec4(color, soft * vAlpha * uOpacity);
  }
`;

function buildGeometry(count: number) {
  const sphere = new Float32Array(count * 3);
  const grid = new Float32Array(count * 3);
  const random = new Float32Array(count);
  const golden = Math.PI * (3 - Math.sqrt(5));
  const cols = Math.round(Math.sqrt(count * 1.9));
  const rows = Math.ceil(count / cols);
  const width = 8.4;
  const height = width / 1.9;

  for (let i = 0; i < count; i++) {
    // Fibonacci sphere: evenly distributed points.
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    sphere.set([Math.cos(theta) * r * GLOBE_RADIUS, y * GLOBE_RADIUS, Math.sin(theta) * r * GLOBE_RADIUS], i * 3);

    const col = i % cols;
    const row = Math.floor(i / cols);
    grid.set([(col / (cols - 1) - 0.5) * width, (0.5 - row / (rows - 1)) * height, 0], i * 3);
    random[i] = Math.random();
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(sphere, 3));
  geometry.setAttribute('aGrid', new THREE.BufferAttribute(grid, 3));
  geometry.setAttribute('aRandom', new THREE.BufferAttribute(random, 1));
  return geometry;
}

function arcPoints(from: [number, number, number], to: [number, number, number]) {
  const a = new THREE.Vector3(...from);
  const b = new THREE.Vector3(...to);
  const mid = a.clone().add(b).multiplyScalar(0.5);
  mid.setLength(GLOBE_RADIUS * (1.25 + a.distanceTo(b) * 0.12));
  return new THREE.QuadraticBezierCurve3(a, mid, b).getPoints(48);
}

function Globe({ dark, count }: { dark: boolean; count: number }) {
  const geometry = useMemo(() => buildGeometry(count), [count]);
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
        uniforms: {
          uTime: { value: 0 },
          uProgress: { value: 0 },
          uMouse: { value: new THREE.Vector2() },
          uSize: { value: 26 },
          uPixelRatio: { value: 1 },
          uColor: { value: new THREE.Color() },
          uAccent: { value: new THREE.Color() },
          uOpacity: { value: 1 },
        },
      }),
    []
  );
  const markers = useRef<THREE.Group>(null);
  const arcMaterials = useRef<THREE.Material[]>([]);
  const pulse = useRef<THREE.Mesh>(null);
  const { gl, camera } = useThree();
  const mouse = useRef(new THREE.Vector2());

  const addis = latLonToVec3(cities.addis.lat, cities.addis.lon);
  const arcs = useMemo(
    () => [cities.denver, cities.rome].map((city) => arcPoints(addis, latLonToVec3(city.lat, city.lon))),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useEffect(() => {
    material.uniforms.uColor.value.set(dark ? '#e4e4e7' : '#1c1917');
    material.uniforms.uAccent.value.set(dark ? '#3b82f6' : '#2563eb');
    material.uniforms.uOpacity.value = dark ? 1 : 0.85;
    material.blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
    material.needsUpdate = true;
  }, [dark, material]);

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material]
  );

  useFrame((state, delta) => {
    const u = material.uniforms;
    u.uTime.value += delta;
    u.uPixelRatio.value = gl.getPixelRatio();
    mouse.current.lerp(new THREE.Vector2(heroState.mouse.x, heroState.mouse.y), 0.06);
    u.uMouse.value.copy(mouse.current);
    u.uProgress.value += (heroState.progress - u.uProgress.value) * 0.08;
    const p = u.uProgress.value;

    // Scroll-driven camera: dolly in and tilt slightly as the globe becomes a grid.
    camera.position.z = 6.2 - p * 1.4;
    camera.position.y = -p * 0.3;
    camera.lookAt(0, 0, 0);

    if (markers.current) {
      // Same rotation order as the shader (Y then X), so markers sit on the globe.
      markers.current.rotation.set(0.35 - mouse.current.y * 0.2, u.uTime.value * 0.08 + mouse.current.x * 0.35, 0, 'YXZ');
      markers.current.visible = p < 0.95;
    }
    const fade = Math.max(0, 1 - p * 2.2);
    arcMaterials.current.forEach((m) => (m.opacity = fade * 0.9));
    if (pulse.current) {
      const s = 1 + ((state.clock.elapsedTime * 0.8) % 1) * 2.5;
      pulse.current.scale.setScalar(s);
      (pulse.current.material as THREE.MeshBasicMaterial).opacity = fade * (1 - ((state.clock.elapsedTime * 0.8) % 1));
    }
  });

  const accent = dark ? '#3b82f6' : '#2563eb';

  return (
    <>
      <points geometry={geometry} material={material} />
      <group ref={markers}>
        {arcs.map((points, i) => (
          <Line
            key={i}
            points={points}
            color={accent}
            lineWidth={1.4}
            transparent
            ref={(line) => {
              if (line) arcMaterials.current[i] = line.material as THREE.Material;
            }}
          />
        ))}
        <mesh position={addis}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshBasicMaterial color={accent} />
        </mesh>
        <mesh ref={pulse} position={addis}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshBasicMaterial color={accent} transparent />
        </mesh>
      </group>
    </>
  );
}

export default function ParticleGlobe({ dark, active }: { dark: boolean; active: boolean }) {
  const count = typeof navigator !== 'undefined' && (navigator.hardwareConcurrency ?? 8) >= 8 ? 9000 : 6000;
  return (
    <Canvas
      camera={{ position: [0, 0, 6.2], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      frameloop={active ? 'always' : 'never'}
      aria-hidden
    >
      <Globe dark={dark} count={count} />
    </Canvas>
  );
}
