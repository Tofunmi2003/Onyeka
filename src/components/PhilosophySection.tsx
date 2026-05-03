'use client'

export default function PhilosophySection() {
  const skills = {
    backend: ['Node.js', 'Express.js', 'PHP', 'MySQL', 'MongoDB'],
    frontend: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript'],
    core: ['System Design', 'Data Structures', 'Algorithms', 'Database Architecture'],
  }

  return (
    <section id="philosophy" className="py-32 sm:py-48 bg-gradient-to-b from-[#131313] via-[#0f0f0f] to-[#080808] border-y border-gold/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-32">
          <h2 className="text-5xl sm:text-6xl font-bold mb-8 gradient-text tracking-tight">
            Logic & Philosophy
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            My approach to building systems goes beyond code. It's about understanding the problem, designing the logic, and evolving the solution.
          </p>
        </div>

        {/* Philosophy Statement */}
        <div className="mb-24 p-12 border-l-4 border-gold rounded-3xl bg-[#111111]/95 backdrop-blur-sm shadow-[0_24px_80px_rgba(212,175,55,0.08)]">
          <blockquote className="text-3xl text-gold-light font-semibold italic leading-relaxed mb-6">
            "Software is the art of solving problems with logic."
          </blockquote>
          <p className="text-text-muted text-lg leading-relaxed">
            I focus on <span className="text-gold">System Architecture</span> and <span className="text-gold">Data Integrity</span>. To me, code is just a tool; the logic sketch is the foundation. Every project I build follows a principle: understand the domain, design the system, then implement with precision.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
          {/* Backend */}
          <div className="group p-10 rounded-3xl border border-gold/30 bg-[#121212]/95 hover:border-opacity-80 transition-smooth card-hover shadow-[0_24px_70px_rgba(212,175,55,0.08)]">
            <h3 className="text-2xl font-bold text-gold mb-6 flex items-center gap-3">
              <span className="text-3xl">⚙️</span> Backend & Data
            </h3>
            <p className="text-text-muted mb-8 leading-relaxed">
              Architecting scalable, reliable systems with strong emphasis on data persistence and integrity.
            </p>
            <div className="flex flex-wrap gap-3">
              {skills.backend.map((skill) => (
                <span key={skill} className="px-4 py-2 bg-gold/15 text-gold rounded-full border border-gold/30 hover:border-opacity-80 transition-smooth font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Frontend */}
          <div className="group p-10 rounded-3xl border border-gold/30 bg-[#121212]/95 hover:border-opacity-80 transition-smooth card-hover shadow-[0_24px_70px_rgba(212,175,55,0.08)]">
            <h3 className="text-2xl font-bold text-gold mb-6 flex items-center gap-3">
              <span className="text-3xl">🎨</span> Frontend & UX
            </h3>
            <p className="text-text-muted mb-8 leading-relaxed">
              Building responsive, performant interfaces that prioritize user experience and accessibility.
            </p>
            <div className="flex flex-wrap gap-3">
              {skills.frontend.map((skill) => (
                <span key={skill} className="px-4 py-2 bg-gold/15 text-gold rounded-full border border-gold/30 hover:border-opacity-80 transition-smooth text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Core */}
          <div className="group p-10 rounded-3xl border border-gold/30 bg-[#121212]/95 hover:border-opacity-80 transition-smooth card-hover shadow-[0_24px_70px_rgba(212,175,55,0.08)]">
            <h3 className="text-2xl font-bold text-gold mb-6 flex items-center gap-3">
              <span className="text-3xl">🧠</span> Core Competencies
            </h3>
            <p className="text-text-muted mb-8 leading-relaxed">
              Solving complex problems through algorithmic thinking and architectural excellence.
            </p>
            <div className="flex flex-wrap gap-3">
              {skills.core.map((skill) => (
                <span key={skill} className="px-4 py-2 bg-gold/15 text-gold rounded-full border border-gold/30 hover:border-opacity-80 transition-smooth text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Key Principles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="flex gap-6">
            <div className="text-4xl font-bold text-gold flex-shrink-0 mt-1">1</div>
            <div>
              <h4 className="text-xl font-bold text-gold-light mb-3">Problem First</h4>
              <p className="text-text-muted leading-relaxed">
                Before writing code, I understand the problem domain completely.
              </p>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="text-4xl font-bold text-gold flex-shrink-0 mt-1">2</div>
            <div>
              <h4 className="text-xl font-bold text-gold-light mb-3">Logic Design</h4>
              <p className="text-text-muted leading-relaxed">
                I sketch out system architecture and data flow before implementation.
              </p>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="text-4xl font-bold text-gold flex-shrink-0 mt-1">3</div>
            <div>
              <h4 className="text-xl font-bold text-gold-light mb-3">Engineering Excellence</h4>
              <p className="text-text-muted leading-relaxed">
                Code quality, performance, and maintainability are non-negotiable.
              </p>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="text-4xl font-bold text-gold flex-shrink-0 mt-1">4</div>
            <div>
              <h4 className="text-xl font-bold text-gold-light mb-3">Continuous Evolution</h4>
              <p className="text-text-muted leading-relaxed">
                Systems must adapt. I focus on scalability and future-proofing.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
