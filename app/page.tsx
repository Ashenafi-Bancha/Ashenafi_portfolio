import { About } from '@/components/sections/About';
import { AllWork } from '@/components/sections/AllWork';
import { Certifications } from '@/components/sections/Certifications';
import { Contact } from '@/components/sections/Contact';
import { Experience } from '@/components/sections/Experience';
import { GitHubActivity } from '@/components/sections/GitHubActivity';
import { Hero, MarqueeBand } from '@/components/sections/Hero';
import { Process } from '@/components/sections/Process';
import { SelectedWork } from '@/components/sections/SelectedWork';
import { Services } from '@/components/sections/Services';
import { TechStack } from '@/components/sections/TechStack';
import { Testimonials } from '@/components/sections/Testimonials';

// Static page, regenerated every 6 hours so the GitHub section stays fresh.
export const revalidate = 21600;

export default function Home() {
  return (
    <>
      <Hero />
      <MarqueeBand />
      <About />
      <Services />
      <SelectedWork />
      <AllWork />
      <Process />
      <TechStack />
      <GitHubActivity />
      <Experience />
      <Certifications />
      <Testimonials />
      <Contact />
    </>
  );
}
