'use client';

import { useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Box,
  Clock,
  Droplets,
  LayoutGrid,
  Package,
  Shield,
  Sun,
  Trash2,
  Youtube,
} from 'lucide-react';

type Category = 'all' | 'iot' | 'data-science' | 'web-dev' | 'mobile';

interface Project {
  title: string;
  description: string;
  category: Exclude<Category, 'all'>;
  language: string;
  langColor: string;
  githubUrl: string;
  youtubeUrl?: string;
  badges: string[];
  icon: 'shield' | 'clock' | 'book' | 'grid' | 'sun' | 'trash' | 'box' | 'droplets' | 'package';
}

const PROJECTS: Project[] = [
  {
    title: 'AquaSentry',
    description:
      'Perangkat IoT Portabel Berbasis ESP32 dan Algoritma Random Forest untuk Skrining Dini Kualitas Air.',
    category: 'iot',
    language: 'C++ / Python',
    langColor: '#0ea5e9',
    githubUrl: 'https://github.com/fanTaux/AquaSentry',
    badges: ['Public'],
    icon: 'droplets',
  },
  {
    title: 'KartonKu',
    description:
      'Smart Mobile Inventory Management System for Tissue Resellers to Automate Stock Tracking and Transactions.',
    category: 'mobile',
    language: 'Mobile App',
    langColor: '#10b981',
    githubUrl: 'https://github.com/fanTaux/KartonKu',
    badges: ['Public'],
    icon: 'package',
  },
  {
    title: 'FloodEarlyWarningSystemProject',
    description:
      'IoT-Based Flood Early Warning System using Thinger.io for Real-Time Data Visualization.',
    category: 'iot',
    language: 'C++',
    langColor: '#f34b7d',
    githubUrl: 'https://github.com/fanTaux/FloodEarlyWarningSystemProject',
    badges: ['Public'],
    icon: 'shield',
  },
  {
    title: 'FeedMeSmartFeeder',
    description:
      'Automation of Animal Feed & Water Feeding for Modern Chicken Farm based on IoT.',
    category: 'iot',
    language: 'C++',
    langColor: '#f34b7d',
    githubUrl: 'https://github.com/fanTaux/FeedMeSmartFeeder',
    badges: ['Public'],
    icon: 'clock',
  },
  {
    title: 'GoogleCollabQC2025',
    description:
      'Collection of Quality Control notebooks for PKKMB & Startup Academy 2025 Programs.',
    category: 'data-science',
    language: 'Jupyter Notebook',
    langColor: '#DA5B0B',
    githubUrl: 'https://github.com/fanTaux/GoogleCollabQC2025',
    badges: ['Public'],
    icon: 'book',
  },
  {
    title: 'ProjectWebsiteMITI',
    description:
      'IoT Hardware Component Marketplace for Better Future — a full web project.',
    category: 'web-dev',
    language: 'HTML',
    langColor: '#e34c26',
    githubUrl: 'https://github.com/fanTaux/ProjectWebsiteMITI',
    badges: ['Public'],
    icon: 'grid',
  },
  {
    title: 'PollutionImpactOnSolar',
    description:
      'Solar Power Prediction based on Air Pollution using data science and ML models.',
    category: 'data-science',
    language: 'Python',
    langColor: '#3572A5',
    githubUrl: 'https://github.com/fanTaux/PollutionImpactOnSolar',
    badges: ['Public'],
    icon: 'sun',
  },
  {
    title: 'SmartTrashBinProject',
    description:
      'An IoT-powered smart trash bin system for automated waste monitoring and management.',
    category: 'iot',
    language: 'C++',
    langColor: '#f34b7d',
    githubUrl: 'https://github.com/fanTaux/SmartTrashBinProject',
    badges: ['Public'],
    icon: 'trash',
  },
  {
    title: 'ESim3d-Website',
    description: 'Next-Gen 3D Electronics Simulation Platform.',
    category: 'web-dev',
    language: 'React.JS',
    langColor: '#0284c7',
    githubUrl: 'https://github.com/fanTaux/ESim3d-Website',
    badges: ['Public'],
    icon: 'box',
  },
  {
    title: 'FungiGuard-Website',
    description:
      'FungiGuard: Smart Portable IoT Berbasis Algoritma LightGBM untuk Prediksi Dini Risiko Pertumbuhan Jamur Hunian.',
    category: 'iot',
    language: 'Python / C++',
    langColor: '#3572A5',
    githubUrl: 'https://github.com/fanTaux/FungiGuard-Website',
    youtubeUrl: 'https://www.youtube.com/watch?v=1gaJZann8jM',
    badges: ['Competition', 'Collab', 'Public'],
    icon: 'shield',
  },
];

