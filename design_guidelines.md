# Alamine Youth Website Design Guidelines

## Design Approach

**Reference-Based Approach** drawing inspiration from high-impact social good organizations like charity: water, UNICEF, and Teach For America. These organizations excel at emotional storytelling, impact visualization, and conversion-optimized donation flows.

**Core Principles:**
- Emotional resonance through authentic visual storytelling
- Clarity in mission communication
- Trust-building through transparency and impact metrics
- Conversion-focused donation pathways

---

## Typography System

**Font Families:**
- Primary: Inter or DM Sans (modern, humanitarian feel)
- Accent/Display: Playfair Display or Cormorant Garamond (elegant, impactful headlines)

**Hierarchy:**
- Hero Headlines: 4xl to 7xl, display font, bold weight
- Section Headers: 3xl to 4xl, primary font, semibold
- Subsections: xl to 2xl, primary font, medium weight
- Body Text: base to lg, primary font, regular weight
- Captions/Labels: sm to base, primary font, medium weight

---

## Layout & Spacing System

**Container Strategy:**
- Full-width sections with inner max-w-7xl containers
- Content sections: max-w-6xl
- Text-heavy areas: max-w-4xl

**Spacing Primitives:**
Tailwind units of **4, 6, 8, 12, 16, 20, 24** for consistent rhythm
- Component padding: p-6 to p-8
- Section spacing: py-16 to py-24 (desktop), py-12 to py-16 (mobile)
- Element gaps: gap-6 to gap-12
- Margins between major sections: mb-20 to mb-32

**Grid Systems:**
- Feature cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Moral code pillars: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 (6 items total)
- Impact stats: grid-cols-2 lg:grid-cols-4

---

## Page Structure & Components

### Hero Section (Full viewport: min-h-screen)
- Large, powerful background image showing empowered youth
- Gradient overlay for text readability
- Centered content with dramatic headline and mission statement
- Dual CTA buttons with blurred backgrounds: "Donate Now" (primary) + "Learn Our Story" (secondary)
- Subtle scroll indicator at bottom

### Impact Statistics Bar
- Full-width, visually distinct section
- 4-column layout showcasing: Youth Served, Programs Completed, Partner Organizations, Success Rate
- Large numbers with animated counters
- Brief descriptive labels below each stat

### Mission Statement Section
- Two-column layout: compelling copy left, authentic youth photo right
- max-w-6xl container
- The Arabic word "alamine" explanation with emphasis on key values
- Strategic use of bold typography for "honesty, loyalty, dependability"

### Six Moral Code Pillars
- 3-column grid (2 rows)
- Each card includes:
  - Custom icon illustration at top
  - Bold title (xl font)
  - 2-3 sentence description
  - Subtle hover elevation effect
- Cards have gentle rounded corners (rounded-2xl) with subtle shadow
- Internal padding: p-8

### Visual Journey/Timeline Section
- Horizontal or stepped vertical timeline showing youth transformation
- 4-5 stages from "Selection" → "Guidance" → "Development" → "Leadership" → "Impact"
- Each stage with icon, title, description
- Connected with subtle line/path graphic

### Youth Stories Showcase
- Large feature cards in masonry or carousel layout
- Each story card includes:
  - Portrait photo of youth
  - Brief quote or testimony
  - Name and program year
  - "Read Full Story" link
- 2-column desktop, single-column mobile

### Partnership & Engagement Section
- Logo grid of partner universities and corporate partners
- 4-5 columns of grayscale logos with hover color effect
- Section header: "Building Networks of Support"

### Dual Donation CTA Section
- Prominent, full-width section with gradient or solid background
- Two large, equal-width cards side by side
- USA Donation card | Jordan Donation card
- Each includes flag icon, brief explanation, prominent button
- Additional text: "100% of your donation goes directly to youth programs"

### Footer
- Multi-column layout (4 columns desktop)
  - About/Mission (brief)
  - Quick Links (Our Approach, Impact, Stories)
  - Contact Information
  - Social Media + Newsletter Signup
- Bottom bar with copyright and legal links
- Social media icons for LinkedIn and Instagram

---

## Component Specifications

### Buttons
- Primary: Large (px-8 py-4), rounded-full, bold text
- Secondary: Large (px-8 py-4), rounded-full, outlined style
- On-image buttons: backdrop-blur-lg with semi-transparent background
- Consistent hover states with subtle transform scale

### Cards
- Rounded corners: rounded-2xl
- Subtle shadows: shadow-md default, shadow-xl on hover
- Internal spacing: p-6 to p-8
- Smooth transitions on all interactive states

### Navigation
- Sticky header with backdrop-blur effect on scroll
- Logo left, menu items center/right, "Donate" CTA button (highlighted)
- Mobile: Hamburger menu with smooth slide-in drawer

### Icons
- Use Heroicons for UI elements
- Custom illustrated icons for the Six Moral Code pillars

---

## Images & Visual Content

**Hero Section:**
- Large, high-quality hero image: Empowered youth in educational or leadership setting, ideally showing diversity and engagement
- Image should convey hope, potential, and transformation

**Section Images:**
- Mission statement: Authentic photo of youth engaged in program activities
- Youth stories: Portrait-style photos with genuine expressions
- Our Approach: Process or timeline illustrations/photos

**Additional Visuals:**
- Partner logos (grayscale with hover color)
- Icon illustrations for moral code pillars
- Background patterns or subtle geometric elements for visual interest

---

## Animations (Minimal, Strategic)

- Scroll-triggered fade-in for sections (subtle, once)
- Counter animation for impact statistics
- Smooth hover transitions on cards and buttons
- Parallax effect on hero section (very subtle)
- No autoplay carousels or distracting motion

---

## Accessibility & Responsiveness

- Maintain WCAG AA contrast ratios throughout
- Keyboard navigation for all interactive elements
- Mobile-first responsive design
- Touch-friendly tap targets (minimum 44x44px)
- Semantic HTML structure with proper heading hierarchy

---

## Key Differentiators from Current Site

1. **Visual Impact:** Professional photography and modern layout vs. basic WordPress template
2. **Emotional Engagement:** Story-driven design with authentic imagery
3. **Conversion Focus:** Strategic CTA placement and dual donation pathways
4. **Modern Aesthetics:** Contemporary typography, spacing, and component design
5. **Impact Demonstration:** Quantified success metrics prominently displayed

This design will position Alamine Youth as a professional, trustworthy organization worthy of both donor support and marketing agency partnership.