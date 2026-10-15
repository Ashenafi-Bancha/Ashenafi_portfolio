import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import AISkills from './components/AISkills';
import Projects from './components/Projects';
import Clients from './components/Clients';
import Experience from './components/Experience';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <a
          href="#about"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
        >
          Skip to content
        </a>
        <div className="relative min-h-screen overflow-x-clip">
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <AISkills />
            <Projects />
            <Clients />
            <Experience />
            <Education />
            <Certifications />
            <Resume />
            <Contact />
          </main>
          <Footer />
        </div>
      </MotionConfig>
    </ThemeProvider>
  );
}

export default App;
