# Flyroot International – Premium Travel Agency Landing Page

**Tagline:** *Fly Your Route. Find Your Journey.*  
**Primary Contact / WhatsApp:** +91 79075 97050

---

## 🌟 Overview

A modern, high-performance, single-page landing website designed for **Flyroot International**, restyled with a clean, spacious travel agency theme inspired by **Trip Valley** (`tripvalley.in`). Built with React, Vite, and Tailwind CSS, focusing on premium typography, travel aesthetics, mobile responsiveness, and high-conversion WhatsApp interactions.

---

## 🎨 Color Palette & Typography

- **Deep Navy:** `#0B1F3A`
- **Sunset Orange:** `#FF7A2F`
- **Warm White:** `#FAF8F5`
- **Soft Teal:** `#72B7AC`
- **Light Beige:** `#F1EDE6`
- **Typography:**
  - Headings: `Playfair Display` (Serif)
  - Body & UI: `Inter` (Sans-serif)

---

## 📁 Project Structure

```
flyroot-international/
├── index.html                 # Semantic HTML5, Google Fonts & SEO metadata
├── package.json               # Dependencies & scripts
├── tailwind.config.js         # Custom palette, typography, and shadows
├── vite.config.js             # Vite configuration
├── public/
│   └── assets/
│       └── images/
│           ├── logo.jpg       # Official Flyroot logo (Original)
│           ├── logo-clean.png # Crisp transparent logo for navbar & footer
│           ├── logo-banner.png# Banner logo & favicon
│           ├── hero.jpg       # Hero travel background
│           ├── about.jpg      # About section feature photo
│           ├── founder.jpg    # Founder portrait placeholder
│           ├── cofounder.jpg  # Co-Founder portrait placeholder
│           ├── destinations/  # Optional local destination photos
│           └── gallery/       # Optional local gallery photos
└── src/
    ├── data/
    │   └── siteConfig.js      # ⚙️ Central configuration file (Edit details here!)
    ├── components/
    │   ├── Navbar.jsx         # Sticky glassmorphism nav with mobile drawer
    │   ├── Hero.jsx           # Fullscreen hero with CTA & trust indicator
    │   ├── About.jsx          # 2-column story, values & highlights
    │   ├── Destinations.jsx   # Visual destination showcase (Filterable, No packages)
    │   ├── Founder.jsx        # Leadership section (Founder & Co-Founder cards)
    │   ├── WhyChooseUs.jsx    # 6 feature cards with Lucide icons
    │   ├── Gallery.jsx        # Responsive gallery with click-to-expand lightbox
    │   ├── Testimonials.jsx   # Sample reviews marked as demonstration placeholders
    │   ├── Contact.jsx        # Contact info, inquiry topics & prefilled WhatsApp
    │   ├── Footer.jsx         # Brand, links, destinations & copyright
    │   ├── FloatingWhatsApp.jsx# Floating pulsing WhatsApp button + back-to-top
    │   └── BrandIcons.jsx     # SVG social media icons
    ├── App.jsx                # Layout orchestrator
    ├── index.css              # Tailwind directives & custom utilities
    └── main.jsx               # React entry point
```

---

## ⚙️ Easy Customization (`src/data/siteConfig.js`)

All agency details, phone numbers, WhatsApp text, destinations, and founder information can be updated in a single file without modifying any component code:

```javascript
// Open src/data/siteConfig.js
export const siteConfig = {
  brand: {
    name: "Flyroot International",
    phone: "+91 79075 97050",
    email: "flyrootresorts@gmail.com",
    address: "Flyroot International, Calicut, Kerala, India",
    // ...
  },
  whatsapp: {
    number: "917907597050", // Country code + 10-digit number without spaces or '+'
    defaultMessage: "Hello Flyroot International! I would like to inquire about planning my next travel journey.",
  },
  supportNumbers: [
    { label: "Customer Helpline 1", number: "+91 79071 80960", raw: "917907180960" },
    { label: "Customer Helpline 2", number: "+91 73568 68455", raw: "917356868455" },
    { label: "Customer Helpline 3", number: "+91 88487 89545", raw: "918848789545" },
    { label: "Customer Helpline 4", number: "+91 80751 90919", raw: "918075190919" },
  ],
  founders: [
    {
      name: "Mohammed Shan",
      roleBadge: "Founder",
      title: "Founder & CEO",
      // ...
    },
    {
      name: "Co-Founder Name",
      roleBadge: "Co-Founder",
      title: "Co-Founder & Managing Director",
      // ...
    }
  ]
}
```

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Local Development Server
```bash
npm run dev
```

### 3. Build for Production (Zero backend required)
```bash
npm run build
```
Output will be generated in the `dist/` directory.

### 4. Deploy Free to Netlify / Cloudflare Pages / Vercel
- **Build command:** `npm run build`
- **Publish directory:** `dist`

---

## 📱 Features & Highlights
- **100% Mobile First & Responsive:** Optimized touch targets, zero horizontal scroll, fast loading.
- **Visual Destination Showcase:** Features Kashmir, Manali, Goa, Munnar, Ooty, Wayanad, Vagamon, Dubai, Thailand, Bali, and Maldives without package clutter.
- **Lightbox Gallery:** Keyboard (Esc, Arrow keys) and click navigation.
- **One-Click WhatsApp Leads:** Every destination and contact CTA pre-populates a polite inquiry directly to `+91 79075 97050`.
- **Placeholder Transparency:** Testimonials clearly marked as placeholders for genuine reviews.

