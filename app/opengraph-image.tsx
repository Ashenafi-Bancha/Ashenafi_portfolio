import { profile } from '@/content/profile';
import { ogSize, renderOgImage } from '@/lib/og';

export const alt = `${profile.fullName}: ${profile.title}`;
export const size = ogSize;
export const contentType = 'image/png';

export default function Image() {
  return renderOgImage({ eyebrow: 'Portfolio', title: profile.fullName, subtitle: profile.mission });
}