const FILTERS: { label: string; value: Category }[] = [
  { label: 'All', value: 'all' },
  { label: 'IoT', value: 'iot' },
  { label: 'Data Science', value: 'data-science' },
  { label: 'Web Dev', value: 'web-dev' },
  { label: 'Mobile', value: 'mobile' },
];

function ProjectIcon({ icon }: { icon: Project['icon'] }) {
  const cls = 'w-5 h-5 text-brand-primary';
  switch (icon) {
    case 'shield':
      return <Shield className={cls} />;
    case 'clock':
      return <Clock className={cls} />;
    case 'book':
      return <BookOpen className={cls} />;
    case 'grid':
      return <LayoutGrid className={cls} />;
    case 'sun':
      return <Sun className={cls} />;
    case 'trash':
      return <Trash2 className={cls} />;
    case 'box':
      return <Box className={cls} />;
    case 'droplets':
      return <Droplets className={cls} />;
    case 'package':
      return <Package className={cls} />;
  }
}

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<Category>('all');

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section
      id="work"
      data-cursor-theme="light"
      className="relative py-28 px-6 sm:px-10 lg:px-14 bg-brand-primary-alt text-brand-primary bg-tech-grid-light"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-sekunder-alt font-semibold mb-3">
              // GitHub Repositories
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-primary tracking-tight mb-4">
              Selected Projects
            </h2>
            <p className="text-brand-accent-alt/85 text-base sm:text-lg leading-relaxed">
              A showcase of systems I&apos;ve built, bridging hardware sensors and scalable data
              pipelines with real-world problem solving.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.value;
              return (
                <button
                  key={filter.value}
                  onClick={() => setActiveFilter(filter.value)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-brand-primary text-brand-accent shadow-md'
                      : 'bg-brand-sekunder text-brand-sekunder-alt border border-brand-primary/15 hover:border-brand-primary/40'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.title}
              className="group relative flex flex-col justify-between rounded-2xl bg-brand-sekunder border border-brand-primary/10 p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-brand-sekunder-alt/40 transition-all duration-300"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-brand-accent/25 border border-brand-accent/50 flex items-center justify-center">
                    <ProjectIcon icon={project.icon} />
                  </div>
                  <div className="flex flex-wrap justify-end gap-1.5">
                    {project.badges.map((badge) => (
                      <span
                        key={badge}
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                          badge === 'Competition'
                            ? 'bg-brand-accent text-brand-primary'
                            : badge === 'Collab'
                            ? 'bg-brand-sekunder-alt text-white'
                            : 'bg-brand-primary/10 text-brand-primary'
                        }`}
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="font-display text-lg font-bold text-brand-primary mb-2 break-words group-hover:text-brand-sekunder-alt transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-brand-accent-alt/85 leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              <div className="pt-4 border-t border-brand-primary/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: project.langColor }}
                  />
                  <span className="text-xs font-mono font-medium text-brand-accent-alt">
                    {project.language}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  {project.youtubeUrl && (
                    <a
                      href={project.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:text-rose-700"
                    >
                      <Youtube className="w-4 h-4" />
                      Video
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-brand-primary hover:text-brand-sekunder-alt"
                  >
                    GitHub
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
