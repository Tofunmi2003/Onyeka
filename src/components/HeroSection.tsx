'use client'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden grid-background pt-24 pb-32 bg-gradient-to-b from-[#0f0f0f] via-[#090909] to-[#050505] border-b border-gold/10 shadow-[inset_0_0_120px_rgba(212,175,55,0.08)]">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gold opacity-5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gold opacity-3 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '0.5s' }}></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Main Headline */}
        <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold mb-8 gradient-text leading-tight tracking-tight">
          Software Engineer & AI Architect
        </h1>

        {/* Subheadline */}
        <p className="text-2xl sm:text-3xl text-text-muted mb-16 max-w-3xl mx-auto leading-relaxed font-light tracking-wide">
          Designing scalable systems and high-performance solutions with precision, logic, and purpose.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 justify-center items-center mb-24">
          <a
            href="#projects"
            className="px-10 py-4 bg-gold text-dark-bg font-bold text-lg rounded-full hover:bg-gold-light transition-smooth shadow-[0_20px_40px_rgba(212,175,55,0.18)] hover:shadow-[0_20px_50px_rgba(212,175,55,0.25)] cursor-pointer"
          >
            View My Projects
          </a>
          <a
            href="/resume.pdf"
            className="px-10 py-4 border-2 border-gold text-gold font-bold text-lg rounded-lg hover:bg-opacity-10 hover:bg-gold transition-smooth cursor-pointer"
          >
            Download CV
          </a>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-16 mt-32 pt-16 border-t border-gold border-opacity-10">
          <div className="transition-smooth hover:scale-105">
            <div className="text-5xl font-bold text-gold mb-3">5+</div>
            <p className="text-text-muted text-base">Production Systems</p>
          </div>
          <div className="transition-smooth hover:scale-105">
            <div className="text-5xl font-bold text-gold mb-3">∞</div>
            <p className="text-text-muted text-base">Learning Journey</p>
          </div>
          <div className="transition-smooth hover:scale-105">
            <div className="text-5xl font-bold text-gold mb-3">100%</div>
            <p className="text-text-muted text-base">Code Quality Focus</p>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="animate-bounce">
          <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  )
}
