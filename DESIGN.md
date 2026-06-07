# Design Document: Ember & Salt Restaurant Website

## Overview

Ember & Salt is a premium restaurant website featuring a cinematic scroll-synced video background, elegant typography, and sophisticated interactions. The design emphasizes minimalism, luxury, and accessibility while maintaining strong visual hierarchy and brand consistency.

## Design Philosophy

### Core Principles

1. **Cinematic Experience**: Full-page scroll-synced video creates an immersive storytelling experience
2. **Elegance Through Restraint**: Minimal color palette, generous whitespace, and purposeful typography
3. **Content-First**: Clear visual hierarchy guides users through the dining experience narrative
4. **Accessibility**: WCAG 2.1 AA compliant with semantic HTML and keyboard navigation
5. **Performance**: Optimized assets, lazy loading, and efficient animations

## Visual Design System

### Color Palette

**Primary Colors:**
- Background Primary: `#0E0C0A` - Deep charcoal black
- Background Secondary: `#1A1713` - Rich dark brown
- Background Card: `#201D19` - Elevated surface brown

**Accent Colors:**
- Accent Gold: `#C9933A` - Warm amber gold (primary brand color)
- Accent Light: `#E8B96A` - Lighter gold for hover states
- Accent Muted: `#7A5520` - Darker gold for subtle elements

**Text Colors:**
- Primary Text: `#F2EDE6` - Warm off-white (high contrast)
- Secondary Text: `#B5A99A` - Muted beige (body text)
- Dimmed Text: `#6E6358` - Subtle brown (labels, captions)

**Functional Colors:**
- Border: `rgba(201, 147, 58, 0.18)` - Subtle gold borders
- Divider: `rgba(242, 237, 230, 0.08)` - Faint separation lines
- Hover Background: `rgba(201, 147, 58, 0.08)` - Interactive feedback
- Overlay: `rgba(14, 12, 10, 0.72)` - Semi-transparent overlays

### Typography

**Font Families:**
- **Display**: `'Cormorant Garamond', Georgia, serif` - Elegant serif for headlines
- **Body**: `'Jost', sans-serif` - Clean sans-serif for readability
- **Labels**: `'Cinzel', serif` - Sophisticated caps for accents

**Type Scale:**
```css
--text-hero:    clamp(4rem, 9vw, 9rem);     /* 64-144px */
--text-h1:      clamp(2.8rem, 5vw, 5rem);   /* 44.8-80px */
--text-h2:      clamp(1.8rem, 3vw, 2.8rem); /* 28.8-44.8px */
--text-h3:      clamp(1.3rem, 2vw, 1.8rem); /* 20.8-28.8px */
--text-body:    1.05rem;                     /* 16.8px */
--text-small:   0.875rem;                    /* 14px */
--text-label:   0.7rem;                      /* 11.2px */
```

**Line Heights:**
- Tight: `1.1` (headlines)
- Normal: `1.6` (body text)
- Loose: `1.9` (long-form content)

**Letter Spacing:**
- Hero: `-0.02em` (tight for large display)
- Label: `0.2em` (wide for uppercase small text)

### Spacing System

**Space Scale:**
```css
--space-1:   0.25rem;   /* 4px */
--space-2:   0.5rem;    /* 8px */
--space-3:   0.75rem;   /* 12px */
--space-4:   1rem;      /* 16px */
--space-6:   1.5rem;    /* 24px */
--space-8:   2rem;      /* 32px */
--space-12:  3rem;      /* 48px */
--space-16:  4rem;      /* 64px */
--space-24:  6rem;      /* 96px */
--space-32:  8rem;      /* 128px */
--space-48:  12rem;     /* 192px */
```

**Layout Constraints:**
- Container Max Width: `1200px`
- Container Padding: `clamp(1.5rem, 5vw, 4rem)` - Responsive side margins
- Section Padding Vertical: `clamp(5rem, 10vw, 10rem)` - Generous breathing room

### Animation System

