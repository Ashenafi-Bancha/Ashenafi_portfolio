import { About } from '@/components/sections/About';
import { AllWork } from '@/components/sections/AllWork';
import { Certifications } from '@/components/sections/Certifications';
import { Chapter } from '@/components/sections/Chapter';
import { Contact } from '@/components/sections/Contact';
import { Experience } from '@/components/sections/Experience';
import { GitHubActivity } from '@/components/sections/GitHubActivity';
import { Hero, MarqueeBand } from '@/components/sections/Hero';
import { Process } from '@/components/sections/Process';
import { SelectedWork } from '@/components/sections/SelectedWork';
import { Services } from '@/components/sections/Services';
import { TechStack } from '@/components/sections/TechStack';
import { Testimonials } from '@/components/sections/Testimonials';
import { Translation } from '@/components/sections/Translation';

// Static page, regenerated every 6 hours so the GitHub section stays fresh.
export const revalidate = 21600;

export default function Home() {
  return (
    <>
      <Hero />
      <MarqueeBand />
      <About />

      {/* Part 01: software engineering */}
      <Chapter
        id="software"
        part="Part 01"
        title="Software"
        accent="engineering."
        description="Websites, web apps, SaaS platforms, mobile apps and business systems for clients in Ethiopia and the USA."
        contents={['Services', 'Selected work', 'All projects', 'Process', 'Tech stack', 'GitHub']}
      />
      <Services />
      <SelectedWork />
      <AllWork />
      <Process />
      <TechStack />
      <GitHubActivity />

      {/* Part 02: Wolaita translation (warm accent so it never blends with the software work) */}
      <div className="theme-translation translation-band">
        <Chapter
          id="translation-chapter"
          part="Part 02"
          title="Wolaita"
          accent="translation."
          description="English and Amharic into Wolaita: accurate, culturally sensitive translation of apps, websites and film."
          contents={['Language pairs', 'Strengths', 'Translation projects', 'Digitalizing Wolaita']}
        />
        <Translation />
      </div>

      <Experience />
      <Certifications />
      <Testimonials />
      <Contact />
    </>
  );
}
