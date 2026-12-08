import {
  ArrowRight,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Palette,
} from 'lucide-react';
import LanyardClient from '@/components/LanyardClient';
import TerminalSimulator from '@/components/TerminalSimulator';
import ProjectsSection from '@/components/ProjectsSection';

const CERTIFICATIONS = [
  {
    title: 'Getting Started with Data',
    provider: 'IBM SkillsBuild',
    href: 'https://www.credly.com/badges/bb253bba-e7ac-4613-837a-9d896fed0142',
    img: 'https://images.credly.com/images/9a6e098a-618a-4e5a-8e8e-364a66b2f3de/linkedin_thumb_Getting_20Started_20With_20Data_20Badge.png',
  },
  {
    title: 'Data Literacy',
    provider: 'IBM SkillsBuild',
    href: 'https://www.credly.com/badges/9a3acefd-a8e2-4a25-a3ec-522de0a9a745',
    img: 'https://images.credly.com/images/d1780852-c077-4ba5-99ef-0ec4604a0786/linkedin_thumb_DataLiteracy_BadgeEmblem.png',
  },
];

const TECH_CATEGORIES = [
  {
    title: 'Programming Language',
    icon: Code2,
    items: [
      {
        name: 'Python',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
      },
      {
        name: 'C++',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg',
      },
      {
        name: 'Matlab',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/matlab/matlab-original.svg',
      },
    ],
  },
  {
    title: 'Embedded Software',
    icon: Cpu,
    items: [
      {
        name: 'Arduino Uno IDE',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/arduino/arduino-original.svg',
      },
      { name: 'Multisim', logo: '/assets/multisim.jpg' },
      { name: 'Logisim', logo: '/assets/logisim.jpg' },
      { name: 'Microchip Studio', logo: '/assets/microchip.jpg' },
    ],
  },
  {
    title: 'Databases',
    icon: Database,
    items: [
      {
        name: 'MySQL',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg',
      },
      {
        name: 'PostgreSQL',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg',
      },
      {
        name: 'MongoDB',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg',
      },
    ],
  },
  {
    title: 'Website',
    icon: Globe,
    items: [
      {
        name: 'HTML',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg',
      },
      {
        name: 'CSS',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg',
      },
      {
        name: 'JavaScript',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
      },
      {
        name: 'React.JS',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
      },
    ],
  },
  {
    title: 'Multimedia Tools',
    icon: Palette,
    items: [
      {
        name: 'Figma',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg',
      },
      {
        name: 'Adobe Premiere Pro',
        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/premierepro/premierepro-original.svg',
      },
      { name: 'Canva', logo: '/assets/canva.jpg' },
      { name: 'Tableau', logo: '/assets/tableau.jpg' },
    ],
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-brand-primary text-brand-primary-alt">
      {/* NAVBAR */}
      <header
        data-cursor-theme="dark"
        className="sticky top-0 z-50 backdrop-blur-md bg-brand-primary/85 border-b border-brand-primary-alt/10"
      >
        <nav className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14 h-16 flex items-center justify-between">
          <a
            href="#hero"
            className="font-display font-extrabold text-lg tracking-tight text-brand-primary-alt flex items-center gap-2"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-brand-accent" />
            Faris Arinanta
          </a>

          <div className="flex items-center gap-6 sm:gap-8">
            <a
              href="#work"
              className="text-sm font-medium text-brand-primary-alt/80 hover:text-brand-accent transition-colors"
            >
              Work
            </a>
            <a
              href="#about"
              className="text-sm font-medium text-brand-primary-alt/80 hover:text-brand-accent transition-colors"
            >
              About
            </a>
            <a
              href="#contact"
              className="text-sm font-medium text-brand-primary-alt/80 hover:text-brand-accent transition-colors"
            >
              Contact
            </a>
            <a
              href="https://github.com/fanTaux"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-brand-accent text-brand-primary text-xs sm:text-sm font-bold hover:brightness-105 transition"
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>
          </div>
        </nav>
      </header>

      {/* HERO SECTION WITH 3D INTERACTIVE LANYARD */}
      <section
        id="hero"
        data-cursor-theme="dark"
        className="relative overflow-hidden bg-brand-primary bg-tech-grid pt-10 pb-16 lg:py-0"
      >
        {/* Ambient moodboard radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-brand-sekunder-alt/40 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-10 w-[360px] h-[360px] rounded-full bg-brand-accent/10 blur-[120px]"
        />

        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-14 lg:min-h-[calc(100vh-4rem)]">
          {/* Left Column: Intro, CTA, Terminal, Certifications */}
          <div className="lg:col-span-6 py-8 lg:py-16 space-y-8 z-10">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-brand-accent-alt/90 border border-brand-primary-alt/15 text-xs font-mono text-brand-sekunder">
              <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
              Open to Opportunities
            </div>

            <div>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.03] text-brand-sekunder">
                Faris
                <br />
                <span className="text-brand-accent">Arinanta.</span>
              </h1>
              <p className="mt-5 text-base sm:text-lg text-brand-primary-alt/85 max-w-xl leading-relaxed">
                Assistant Coordinator at{' '}
                <strong className="text-brand-sekunder font-semibold">RES Lab</strong> · IoT
                Learner · Computer Engineering Student at{' '}
                <strong className="text-brand-sekunder font-semibold">
                  Universitas Brawijaya
                </strong>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-accent text-brand-primary font-bold text-sm hover:brightness-105 transition shadow-lg shadow-brand-accent/20"
              >
                See My Work
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-brand-primary-alt/30 text-brand-primary-alt font-semibold text-sm hover:bg-brand-sekunder-alt/50 transition"
              >
                About Me
              </a>
            </div>

            <TerminalSimulator />

            {/* Featured Certifications */}
            <div className="pt-2">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-brand-accent/90 mb-3">
                // Featured Certifications
              </p>
              <div className="flex flex-wrap gap-3">
                {CERTIFICATIONS.map((cert) => (
                  <a
                    key={cert.title}
                    href={cert.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-brand-sekunder-alt/60 border border-brand-primary-alt/15 hover:border-brand-accent/60 transition"
                  >
                    <img
                      src={cert.img}
                      alt={cert.title}
                      className="w-10 h-10 rounded-lg object-contain bg-white/95 p-0.5"
                    />
                    <div>
                      <div className="text-xs font-bold text-brand-sekunder group-hover:text-brand-accent transition-colors">
                        {cert.title}
                      </div>
                      <div className="text-[11px] text-brand-primary-alt/70 flex items-center gap-1">
                        {cert.provider}
                        <ExternalLink className="w-3 h-3" />
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive 3D Lanyard ID Card */}
          <div className="lg:col-span-6 relative h-[560px] sm:h-[640px] lg:h-[740px] flex flex-col items-center justify-center">
            <div className="w-full h-full rounded-3xl border border-brand-primary-alt/10 bg-gradient-to-b from-brand-sekunder-alt/20 to-brand-accent-alt/15 backdrop-blur-[2px] overflow-hidden relative">
              <LanyardClient
                name="Faris Arinanta"
                role="Embedded Systems & IoT Engineer"
                affiliation="FILKOM UB"
                status="AVAILABLE"
                photoUrl="/assets/profile.jpg"
              />
              <div className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-brand-accent-alt/90 border border-brand-primary-alt/15 text-xs font-mono text-brand-primary-alt/85 whitespace-nowrap">
                Drag, pull &amp; swing the 3D pass
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <ProjectsSection />

      {/* ABOUT & TECH STACK SECTION */}
      <section
        id="about"
        data-cursor-theme="dark"
        className="py-28 px-6 sm:px-10 lg:px-14 bg-brand-primary text-brand-primary-alt"
      >
        <div className="max-w-[1400px] mx-auto space-y-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7 space-y-5">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-accent">
                // Who I Am
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-sekunder leading-tight">
                Engineer by study,
                <br />
                builder by passion.
              </h2>
              <p className="text-brand-primary-alt/85 leading-relaxed text-base sm:text-lg">
                I&apos;m a Computer Engineering student at Universitas Brawijaya specializing in
                Embedded Systems and Data Engineering. As Assistant Coordinator at RES Lab, I guide
                students and lead the development of robust IoT architectures and data pipelines.
              </p>
              <p className="text-brand-primary-alt/80 leading-relaxed text-base sm:text-lg">
                I believe great engineers think in systems. Whether optimizing a sensor
                network&apos;s power consumption or architecting a machine learning workflow, I
                bring clarity, precision, and a problem-solving mindset to every project.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl p-7 bg-brand-sekunder-alt border border-brand-primary-alt/15 shadow-xl space-y-4">
                <div className="inline-block px-3 py-1 rounded-full bg-brand-accent text-brand-primary text-xs font-bold">
                  Assistant Coordinator
                </div>
                <h3 className="font-display text-2xl font-extrabold text-brand-sekunder">
                  RES Lab — FILKOM UB
                </h3>
                <p className="text-sm text-brand-primary-alt/85 leading-relaxed">
                  Robotics and Embedded System Laboratory — supporting research, guiding students,
                  and building hands-on IoT projects at Universitas Brawijaya.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {[
                    'IoT',
                    'Embedded Systems',
                    'Robotics',
                    'Thinger.io',
                    'Arduino',
                    'Python',
                    'Data Science',
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-lg bg-brand-accent-alt text-brand-sekunder text-xs font-mono border border-brand-primary-alt/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="space-y-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-accent mb-2">
                // My Toolkit
              </p>
              <h3 className="font-display text-3xl font-extrabold text-brand-sekunder mb-2">
                Tech Stack
              </h3>
              <p className="text-brand-primary-alt/80 text-sm sm:text-base">
                A categorized overview of the technologies, tools, and databases I use to build
                end-to-end systems.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {TECH_CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                return (
                  <div
                    key={cat.title}
                    className="rounded-2xl p-6 bg-brand-accent-alt border border-brand-primary-alt/10 hover:border-brand-accent/40 transition"
                  >
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-10 h-10 rounded-xl bg-brand-sekunder-alt flex items-center justify-center text-brand-accent">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h4 className="font-display font-bold text-lg text-brand-sekunder">
                        {cat.title}
                      </h4>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {cat.items.map((item) => (
                        <div
                          key={item.name}
                          className="flex items-center gap-2.5 p-2.5 rounded-xl bg-brand-primary/60 border border-brand-primary-alt/10"
                        >
                          <img
                            src={item.logo}
                            alt={item.name}
                            className="w-6 h-6 rounded object-contain shrink-0"
                          />
                          <span className="text-xs font-medium text-brand-primary-alt truncate">
                            {item.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        data-cursor-theme="light"
        className="py-20 px-6 bg-brand-sekunder text-brand-primary border-t border-brand-primary/10"
      >
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-sekunder-alt font-semibold">
              // Get In Touch
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-brand-primary">
              Let&apos;s Connect
            </h2>
            <p className="text-brand-accent-alt/85 max-w-xl mx-auto">
              Whether you have a question, a project idea, or just want to say hi, I&apos;ll try
              my best to get back to you!
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://www.linkedin.com/in/farisarinanta/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-brand-primary text-brand-sekunder font-semibold text-sm hover:bg-brand-sekunder-alt transition shadow-md"
            >
              <Linkedin className="w-5 h-5 text-brand-accent" />
              LinkedIn
            </a>
            <a
              href="https://www.instagram.com/farisarnta_"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-brand-primary text-brand-sekunder font-semibold text-sm hover:bg-brand-sekunder-alt transition shadow-md"
            >
              <Instagram className="w-5 h-5 text-brand-accent" />
              Instagram
            </a>
            <a
              href="https://github.com/fanTaux"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-brand-accent text-brand-primary font-bold text-sm hover:brightness-105 transition shadow-md"
            >
              <Github className="w-5 h-5" />
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        data-cursor-theme="dark"
        className="py-8 px-6 bg-brand-primary border-t border-brand-primary-alt/10 text-center text-xs text-brand-primary-alt/70"
      >
        <p>
          Designed &amp; built by{' '}
          <a
            href="https://github.com/fanTaux"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-accent font-semibold hover:underline"
          >
            Faris Arinanta
          </a>{' '}
          · Computer Engineering, Universitas Brawijaya
        </p>
      </footer>
    </div>
  );
}