**Easing Functions:**
- Ease Out: `cubic-bezier(0.22, 1, 0.36, 1)` - Smooth deceleration
- Ease In-Out: `cubic-bezier(0.45, 0, 0.55, 1)` - Balanced motion

**Duration Tokens:**
- Fast: `200ms` - Micro-interactions (button hover)
- Normal: `400ms` - UI transitions (modals, tabs)
- Slow: `700ms` - Content reveals
- Cinematic: `1200ms` - Hero entrance animations

**Animation Patterns:**
- Staggered entrance animations with progressive delays (0ms, 300ms, 800ms)
- Scroll reveal with fade-in + slide-up (24px offset)
- Hover transforms with subtle lift (-2px translateY)

## Architecture

### Component Structure

```
App (Root)
├── ScrollVideoBackground (Fixed full-screen video)
├── Nav (Sticky navigation)
├── main
│   ├── Hero (Full-viewport hero section)
│   ├── About (Two-column layout with image)
│   ├── Menu (Tabbed menu with grid)
│   ├── Gallery (Masonry grid)
│   ├── Reservations (Split panel form)
│   ├── Reviews (Carousel testimonials)
│   └── Contact (Form + map)
├── Footer (Multi-column footer)
└── BackToTop (Floating button)
```

### Key Features

#### 1. Scroll-Synced Video Background
**Component**: `ScrollVideoBackground`
**File**: `src/components/ScrollVideoBackground.jsx`

**Purpose**: Creates a cinematic parallax effect by syncing video playback with scroll position across the entire page.

**Technical Implementation:**
- Fixed position video element covering viewport
- Custom hook `useScrollVideoSync` maps scroll position to video timestamp
- Calculation: `progress = scrollPosition / totalScrollHeight`, `videoTime = progress × videoDuration`
- RequestAnimationFrame for 60fps smooth updates
- Overlay gradient for content legibility

**Performance Optimizations:**
- Preload metadata for instant seeking
- Seek threshold (16ms) prevents redundant updates
- Passive scroll listeners for better performance
- Video cleaned of watermarks using ffmpeg delogo filter

#### 2. Navigation System
**Component**: `Nav`
**File**: `src/components/Nav.jsx`

**Behavior:**
- Transparent on page load
- Becomes solid with backdrop blur on scroll
- Smooth scroll to anchor sections
- Mobile hamburger menu with slide-in drawer
- Sticky positioning with subtle shadow on scroll

#### 3. Hero Section
**Component**: `Hero`
**File**: `src/components/Hero.jsx`

**Features:**
- Full-viewport height (100vh)
- Staggered entrance animations (subline → headline → CTA)
- Scroll indicator that fades after 80% viewport scroll
- CTA button with smooth scroll to reservations
- Content overlays video with gradient for readability

#### 4. About Section
**Component**: `About`
**File**: `src/components/About.jsx`

**Layout:**
- Two-column grid (image left, content right)
- Image with decorative border frame (offset 14px, accent gold)
- Hover effect: frame expands, image scales (1.03x)
- Three-column stats grid with accent line separators

#### 5. Menu System
**Component**: `Menu`
**File**: `src/components/Menu.jsx`

**Features:**
- Tab navigation (Starters, Mains, Desserts, Drinks)
- Active tab indicator with animated underline
- Grid of menu cards (auto-fill, min 280px)
- Card hover: lift effect, border accent, background shift

**Menu Card Structure:**
- Circular thumbnail image (64px)
- Dish name (display font, h3 size)
- Description (secondary text, small size)
- Price (accent color, label font)
- Accent line divider

#### 6. Gallery
**Component**: `Gallery`
**File**: `src/components/Gallery.jsx`

**Layout:**
- CSS Grid masonry layout
- Mixed heights (tall/standard) for visual interest
- Image hover: scale (1.05x), overlay darken
- Lazy loading for performance

#### 7. Reservations Form
**Component**: `Reservations`
**File**: `src/components/Reservations.jsx`

**Layout:**
- Split panel design (image left, form right)
- Image panel with gradient overlay and text content
- Form panel with semi-transparent background (95% opacity) + blur

