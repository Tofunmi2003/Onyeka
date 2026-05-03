'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-dark-bg border-b border-gold border-opacity-10 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-gold to-gold-light rounded-lg flex items-center justify-center font-bold text-dark-bg transition-smooth group-hover:shadow-lg group-hover:shadow-gold/50">
              @
            </div>
            <span className="text-lg font-bold gradient-text hidden sm:block">
              Onyeka
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="#projects" className="text-text-light hover:text-gold transition-smooth text-sm">
              Projects
            </Link>
            <Link href="#philosophy" className="text-text-light hover:text-gold transition-smooth text-sm">
              Philosophy
            </Link>
            <Link href="#lab" className="text-text-light hover:text-gold transition-smooth text-sm">
              Lab
            </Link>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-light hover:text-gold transition-smooth text-sm"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-light hover:text-gold transition-smooth text-sm"
            >
              LinkedIn
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gold hover:text-gold-light transition-smooth"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-gold border-opacity-10">
            <Link href="#projects" className="block py-2 text-text-light hover:text-gold transition-smooth">
              Projects
            </Link>
            <Link href="#philosophy" className="block py-2 text-text-light hover:text-gold transition-smooth">
              Philosophy
            </Link>
            <Link href="#lab" className="block py-2 text-text-light hover:text-gold transition-smooth">
              Lab
            </Link>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="block py-2 text-text-light hover:text-gold transition-smooth"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="block py-2 text-text-light hover:text-gold transition-smooth"
            >
              LinkedIn
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}
