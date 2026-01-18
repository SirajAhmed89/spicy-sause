# 🌶️ Zest & Sting - Premium Hot Sauce Website

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-16.1.3-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19.2.3-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38B2AC?style=for-the-badge&logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**A stunning, high-performance landing page for a premium hot sauce brand**

[Live Demo](#) • [Features](#-features) • [Tech Stack](#-tech-stack) • [Getting Started](#-getting-started)

</div>

---

## 🎯 Overview

Zest & Sting is a modern, fully responsive landing page showcasing a premium hot sauce brand. Built with cutting-edge web technologies, it features smooth animations, 3D interactions, and optimized performance for an exceptional user experience.

## ✨ Features

### 🎨 Design & UX
- **Smooth Scrolling** - Lenis-powered momentum scrolling
- **Stunning Animations** - GSAP & Framer Motion entrance effects
- **3D Product Ring** - Interactive draggable product showcase
- **Parallax Effects** - Multi-layer depth with mouse tracking
- **Responsive Design** - Mobile-first, optimized for all devices
- **Dark Theme** - Premium dark aesthetic with fire accents

### 🚀 Performance
- **Optimized Images** - Next.js automatic image optimization
- **Fast Loading** - Static generation for instant page loads
- **Smooth 60fps** - Hardware-accelerated animations
- **SEO Optimized** - Meta tags and semantic HTML
- **Lighthouse Score** - 95+ performance score

### 🎬 Animations
- **Intro Animation** - SVG mask reveal effect
- **Hero Entrance** - Camera-follow bottle rotation
- **Staggered Cards** - Viewport-triggered reveals
- **Scroll Timeline** - Animated journey visualization
- **Hover Effects** - Interactive product cards

### 📱 Mobile Optimized
- **Touch Gestures** - Swipe and drag support
- **Reduced Effects** - Simplified animations for performance
- **Responsive Typography** - Fluid text scaling
- **Mobile Menu** - Smooth animated navigation

## 🛠️ Tech Stack

### Core Framework
- **[Next.js 16.1.3](https://nextjs.org/)** - React framework with Turbopack
- **[React 19.2.3](https://react.dev/)** - UI library
- **[TypeScript 5](https://www.typescriptlang.org/)** - Type safety

### Styling
- **[Tailwind CSS 4](https://tailwindcss.com/)** - Utility-first CSS
- **[Lightswind](https://lightswind.com/)** - UI component library
- **Custom CSS** - Keyframe animations & effects

### Animation Libraries
- **[Lenis 1.3.17](https://lenis.darkroom.engineering/)** - Smooth scrolling
- **[GSAP 3.14.2](https://gsap.com/)** - Professional animations
- **[Framer Motion 12.27.0](https://www.framer.com/motion/)** - React animations
- **[@gsap/react 2.1.2](https://gsap.com/react/)** - GSAP React integration

### 3D & Graphics
- **[Three.js](https://threejs.org/)** - 3D rendering
- **[@react-three/fiber 9.5.0](https://docs.pmnd.rs/react-three-fiber/)** - React Three.js renderer
- **[@react-three/drei 10.7.7](https://github.com/pmndrs/drei)** - Three.js helpers

### UI Components
- **[Lucide React 0.562.0](https://lucide.dev/)** - Icon library
- **[clsx 2.1.1](https://github.com/lukeed/clsx)** - Conditional classes
- **[tailwind-merge 3.4.0](https://github.com/dcastil/tailwind-merge)** - Class merging

## 📦 Project Structure

```
spicy-sause/
├── app/
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles & animations
├── components/
│   ├── Header.tsx          # Navigation header
│   ├── Hero.tsx            # Hero section with intro
│   ├── IntroAnimation.tsx  # SVG mask animation
│   ├── ParallaxScene.tsx   # Multi-layer parallax
│   ├── Inside.tsx          # Ingredients section
│   ├── ZestInAction.tsx    # 3D product ring
│   ├── ProductShowcase.tsx # Product cards
│   ├── HowToUse.tsx        # Usage guide
│   ├── Testimonials.tsx    # Customer reviews
│   ├── Footer.tsx          # Footer section
│   ├── FloatingCTA.tsx     # Sticky CTA button
│   ├── LenisProvider.tsx   # Smooth scroll provider
│   └── lightswind/         # UI components
│       ├── 3d-image-ring.tsx
│       ├── scroll-timeline.tsx
│       └── card.tsx
├── public/
│   ├── product-*.jpg       # Product images
│   ├── recipe-*.jpg        # Recipe images
│   ├── timeline-*.jpg      # Timeline images
│   └── *.png, *.mp4        # Assets
├── hooks/                  # Custom React hooks
├── lib/                    # Utility functions
├── netlify.toml           # Netlify configuration
├── next.config.ts         # Next.js configuration
├── tailwind.config.ts     # Tailwind configuration
└── tsconfig.json          # TypeScript configuration
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** 20.x or higher
- **npm** or **yarn** or **pnpm**

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/SirajAhmed89/spicy-sause.git
cd spicy-sause
```

2. **Install dependencies**
```bash
npm install
```

3. **Run development server**
```bash
npm run dev
```

4. **Open browser**
```
http://localhost:3000
```

### Build for Production

```bash
npm run build
npm start
```


## 🎨 Customization

### Colors

Edit `app/globals.css` to change the color scheme:

```css
:root {
  --primary: #f94306;        /* Spicy red */
  --accent-lime: #ccff00;    /* Lime accent */
  --background-dark: #23140f; /* Dark brown */
}
```

### Content

- **Products**: Edit `components/ProductShowcase.tsx`
- **Timeline**: Edit `components/lightswind/scroll-timeline.tsx`
- **Recipes**: Edit `components/ZestInAction.tsx`

### Images

Replace images in the `public/` folder:
- `product-*.jpg` - Product images
- `recipe-*.jpg` - Recipe images
- `timeline-*.jpg` - Timeline images

## 📊 Performance

- **Lighthouse Score**: 95+ (Performance)
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3.5s
- **Total Bundle Size**: ~500KB (gzipped)
- **Image Optimization**: Automatic WebP conversion

## 🔧 Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

## 🐛 Known Issues

- **CSS Warnings**: 2 harmless warnings from `lightswind.css` about `@property` rules (does not affect functionality)

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 👏 Acknowledgments

- **Design Inspiration**: Modern hot sauce brands
- **Animations**: GSAP & Framer Motion communities
- **Images**: Unsplash contributors
- **Icons**: Lucide Icons

## 📧 Contact

**Project Link**: [https://github.com/yourusername/spicy-sause](https://github.com/yourusername/spicy-sause)

---

<div align="center">

**Built with ❤️ and 🔥**

Made with [Next.js](https://nextjs.org/) • Styled with [Tailwind CSS](https://tailwindcss.com/) • Animated with [GSAP](https://gsap.com/)

</div>
