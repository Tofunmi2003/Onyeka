# Onyeka Portfolio

A modern, architect-focused portfolio website built with Next.js, TypeScript, and Tailwind CSS. Showcasing full-stack projects with emphasis on system design, data integrity, and engineering excellence.

## Features

- **Hero Section**: Compelling headline with CTAs and quick stats
- **Philosophy Section**: Core values and technology stack overview
- **Project Case Studies**: P.A.R. (Problem-Action-Result) structured project showcase
- **Engineering Lab**: DSA and system design mastery tracking
- **Responsive Design**: Mobile-first approach with smooth animations
- **Dark Theme**: Gold accents with charcoal background
- **Category Filtering**: Filter projects by type

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) 14+
- **Language**: TypeScript
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Animations**: Custom CSS transitions
- **Package Manager**: npm

## Getting Started

### Prerequisites

- Node.js 18+ and npm installed

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd onyeka-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── app/
│   ├── layout.tsx           # Root layout with metadata
│   ├── page.tsx             # Main page combining all sections
│   └── globals.css          # Global styles and utilities
├── components/
│   ├── Navigation.tsx       # Sticky navigation header
│   ├── HeroSection.tsx      # Hero with CTA and stats
│   ├── PhilosophySection.tsx # Philosophy and skills
│   ├── ProjectCard.tsx      # Individual project card
│   ├── ProjectsSection.tsx  # Projects showcase with filtering
│   ├── EngineeringLab.tsx   # DSA and learning journey
│   └── Footer.tsx           # Footer with links
```

## Customization

### Update Project Data

Edit the `projectsData` array in [src/components/ProjectsSection.tsx](src/components/ProjectsSection.tsx) to add or modify projects.

### Customize Colors

Tailwind theme colors are defined in [tailwind.config.js](tailwind.config.js):
- `charcoal`: #1a1a1a
- `gold`: #d4af37
- `dark-bg`: #0f0f0f

### Update Links

Replace placeholder links in:
- [src/components/Navigation.tsx](src/components/Navigation.tsx) - Social links
- [src/components/Footer.tsx](src/components/Footer.tsx) - Contact and policies
- [src/components/ProjectCard.tsx](src/components/ProjectCard.tsx) - Project links

## Build & Deploy

### Build for production:
```bash
npm run build
```

### Start production server:
```bash
npm start
```

### Deploy to Vercel:
```bash
npm install -g vercel
vercel
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Performance Optimizations

- Image optimization with Next.js Image component (ready to use)
- Code splitting by route
- Tailwind CSS purging for minimal bundle size
- Smooth scroll behavior
- Hardware-accelerated CSS transforms

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.

## Contact

For inquiries or collaboration opportunities, please reach out through:
- Email: your-email@example.com
- GitHub: [Your GitHub](https://github.com)
- LinkedIn: [Your LinkedIn](https://linkedin.com)

---

**Built with precision and passion** 🚀
