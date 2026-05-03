<!-- Onyeka Portfolio - VS Code Workspace Setup Documentation -->

# Onyeka Portfolio - Project Setup Complete ✓

## Project Overview
A modern, architect-focused portfolio website built with Next.js, TypeScript, and Tailwind CSS. The portfolio showcases full-stack projects using the Problem-Action-Result (P.A.R.) framework with emphasis on system design and engineering excellence.

## Technology Stack
- **Framework**: Next.js 16.2.4 (with Turbopack)
- **Language**: TypeScript
- **Styling**: Tailwind CSS (v4) with @tailwindcss/postcss
- **State Management**: React Context (ready for use)
- **Package Manager**: npm

## Project Structure
```
src/
├── app/
│   ├── layout.tsx           # Root layout with metadata
│   ├── page.tsx             # Main page component
│   └── globals.css          # Global styles
└── components/
    ├── Navigation.tsx       # Sticky header with mobile menu
    ├── HeroSection.tsx      # Hero with CTA buttons
    ├── PhilosophySection.tsx # Philosophy & skills
    ├── ProjectCard.tsx      # Project case study card
    ├── ProjectsSection.tsx  # Projects showcase with filtering
    ├── EngineeringLab.tsx   # DSA & learning section
    └── Footer.tsx           # Footer with links
```

## Features Implemented
- ✓ Responsive design (mobile, tablet, desktop)
- ✓ Dark theme with gold accent colors
- ✓ Hero section with animated background
- ✓ Philosophy section with skills grid
- ✓ Project case studies with P.A.R. structure
- ✓ Project filtering by category
- ✓ Engineering lab section
- ✓ Sticky navigation with mobile menu
- ✓ Smooth scroll behavior
- ✓ TypeScript support
- ✓ ESLint configured

## Customization Points

### Update Project Data
Edit `/src/components/ProjectsSection.tsx` - `projectsData` array to add or modify projects

### Customize Colors
Update `/tailwind.config.js` - `theme.extend.colors`:
- charcoal: #1a1a1a (background)
- dark-bg: #0f0f0f (primary background)
- gold: #d4af37 (accent color)
- gold-light: #e5c158 (lighter accent)

### Update Links
- Social links: `src/components/Navigation.tsx` and `src/components/Footer.tsx`
- Project demo links: `src/components/ProjectsSection.tsx`
- Contact email: `src/components/Footer.tsx`

### Add Your Information
- Hero headline and subheadline
- Philosophy statement
- Your skills and background
- Project descriptions
- Contact details

## Development Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start development server (localhost:3000) |
| `npm run build` | Create production build |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint checks |

## Deployment Ready

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Deploy to Other Platforms
- Build: `npm run build`
- Start: `npm start`
Export as static: Update `next.config.js` with `output: 'export'`

## Performance Optimizations
- ✓ Code splitting by route
- ✓ CSS purging with Tailwind
- ✓ Image optimization ready (use Next Image component)
- ✓ Hardware-accelerated animations
- ✓ Optimized font loading

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Next Steps

1. **Update Personal Information**
   - Replace placeholder text with your actual information
   - Update hero section headline and subheadline
   - Add your real projects and achievements

2. **Add Project Details**
   - Update project data in `ProjectsSection.tsx`
   - Add project links (GitHub, live demos)
   - Customize problem/action/result descriptions

3. **Add Assets**
   - Create `/public` folder for images
   - Add project screenshots
   - Add your CV/resume file

4. **Update Links**
   - GitHub profile URL
   - LinkedIn profile URL
   - Twitter/X profile URL
   - Email address

5. **Test Responsiveness**
   - Test on mobile devices
   - Check on tablets
   - Verify desktop layout

6. **Deploy**
   - Push to GitHub
   - Deploy to Vercel or your hosting provider
   - Monitor analytics

## File Locations for Quick Edits

| What to Change | Where |
|---|---|
| Hero text | `src/components/HeroSection.tsx` |
| Project list | `src/components/ProjectsSection.tsx` |
| Philosophy text | `src/components/PhilosophySection.tsx` |
| Skills | `src/components/PhilosophySection.tsx` |
| Colors | `tailwind.config.js` |
| Navigation links | `src/components/Navigation.tsx` |
| Footer info | `src/components/Footer.tsx` |

## Troubleshooting

**Development server not starting?**
- Check if port 3000 is available
- Clear `.next` folder: `rm -r .next`
- Reinstall dependencies: `rm -r node_modules && npm install`

**Styling not applying?**
- Ensure all class names are spelled correctly
- Check if you're using custom color names (e.g., `text-gold`)
- Rebuild: `npm run build` then `npm run dev`

**Build errors?**
- Check console for specific errors
- Run `npm lint` to find code issues
- Verify all imports are correct

## Support & Resources
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

**Portfolio Setup Date**: May 3, 2026  
**Status**: ✅ Production Ready  
**Last Updated**: May 3, 2026
