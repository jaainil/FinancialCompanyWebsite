# Darp Corporation - Financial Services Website

## Project Overview
A premium financial advisory website for Darp Corporation, a Surat-based financial services firm established in 2011. The website showcases comprehensive financial planning services including stock market investments, portfolio management, mutual funds, insurance, and retirement planning.

## Recent Changes
- **October 26, 2025**: Initial website creation with complete frontend implementation
  - All 8 service pages (Stock Market, PMS, Mutual Funds, ETFs, Life Insurance, Health Insurance, General Insurance, Retirement Planning)
  - Home page with four wealth pillars section
  - About Us page with leadership profiles
  - Testimonials page
  - Contact page with consultation form and Google Maps integration
  - Premium design system with deep navy blue (#1E2A5E) and metallic gold (#D4AF37) color palette
  - Playfair Display + Inter typography system

## Project Architecture

### Frontend Structure
- **Pages**: Home, About, Testimonials, Contact, 8 Service Pages
- **Components**: Navigation with services dropdown, Footer with contact info
- **Design System**: Custom color palette matching brand identity
  - Primary: Deep navy blue (228 56% 25%)
  - Secondary: Metallic gold (43 90% 54%)
  - Typography: Playfair Display (serif) + Inter (sans-serif)

### Backend Structure
- **API Routes**: `/api/consultation` - Contact form submissions
- **Storage**: In-memory storage for consultation requests
- **Schema**: Consultation request model with validation

### Key Features
1. **Four Wealth Pillars**: Create, Diversify, Protect, Secure
2. **Service Pages**: Detailed educational content for each financial service
3. **Client Testimonials**: Real client success stories with 5-star ratings
4. **Contact Form**: Book consultation with service interest selection
5. **Google Maps Integration**: Office location in Surat
6. **Responsive Design**: Mobile-first approach with smooth animations
7. **SEO Optimization**: Meta tags and descriptions for local Surat market

### Contact Information
- **Address**: 14, Ruchi Shopping Centre, Kawas Patiya, Opp. Ichhapor Police Station, Surat – 394510
- **Phone**: 9825675827 / 9825228575
- **Email**: darpcorp@gmail.com
- **Hours**: Mon-Fri: 9 AM - 8 PM | Sat-Sun: 9 AM - 1 PM
- **GSTN**: 24ABGPJ0874J2ZM

### Leadership
- **Mr. Piyush Kumar Jani**: Principal Advisor, Authorised Person of Jainam Broking Limited
- **Ms. Alkaben P. Jani**: Legal Proprietor

## Tech Stack
- **Frontend**: React + TypeScript, Wouter (routing), TanStack Query, Shadcn UI
- **Backend**: Express.js, Drizzle ORM
- **Styling**: Tailwind CSS with custom design tokens
- **Fonts**: Playfair Display (serif), Inter (sans-serif)
- **Storage**: In-memory (MemStorage)

## Development Notes
- Design guidelines established in `design_guidelines.md`
- All color values use HSL format for consistency
- Component library follows Shadcn UI patterns
- Form validation using Zod schemas
- Responsive breakpoints: mobile-first approach
