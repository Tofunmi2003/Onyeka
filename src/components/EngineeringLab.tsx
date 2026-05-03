'use client'

export default function EngineeringLab() {
  return (
    <section id="lab" className="py-32 sm:py-48 bg-gradient-to-b from-[#151515] via-[#0f0f0f] to-[#090909] border-y border-gold/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-32">
          <h2 className="text-5xl sm:text-6xl font-bold mb-8 gradient-text tracking-tight">
            Engineering Lab
          </h2>
          <p className="text-text-muted text-xl max-w-3xl mx-auto leading-relaxed">
            My learning lab where I master algorithms, data structures, and system design. Currently leveling up my engineering skills.
          </p>
        </div>

        {/* Current Focus */}
        <div className="mb-16 p-12 rounded-lg border-2 border-gold border-opacity-50 bg-dark-bg/50 glow-gold">
          <div className="flex items-start gap-6">
            <div className="text-5xl">🚀</div>
            <div className="flex-1">
              <h3 className="text-3xl font-bold text-gold mb-4">Current Focus</h3>
              <p className="text-text-light text-lg mb-4 font-semibold">
                Data Structures & Algorithms Mastery
              </p>
              <p className="text-text-muted mb-8 leading-relaxed text-base">
                I'm actively mastering advanced data structures (BSTs, AVL Trees, Heaps, Graphs) and algorithm optimization techniques. This foundation is crucial for building scalable systems that perform under pressure.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                <div className="p-6 bg-gold/10 rounded border border-gold/30 text-center">
                  <div className="text-2xl font-bold text-gold mb-2">15+</div>
                  <p className="text-sm text-text-muted">DSA Topics</p>
                </div>
                <div className="p-6 bg-gold/10 rounded border border-gold/30 text-center">
                  <div className="text-2xl font-bold text-gold mb-2">100+</div>
                  <p className="text-sm text-text-muted">Problems Solved</p>
                </div>
                <div className="p-6 bg-gold/10 rounded border border-gold/30 text-center">
                  <div className="text-2xl font-bold text-gold mb-2">Weekly</div>
                  <p className="text-sm text-text-muted">Practice Sessions</p>
                </div>
                <div className="p-6 bg-gold/10 rounded border border-gold/30 text-center">
                  <div className="text-2xl font-bold text-gold mb-2">System</div>
                  <p className="text-sm text-text-muted">Design Focus</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Learning Paths */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          {/* DSA Journey */}
          <div className="p-10 rounded-lg border border-gold border-opacity-20 hover:border-opacity-100 transition-smooth card-hover bg-dark-bg/50 backdrop-blur-sm">
            <h3 className="text-2xl font-bold text-gold mb-6">DSA Journey</h3>
            <p className="text-text-muted mb-8 leading-relaxed">
              Solving algorithmic challenges to strengthen problem-solving abilities and deep technical knowledge.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-gold text-lg">✓</span>
                <span className="text-text-light">Arrays & Linked Lists</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-gold text-lg">✓</span>
                <span className="text-text-light">Binary Trees & BSTs</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-gold text-lg">✓</span>
                <span className="text-text-light">Graph Algorithms</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-gold text-lg">✓</span>
                <span className="text-text-light">Dynamic Programming</span>
              </div>
            </div>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-gold hover:text-gold-light transition-smooth font-medium"
            >
              View Repository
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          {/* System Design */}
          <div className="p-10 rounded-lg border border-gold border-opacity-20 hover:border-opacity-100 transition-smooth card-hover bg-dark-bg/50 backdrop-blur-sm">
            <h3 className="text-2xl font-bold text-gold mb-6">System Design</h3>
            <p className="text-text-muted mb-8 leading-relaxed">
              Architecting large-scale systems that are scalable, reliable, and maintainable.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-gold text-lg">✓</span>
                <span className="text-text-light">Scalability Principles</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-gold text-lg">✓</span>
                <span className="text-text-light">Database Design</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-gold text-lg">✓</span>
                <span className="text-text-light">Caching & CDN Strategies</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-gold text-lg">✓</span>
                <span className="text-text-light">Microservices Architecture</span>
              </div>
            </div>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-gold hover:text-gold-light transition-smooth font-medium"
            >
              View Notes
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>

        {/* Philosophy Card */}
        <div className="p-12 rounded-lg border-2 border-gold/30 bg-gradient-to-r from-gold/5 to-transparent">
          <p className="text-xl text-text-light leading-relaxed">
            <span className="text-gold font-bold">Why Continuous Learning?</span> Because the technology landscape evolves constantly. By mastering DSA and System Design, I ensure that every line of code I write is optimized, scalable, and future-proof. It's not just about knowing the tools—it's about understanding the craft.
          </p>
        </div>
      </div>
    </section>
  )
}
