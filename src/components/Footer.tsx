'use client'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-charcoal border-t border-gold border-opacity-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-gold to-gold-light rounded-lg flex items-center justify-center font-bold text-dark-bg">
                @
              </div>
              <span className="text-lg font-bold gradient-text">Onyeka</span>
            </div>
            <p className="text-text-muted text-sm">
              Building scalable systems with logic and precision.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-gold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#projects" className="text-text-muted hover:text-gold transition-smooth text-sm">
                  Projects
                </a>
              </li>
              <li>
                <a href="#philosophy" className="text-text-muted hover:text-gold transition-smooth text-sm">
                  Philosophy
                </a>
              </li>
              <li>
                <a href="#lab" className="text-text-muted hover:text-gold transition-smooth text-sm">
                  Engineering Lab
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-bold text-gold mb-4">Connect</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-muted hover:text-gold transition-smooth text-sm"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-muted hover:text-gold transition-smooth text-sm"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-muted hover:text-gold transition-smooth text-sm"
                >
                  Twitter
                </a>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h4 className="font-bold text-gold mb-4">Ready to Work?</h4>
            <p className="text-text-muted text-sm mb-4">
              Let's discuss how I can help with your next project.
            </p>
            <a
              href="mailto:your-email@example.com"
              className="inline-block px-4 py-2 bg-gold text-dark-bg font-bold rounded hover:bg-gold-light transition-smooth text-sm"
            >
              Get in Touch
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gold border-opacity-10 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-text-muted text-sm">
              © {currentYear} Onyeka. Designed & built with precision.
            </p>
            <div className="flex gap-6 text-xs text-text-muted">
              <a href="#" className="hover:text-gold transition-smooth">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-gold transition-smooth">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
