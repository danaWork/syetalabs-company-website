# Seyta Labs Single Page Website

## Project Structure

The website follows a modern, scalable React/Next.js project structure:

```
src/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page (orchestrates all sections)
│   └── globals.css         # Global styles and Tailwind
├── components/
│   ├── Header.tsx          # Navigation header with logo
│   ├── Footer.tsx          # Footer with links and social media
│   └── Button.tsx          # Reusable button component
└── sections/
    ├── HeroSection.tsx     # Hero banner with CTA
    ├── GoalsSection.tsx    # 6 company goals grid
    ├── ServicesSection.tsx # Main services + additional services
    ├── HowWeWorkSection.tsx # 5-step process timeline
    ├── WhyChooseSection.tsx # 3 reasons to choose Seyta Labs
    └── CTASection.tsx      # Call-to-action banner
```

## Features Implemented

### ✅ Header & Navigation
- Sticky header with logo and navigation menu
- Responsive design (hidden on mobile, visible on desktop)
- "Get Started" CTA button
- Smooth navigation links with anchors

### ✅ Hero Section
- Large headline with green accent text
- Subheading description
- Two CTA buttons (primary and secondary)
- Logo image on the right side

### ✅ Goals Section
- Grid layout (1 column mobile, 2 columns tablet, 3 columns desktop)
- 6 goal cards with icons
- "Contact us" button below the section

### ✅ Services Section
- Main services grid (3 columns with images)
- "Specialized Services" button
- 4 additional service cards in 2-column layout
- Image hover effects with scale animations

### ✅ How We Work
- 5-step process with numbered circles
- Responsive timeline layout
- Clear step descriptions

### ✅ Why Choose Us
- 3 reason cards with icons
- Clean grid layout with hover effects

### ✅ Call-to-Action Section
- Green background banner
- Headline and description
- Primary CTA button

### ✅ Footer
- 4-column layout (Brand, Services, Company, Support)
- Social media links
- Copyright information
- Responsive design

## Assets Used

All provided assets from `/public/assets/`:
- `company_logo-hero_section.svg` - Brand logo
- `WebAppDevelopment.png`
- `MobileAppDevelopment.png`
- `UI-UX_Design.png`
- `Ai-Ml_Solutions.png`
- `DigitalSolutions.png`
- `TechConsulting.png`
- Social media icons (GitHub, LinkedIn, Twitter)

## Styling & Colors

- **Primary Colors:**
  - Dark Navy: `#1f2937` (text, buttons)
  - Green: `#10b981` (accents)
  - White: `#ffffff` (backgrounds)
  - Light Gray: `#f3f4f6` (backgrounds)

- **Typography:**
  - System fonts stack for optimal performance
  - Responsive font sizes (mobile-first)
  - Proper heading hierarchy

- **Responsive Design:**
  - Mobile-first approach
  - Tailwind CSS utility classes
  - Smooth breakpoints at md (768px) and lg (1024px)

## Technology Stack

- **Framework:** Next.js 15.4.3
- **React:** 19.1.0
- **Styling:** Tailwind CSS 4
- **Language:** TypeScript 5
- **Font:** Geist (system fonts)

## Getting Started

### Development
```bash
npm run dev
# Runs at http://localhost:3000
```

### Production Build
```bash
npm run build
npm run start
```

### Linting
```bash
npm run lint
```

## Browser Support

Works on all modern browsers including:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Accessibility Features

- Semantic HTML structure
- Focus states for keyboard navigation
- Proper heading hierarchy
- Alt text for all images
- High contrast colors

## Performance Optimizations

- Next.js Image optimization
- Lazy loading for images
- Static pre-rendering
- CSS minification
- Code splitting by component

## Future Enhancements

- Add form handling for contact section
- Implement mobile menu/hamburger navigation
- Add animations on scroll
- Add dark mode support
- SEO optimization with structured data
- Analytics integration
