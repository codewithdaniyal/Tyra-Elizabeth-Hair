# Tyra Elizabeth Hair — Premium Hair Salon Website

A beautiful, modern website for Tyra Elizabeth Hair, a boutique hair salon in Stockport, UK.

## 🎨 Design

The website features a premium, warm aesthetic inspired by luxury beauty salons:

- **Color Palette:**
  - Deep Espresso (`#1A1A1A`) - Primary text and dark backgrounds
  - Warm Copper (`#B5541A`) - Primary accent for CTAs and highlights
  - Caramel (`#C9924A`) - Secondary accent for badges and icons
  - Soft Cream (`#F9F4EE`) - Background
  - Warm Taupe (`#8B7B6B`) - Secondary text

- **Typography:**
  - Playfair Display - Elegant serif for headings
  - DM Sans - Clean, modern sans-serif for body text

## ✨ Features

### Home Page
- Full-viewport hero section with gradient background
- Featured services showcase
- Customer reviews section
- Opening hours display
- Smooth scroll animations with Framer Motion

### Services Page
- Comprehensive service listing with categorization
- Interactive category filters
- Hair length variant selection (short/medium/long)
- Separate add-on services section
- Real-time service details with pricing and duration

### Booking System (3-Step Process)
1. **Choose Service** - Browse and select from all available services
2. **Pick Date & Time** - Interactive calendar with availability checking
3. **Your Details** - Form validation with React Hook Form

Features:
- Auto-selection from service links
- Real-time time slot generation based on opening hours
- Booking summary sidebar
- Success confirmation with calendar download (.ics file)

### Gallery
- Responsive masonry-style grid
- Hover effects with category tags
- Professional portfolio showcase

### Contact Page
- Salon information with opening hours
- Contact form with validation
- Location details and directions
- Amenities showcase

## 🛠️ Technology Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first styling with custom theme
- **Framer Motion** - Smooth animations and transitions
- **React Hook Form** - Form validation
- **date-fns** - Date manipulation
- **Lucide React** - Beautiful icon library

## 📂 Project Structure

```
src/app/
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          # Sticky navigation with mobile menu
│   │   └── Footer.tsx           # Site footer
│   ├── booking/
│   │   ├── BookingSteps.tsx     # Step indicator
│   │   ├── BookingCalendar.tsx  # Date selection calendar
│   │   └── TimeSlotPicker.tsx   # Time slot selection
│   └── ui/
│       ├── StarRating.tsx       # Star rating component
│       └── Spinner.tsx          # Loading spinner
├── pages/
│   ├── Home.tsx                 # Landing page
│   ├── Services.tsx             # Services catalog
│   ├── Book.tsx                 # Multi-step booking flow
│   ├── Gallery.tsx              # Portfolio gallery
│   └── Contact.tsx              # Contact information and form
├── data/
│   └── mockData.ts              # Mock data for services, reviews, etc.
├── routes.tsx                   # Route configuration
└── App.tsx                      # Root component
```

## 🎯 Key Features

### Mock Data
The site uses realistic mock data including:
- 40+ hair services across 6 categories
- 4 verified customer reviews
- Weekly opening hours
- Salon contact information

### Responsive Design
- Mobile-first approach
- Adaptive layouts for all screen sizes
- Touch-friendly interactions
- Optimized mobile navigation

### Accessibility
- Semantic HTML structure
- ARIA labels where needed
- Keyboard navigation support
- Focus states on interactive elements
- High contrast text for readability

### User Experience
- Smooth page transitions
- Loading states for async operations
- Form validation with helpful error messages
- Calendar download for confirmed bookings
- Intuitive multi-step booking process

## 🚀 Getting Started

This is a frontend-only demo. All data is mocked and no backend connection is required.

### Features Ready for Backend Integration:
When connecting to a real backend (like Supabase), the following are ready:
- Service catalog with filtering and variants
- Booking form with complete validation
- Time slot availability checking
- Contact form submissions
- Review management

## 📍 Salon Information

**Tyra Elizabeth Hair**
- Address: 200 Hall Street, Offerton, Stockport, SK1 4JG
- Stylist: Tyra Turner
- Services: Haircuts, Colouring, Highlights, Balayage, Treatments

## 🎨 Brand Voice

Premium, warm, and intimate — offering a one-to-one salon experience. Not corporate, but personal and welcoming.

---

Built with ❤️ for Tyra Elizabeth Hair
