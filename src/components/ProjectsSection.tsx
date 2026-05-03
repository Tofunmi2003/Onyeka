'use client'

import ProjectCard from './ProjectCard'
import { useState } from 'react'

const projectsData = [
  {
    id: 1,
    title: 'Vouch',
    tagline: 'AI-Powered SaaS Platform',
    category: 'SaaS/AI',
    problem: 'Businesses struggle with verification processes that are time-consuming and prone to human error.',
    action: 'Built a full-stack SaaS platform using Next.js with integrated AI verification logic. Implemented real-time processing pipeline and secure data handling with MongoDB and Node.js backend.',
    result: 'Reduced verification time by 80%. Successfully handling 10,000+ daily transactions with 99.9% uptime.',
    techStack: ['Next.js', 'TypeScript', 'MongoDB', 'Node.js', 'AI/ML', 'Tailwind CSS'],
    links: {
      github: 'https://github.com',
      demo: 'https://vouch-m1xm.vercel.app/',
    },
  },
  {
    id: 2,
    title: 'Student Result Tracker',
    tagline: 'Relational Data Persistence System',
    category: 'Data Systems',
    problem: 'Manual result tracking is prone to human error, data loss, and inefficient retrieval. No centralized system.',
    action: 'Designed a full-stack engine with PHP and MySQL. Implemented schema migration for database evolution, floating-point CGPA calculations, and data integrity constraints. Built responsive HTML/CSS frontend.',
    result: 'Successfully manages records for 500+ students. Zero data loss, automated CGPA calculations, and instant result retrieval.',
    techStack: ['PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS', 'Database Design'],
    links: {
      github: 'https://github.com',
    },
  },
  {
    id: 3,
    title: 'VirtuEase',
    tagline: 'SaaS Marketing & Growth Platform',
    category: 'Marketing',
    problem: 'Virtual event platforms lack robust engagement tools and fail to convert attendees into customers.',
    action: 'Created landing pages with conversion optimization, implemented lead magnet systems, and built email automation workflows using Next.js and Tailwind CSS.',
    result: 'Achieved 35% conversion rate, 50,000+ qualified leads generated.',
    techStack: ['Next.js', 'Tailwind CSS', 'React', 'Email APIs', 'Analytics'],
    links: {
      demo: 'https://virtuease.example.com',
    },
  },
  {
    id: 4,
    title: 'E-Commerce Dashboard',
    tagline: 'Full-Stack Analytics & Inventory System',
    category: 'Full Stack',
    problem: 'E-commerce platforms needed real-time inventory tracking and analytics without a unified dashboard.',
    action: 'Built React frontend with Tailwind CSS for responsiveness. Implemented Express.js backend with real-time WebSocket updates for inventory sync. Used MongoDB for flexible schema design.',
    result: 'Real-time inventory updates reducing stock discrepancies by 95%. Dashboard performance optimized to load in <1s.',
    techStack: ['React', 'Express.js', 'MongoDB', 'WebSockets', 'Tailwind CSS'],
    links: {
      github: 'https://github.com',
      demo: 'https://dashboard.example.com',
    },
  },
]

export default function ProjectsSection() {
  const [filterCategory, setFilterCategory] = useState<string | null>(null)

  const categories = Array.from(new Set(projectsData.map((p) => p.category)))
  const filteredProjects = filterCategory
    ? projectsData.filter((p) => p.category === filterCategory)
    : projectsData

  return (
    <section id="projects" className="py-32 sm:py-48 bg-gradient-to-b from-[#0c0c0c] via-[#101010] to-[#121212] border-t border-gold/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-32">
          <h2 className="text-5xl sm:text-6xl font-bold mb-8 gradient-text tracking-tight">
            Project Case Studies
          </h2>
          <p className="text-text-muted text-xl max-w-3xl mx-auto leading-relaxed">
            Each project represents a unique problem solved with systematic thinking. See how I approach architecture, engineering, and delivery.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-20">
          <button
            onClick={() => setFilterCategory(null)}
            className={`px-4 py-2 rounded-full font-medium transition-smooth ${
              filterCategory === null
                ? 'bg-gold text-dark-bg'
                : 'border border-gold border-opacity-50 text-gold hover:border-opacity-100'
            }`}
          >
            All Projects
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-4 py-2 rounded-full font-medium transition-smooth ${
                filterCategory === cat
                  ? 'bg-gold text-dark-bg'
                  : 'border border-gold border-opacity-50 text-gold hover:border-opacity-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </div>
    </section>
  )
}
