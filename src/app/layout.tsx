import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Onyeka - Software Engineer & AI Architect',
  description: 'Designing scalable systems and high-performance solutions. Explore my portfolio of full-stack projects.',
  icons: {
    icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y="75" font-size="75" fill="%23d4af37">@</text></svg>',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-dark-bg text-text-light">
        {children}
      </body>
    </html>
  )
}