**Form Features:**
- Visible input fields with dark backgrounds
- Accent-colored labels (gold)
- Large, prominent submit button:
  - Increased padding (24px vertical)
  - Gold background with glowing shadow
  - Hover: lift effect + intensified shadow
- Validation with inline error messages
- Success state with confirmation message

#### 8. Reviews Carousel
**Component**: `Reviews`
**File**: `src/components/Reviews.jsx`

**Features:**
- Centered single-testimonial carousel
- Star rating display
- Auto-advance with pause on hover
- Dot navigation indicators
- Smooth fade transitions

#### 9. Contact Section
**Component**: `Contact`
**File**: `src/components/Contact.jsx`

**Layout:**
- Two-column grid (form left, map right)
- Contact form with validation
- Embedded Google Maps iframe
- Contact details (phone, email, address)
- Social media links

#### 10. Footer
**Component**: `Footer`
**File**: `src/components/Footer.jsx`

**Structure:**
- Four-column grid layout
  1. Brand column (logo, tagline, description)
  2. Navigation links
  3. Hours of operation
  4. Contact info + social icons
- Bottom bar with copyright and credits
- Top border with gradient accent line

### Data Architecture

**Central Data Source**: `src/data/restaurantData.js`

**Exported Objects:**
- `restaurant` - Business info, contact, location
- `hours` - Operating hours
- `about` - About section content
- `heroText` - Hero headline and CTA
- `navLinks` - Navigation menu items
- `menuData` - Menu items by category (starters, mains, desserts, drinks)
- `galleryImages` - Gallery photo URLs and metadata
- `reviews` - Customer testimonials
- `reservationTimes` - Available booking slots

## Interaction Patterns

### Scroll Reveal Animation
**Implementation**: `useScrollReveal` hook

**Behavior:**
- Elements with `.reveal` class start hidden (opacity 0, translateY 24px)
- IntersectionObserver triggers visibility at 85% viewport threshold
- Transition: 700ms ease-out
- Staggered delays for `.reveal-group` children (100ms increments)

### Hover States

**Buttons:**
- Background color shift (accent → accent-light)
- Lift effect (translateY -2px)
- Duration: 200ms ease-out

**Cards (Menu, Gallery):**
- Border color change (transparent → accent)
- Background color shift
- Image scale (1.05x)
- Lift effect (translateY -4px)

**Links:**
- Color shift (secondary → accent-light)
- Underline animation (width 0 → 100%)

### Focus States
- Accent-colored outline (2px solid)
- Visible focus ring for keyboard navigation
- Skip-to-content link for screen readers

## Responsive Design

### Breakpoints

**Desktop First Approach:**
- Large Desktop: 1200px+ (default)
- Desktop: 1024px - 1199px
- Tablet: 768px - 1023px
- Mobile: 320px - 767px

### Mobile Adaptations

**Navigation:**
- Hamburger menu button
- Full-screen slide-in drawer
- Stacked vertical links

**Hero:**
- Reduced font sizes (clamp handles this automatically)
- Centered text alignment
- Adjusted padding

**About:**
- Single column stack (image top, text bottom)
- Image aspect ratio change (16:9 instead of 4:5)

**Menu:**
- Grid collapses to single column
- Tabs remain horizontal with scroll

**Reservations:**
- Panels stack vertically (image top, form bottom)
- Form inputs remain 2-column on tablet, 1-column on mobile

**Gallery:**
- Fewer columns (3 → 2 → 1)
- All images standard height on mobile

**Footer:**
- 4 columns → 2 columns (tablet) → 1 column (mobile)

## Accessibility

### Semantic HTML
- Proper heading hierarchy (h1 → h2 → h3)
- `<nav>`, `<main>`, `<section>`, `<footer>` landmarks
- `<button>` vs `<a>` distinction

### Keyboard Navigation
- Logical tab order
- Visible focus states
- Escape key closes modals/menus
- Skip-to-content link

### Screen Reader Support
- Alt text for all images
- ARIA labels for icon-only buttons
- aria-current for active navigation
- aria-expanded for menu toggle
- Form labels associated with inputs

