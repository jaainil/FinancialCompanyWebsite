# Design Guidelines for Darp Corporation Financial Services Website

## Design Approach

**Reference-Based Premium Financial Advisory**
Drawing inspiration from industry leaders like Stripe (premium simplicity), Vanguard (trust and stability), and Fidelity (comprehensive service presentation) while maintaining warmth appropriate for a family-run advisory firm. The design balances institutional credibility with personal approachability.

**Core Principles:**
- Trust through clarity and transparency
- Professionalism without coldness
- Premium aesthetic reflecting wealth management expertise
- Local connection with family-run warmth
- Goal-oriented, educational tone

## Typography System

**Font Pairing:** Playfair Display (serif) + Inter (sans-serif)

**Hierarchy:**
- **Hero Headlines:** Playfair Display, 3.5rem (56px) desktop / 2.25rem (36px) mobile, font-weight 700, line-height 1.1
- **Section Headers:** Playfair Display, 2.5rem (40px) desktop / 1.875rem (30px) mobile, font-weight 600
- **Subheadings:** Inter, 1.5rem (24px), font-weight 600, letter-spacing -0.02em
- **Body Text:** Inter, 1.125rem (18px), font-weight 400, line-height 1.7 for readability
- **Small Text/Captions:** Inter, 0.875rem (14px), font-weight 500
- **CTA Buttons:** Inter, 1rem (16px), font-weight 600, letter-spacing 0.03em (all caps)

## Layout System

**Spacing Primitives:** Use Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- Component padding: p-8, p-12, p-16
- Section spacing: py-16 (mobile), py-24 (desktop), py-32 (major sections)
- Card spacing: p-6, p-8
- Grid gaps: gap-6, gap-8, gap-12

**Container System:**
- Full-width sections: w-full with max-w-7xl mx-auto px-6 lg:px-8
- Content sections: max-w-6xl mx-auto
- Text-heavy content: max-w-4xl mx-auto
- Narrow forms/contact: max-w-2xl mx-auto

## Component Library

### Navigation
**Desktop Header:**
- Fixed/sticky navigation with subtle backdrop blur
- Logo (left), navigation links (center), CTA buttons (right)
- Dropdown menus for Services (8 service categories)
- Contact numbers and WhatsApp icon in top utility bar

**Mobile Navigation:**
- Hamburger menu with full-screen overlay
- Service categories as expandable accordion
- Prominent CTA buttons in mobile menu

### Hero Section (Homepage)
**Layout:** Full viewport height (90vh) with compelling financial planning imagery
- Split layout: 60% content (left) / 40% imagery (right) on desktop
- Centered stacked on mobile
- Large headline with supporting subheadline
- Two-button CTA: Primary "Schedule Free Consultation" + Secondary "Our Services"
- Trust indicators below: "Established 2011" • "5-Star Rated" • "10,000+ Clients"
- Buttons with blurred background overlay when on images

### Four Wealth Pillars Section
**Grid Layout:** 2x2 grid (desktop) / single column (mobile)
- Each pillar as large card with icon, title, description, service list
- Cards: Create Wealth, Diversify Wealth, Protect Wealth, Secure Wealth
- Hover elevation effect with subtle shadow increase
- Icons: 64px size, positioned top-left of card

### Service Cards (Services Overview)
**Masonry-style grid:** 3 columns (desktop) / 2 columns (tablet) / 1 column (mobile)
- Image header (investment-related visuals)
- Service title, brief description (3-4 lines)
- "Learn More" link with arrow
- Minimum investment amounts displayed where relevant (PMS: ₹50L+)

### Individual Service Pages
**Hero Section:** Service-specific imagery with breadcrumb navigation
**Content Structure:**
- "What is [Service]?" educational section with clear explanations
- "How It Works" process breakdown (numbered steps)
- "Benefits" section with icon grid (3-4 columns)
- "How Darp Corporation Guides You" value proposition
- Related services sidebar
- CTA section: "Ready to Start?" with contact form

### About Us Page
**Sections:**
- Founder story with professional headshots (Mr. Piyush Jani & Ms. Alkaben P. Jani)
- Company timeline: 2011 founding → 10+ years → 5-star satisfaction
- Mission statement callout box with subtle background treatment
- Philosophy section: long-term relationships, not quick sales
- Team credentials and regulatory registrations
- Office photo gallery

### Testimonials Section
**Layout:** Rotating carousel + static grid
- Large featured testimonial with client photo (where available)
- Smaller testimonial cards in 3-column grid
- Quote marks as design element
- Client name, goal achieved (Child Education, Retirement, etc.)
- Star ratings prominently displayed

### Contact Page
**Two-column layout (desktop):**
- Left: Contact form with fields for name, phone, email, service interest, message
- Right: Company details card with:
  - Full address with map pin icon
  - Operating hours with clock icon
  - Contact numbers (clickable tel: links)
  - Email addresses
  - WhatsApp quick contact button
- Full-width Google Maps embed below
- Bottom CTA: "Visit Our Office in Surat"

### Footer
**Multi-column layout:**
- Company info column: logo, brief tagline, address
- Quick Links: Services dropdown, About, Testimonials, Contact
- Services column: All 8 services linked
- Contact column: Phone numbers, email, operating hours
- Bottom bar: Copyright, regulatory disclosures (GSTN, AMFI registration), Privacy Policy, Terms
- Social media icons (if applicable)
- Newsletter signup: "Financial Tips & Market Insights"

## Images Strategy

**Hero Section:** Large professional image showing:
- Financial advisor consulting with family/couple
- Modern office setting or planning session
- Conveys trust, professionalism, and personal connection
- High-quality, warm lighting, genuine interactions

**Service Pages:** Contextual imagery for each service:
- Stock Market: Trading floor or graphs/charts
- PMS: Executive planning session
- Mutual Funds: Family financial planning
- Insurance: Protection/security concepts
- Retirement: Elderly couple comfortable lifestyle

**About Us:** Team photos showing Mr. Piyush Jani and Ms. Alkaben P. Jani in professional yet approachable setting

**Throughout Site:** Supporting imagery showing:
- Growth graphs and financial success
- Diverse client demographics (families, professionals)
- Surat landmarks for local connection
- Trust and stability visual metaphors

## Form Design

**Styling:**
- Input fields with subtle border, rounded corners (rounded-lg)
- Focus states with border highlight
- Labels above inputs, required fields marked with asterisk
- Generous padding inside inputs (p-4)
- Submit buttons full-width on mobile, inline on desktop
- Success/error states with clear messaging

## Buttons & CTAs

**Primary CTA:** Solid background, medium shadows, hover lift effect
**Secondary CTA:** Outlined style with border
**Sizing:** Generous padding (px-8 py-4), min-height for touch targets
**Icons:** Paired with text where appropriate (phone icon + "Call Now")

## Micro-Interactions (Minimal)

- Smooth scroll behavior for anchor links
- Subtle fade-in on scroll for section reveals
- Card hover states: slight elevation increase
- Button hover: subtle scale (1.02) and shadow depth
- No distracting animations on critical content