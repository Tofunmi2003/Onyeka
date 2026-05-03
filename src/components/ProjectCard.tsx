'use client'

interface ProjectCardProps {
  title: string
  tagline: string
  problem: string
  action: string
  result: string
  techStack: string[]
  category: string
  links: {
    github?: string
    demo?: string
  }
}

export default function ProjectCard({
  title,
  tagline,
  problem,
  action,
  result,
  techStack,
  category,
  links,
}: ProjectCardProps) {
  const categoryColors: Record<string, string> = {
    'SaaS/AI': 'text-blue-400',
    'Data Systems': 'text-purple-400',
    'Marketing': 'text-green-400',
    'Full Stack': 'text-orange-400',
  }

  return (
    <div className="group card-hover p-12 rounded-3xl border border-gold/30 bg-[#121212] shadow-[0_24px_90px_rgba(212,175,55,0.08)] hover:shadow-[0_30px_110px_rgba(212,175,55,0.12)] transition-smooth flex flex-col h-full">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-start justify-between gap-4 mb-4">
          <h3 className="text-3xl font-bold text-gold-light group-hover:text-gold transition-smooth leading-tight">
            {title}
          </h3>
          <span className={`text-xs font-bold px-4 py-2 rounded-full border border-opacity-30 whitespace-nowrap ${categoryColors[category] || 'text-gold'}`}>
            {category}
          </span>
        </div>
        <p className="text-text-muted italic text-lg">{tagline}</p>
      </div>

      {/* Problem-Action-Result Section */}
      <div className="space-y-7 mb-10 flex-grow">
        {/* Problem */}
        <div className="flex gap-4">
          <div className="flex-shrink-0 mt-1">
            <div className="flex items-center justify-center h-8 w-8 rounded-md bg-gold/20 border border-gold/50">
              <span className="text-gold text-sm font-bold">P</span>
            </div>
          </div>
          <div className="flex-1">
            <p className="font-semibold text-text-light mb-2">The Problem</p>
            <p className="text-text-muted leading-relaxed">{problem}</p>
          </div>
        </div>

        {/* Action */}
        <div className="flex gap-4">
          <div className="flex-shrink-0 mt-1">
            <div className="flex items-center justify-center h-8 w-8 rounded-md bg-gold/20 border border-gold/50">
              <span className="text-gold text-sm font-bold">A</span>
            </div>
          </div>
          <div className="flex-1">
            <p className="font-semibold text-text-light mb-2">The Action</p>
            <p className="text-text-muted leading-relaxed">{action}</p>
          </div>
        </div>

        {/* Result */}
        <div className="flex gap-4">
          <div className="flex-shrink-0 mt-1">
            <div className="flex items-center justify-center h-8 w-8 rounded-md bg-gold/20 border border-gold/50">
              <span className="text-gold text-sm font-bold">R</span>
            </div>
          </div>
          <div className="flex-1">
            <p className="font-semibold text-text-light mb-2">The Result</p>
            <p className="text-text-muted leading-relaxed">{result}</p>
          </div>
        </div>
      </div>

      {/* Tech Stack */}
      <div className="mb-8 pb-8 border-b border-gold border-opacity-10">
        <p className="text-xs font-semibold text-gold mb-4 uppercase tracking-wider">Tech Stack</p>
        <div className="flex flex-wrap gap-3">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="px-4 py-2 bg-gold/5 text-gold rounded-full border border-gold border-opacity-30 group-hover:border-opacity-100 group-hover:bg-gold/10 transition-smooth font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Links */}
      <div className="flex gap-4">
        {links.github && (
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 py-3 px-4 text-center bg-gold/10 text-gold border border-gold border-opacity-50 hover:border-opacity-100 hover:bg-gold/20 rounded transition-smooth font-medium"
          >
            View Code
          </a>
        )}
        {links.demo && (
          <a
            href={links.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 py-3 px-4 text-center bg-gold text-dark-bg rounded hover:bg-gold-light transition-smooth font-bold"
          >
            Live Demo
          </a>
        )}
      </div>
    </div>
  )
}