### Color Contrast
- Text on background: 14:1 ratio (AAA)
- Accent on background: 7:1 ratio (AA)
- Interactive elements meet 3:1 minimum

### Reduced Motion
- Respects `prefers-reduced-motion: reduce`
- Disables animations (0.01ms duration override)
- Maintains functionality without motion

## Performance Optimizations

### Video
- Preload: auto (for instant seeking)
- Muted (allows autoplay)
- No autoplay attribute (scroll-controlled)
- Cleaned file removes watermark (ffmpeg delogo filter)
- Fallback image for unsupported browsers

### Images
- Unsplash CDN with width parameter (?w=800)
- Quality parameter (?q=80) for balance
- Lazy loading for below-fold images
- WebP format with JPEG fallback

### CSS
- CSS variables for theming
- Scoped component styles
- Critical CSS inlined
- No unused styles

### JavaScript
- React code splitting
- Dynamic imports for routes
- RequestAnimationFrame for scroll
- Passive event listeners
- Debounced resize handlers

### Fonts
- Google Fonts with display=swap
- Limited font weights (300, 400, 500)
- Preconnect to fonts.googleapis.com

## Browser Support

**Target Browsers:**
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- iOS Safari 14+
- Chrome Android 90+

**Fallbacks:**
- Video: fallback to static image
- CSS Grid: flexbox fallback
- CSS variables: preprocessor fallback
- Scroll behavior: instant jump fallback

## Future Enhancements

**Phase 2 Considerations:**
- Online ordering integration
- Menu allergen filters
- Live table availability
- 3D/AR menu item previews
- Multi-language support
- Dark/light mode toggle
- Email newsletter signup
- Blog/news section
- Chef's table booking
- Wine pairing recommendations

## Design Tokens Export

```css
/* Color Tokens */
$color-bg-primary: #0E0C0A;
$color-accent: #C9933A;
$color-text-primary: #F2EDE6;

/* Spacing Tokens */
$space-4: 1rem;
$space-8: 2rem;
$space-16: 4rem;

/* Typography Tokens */
$font-display: 'Cormorant Garamond', Georgia, serif;
$text-h1: clamp(2.8rem, 5vw, 5rem);

/* Animation Tokens */
$duration-normal: 400ms;
$ease-out: cubic-bezier(0.22, 1, 0.36, 1);
```

## File Structure

```
restaurant-site/
├── public/
│   ├── hero.mp4 (original video)
│   └── hero_clean.mp4 (watermark removed)
├── src/
│   ├── components/
│   │   ├── ScrollVideoBackground.jsx
│   │   ├── ScrollVideoBackground.css
│   │   ├── Nav.jsx
│   │   ├── Nav.css
│   │   ├── Hero.jsx
│   │   ├── Hero.css
│   │   ├── About.jsx
│   │   ├── About.css
│   │   ├── Menu.jsx
│   │   ├── Menu.css
│   │   ├── Gallery.jsx
│   │   ├── Gallery.css
│   │   ├── Reservations.jsx
│   │   ├── Reservations.css
│   │   ├── Reviews.jsx
│   │   ├── Reviews.css
│   │   ├── Contact.jsx
│   │   ├── Contact.css
│   │   ├── Footer.jsx
│   │   ├── Footer.css
│   │   ├── BackToTop.jsx
│   │   └── BackToTop.css
│   ├── hooks/
│   │   ├── useScrollVideoSync.js
│   │   └── useScrollReveal.js
│   ├── data/
│   │   └── restaurantData.js
│   ├── styles/
│   │   └── globals.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── DESIGN.md (this file)
```

## Credits & Attribution

**Design System**: Custom design following modern luxury restaurant aesthetics
**Typography**: Google Fonts (Cormorant Garamond, Jost, Cinzel)
**Images**: Unsplash (placeholder content)
**Video Processing**: FFmpeg for watermark removal
**Framework**: React 18 + Vite 5
**Developed for**: Ember & Salt Restaurant, Jaipur
