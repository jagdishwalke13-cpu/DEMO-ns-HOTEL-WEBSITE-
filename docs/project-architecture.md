# ND Suites by Sagar — Project Architecture (Phase 1)

## 1. Overview
This document defines the technical foundation for the **ND Suites by Sagar** boutique hotel website (Nagpur, Maharashtra, India). Phase 1 establishes the framework, design tokens, brand assets, centralized configuration, responsive layout shell, basic SEO infrastructure, and a dual-source responsive hero video system.

---

## 2. Technology Stack & Dependencies
- **Framework:** Next.js (App Router, TypeScript)
- **UI Library:** React 19
- **Styling:** Tailwind CSS v4 + CSS custom properties (`src/app/globals.css`)
- **Typography:** `next/font/google` — *Cormorant Garamond* (display serif) and *Plus Jakarta Sans* (clean geometric sans-serif), exposed via CSS variables `--font-serif` and `--font-sans`.
- **Icons:** `lucide-react` (used sparingly for crisp, refined 16–20px UI controls).
- **Code Quality:** TypeScript strict mode, ESLint (`eslint-config-next`).

No heavy animation libraries, booking engines, payment SDKs, or unnecessary backend APIs are introduced in Phase 1.

---

## 3. Directory Structure

```text
public/
  images/
    brand/
      nd-suites-logo.png
    hotel/
      exterior/
      reception/
      lobby/
      rooms/
        suites/
        business-twin/
        oak/
        maple/
      restaurant/
      conference/
      gallery/
    posters/
      hero-desktop-poster.webp
      hero-mobile-poster.webp
  videos/
    nd-suites-hero-desktop.mp4      # 1920x1080 (16:9 landscape)
    nd-suites-hero-mobile.mp4       # 1080x1920 (9:16 portrait)

src/
  app/
    layout.tsx                      # Root HTML, fonts, global metadata, Header/Footer shell
    page.tsx                        # Complete 11-section Homepage
    rooms/
      page.tsx                      # Rooms & Suites category overview (/rooms)
      suite-rooms/page.tsx          # Dedicated Suite Rooms page (/rooms/suite-rooms)
      business-twin-rooms/page.tsx  # Dedicated Business Twin Rooms page (/rooms/business-twin-rooms)
      oak-rooms/page.tsx            # Dedicated Oak Rooms page (/rooms/oak-rooms)
      maple-rooms/page.tsx          # Dedicated Maple Rooms page (/rooms/maple-rooms)
    dining/page.tsx                 # Fine Dining Restaurant (/dining)
    meetings-events/page.tsx        # Conference Hall & Events (/meetings-events)
    gallery/page.tsx                # Categorized Photo & Approved Video Gallery (/gallery)
    about/page.tsx                  # Editorial About ND Suites (/about)
    contact/page.tsx                # Contact details, gated Google Maps & Contact Form (/contact)
    book-now/page.tsx               # Dedicated Booking Enquiry page (/book-now)
    privacy-policy/page.tsx         # Draft Privacy Policy template (/privacy-policy)
    terms-and-conditions/page.tsx   # Draft Terms & Conditions template (/terms-and-conditions)
    cancellation-policy/page.tsx    # Draft Cancellation Policy template (/cancellation-policy)
    globals.css                     # Design tokens, utility classes, typography, button/card styles
    robots.ts                       # Search engine crawl directives
    sitemap.ts                      # XML sitemap covering all active Phase 1–3 routes
  components/
    layout/
      Header.tsx                    # Sticky/overlay responsive navigation bar
      Footer.tsx                    # Boutique footer with verified location & pending contact placeholders
      MobileMenu.tsx                # Accessible slide/drawer mobile navigation with focus management
    home/
      FeaturedRooms.tsx             # Verified 30-room inventory linking to each dedicated category route
      HeroSection.tsx               # Responsive hero section with HTML/CSS editorial overlay & CTAs
      HeroVideo.tsx                 # Dual-video source switcher (>=768px landscape vs <768px portrait)
      HotelIntroduction.tsx         # Brand story, dining/conference cards, gallery preview & contact inquiry
    rooms/
      BookingInquiryPanel.tsx       # Date-validated booking enquiry form & WhatsApp message generator
      RoomCategoryCard.tsx          # Reusable category summary card linking to dedicated category route
      RoomCategoryDetailTemplate.tsx # Reusable 7-section detail template shared across all 4 room routes
      RoomGalleryLightbox.tsx       # Responsive category gallery with modal lightbox & touch swipe
    common/
      BrandLogo.tsx                 # Logo renderer with graceful typographic fallback
      Button.tsx                    # Primary, secondary, and ghost button/link system
      CallButton.tsx                # Configurable telephone CTA (disabled/placeholder until verified)
      Container.tsx                 # Max-width responsive page container
      ImageWrapper.tsx              # Aspect-locked Next/Image frame with subtle border & fallback
      SectionHeading.tsx            # Eyebrow, serif title, gold rule, and optional lead copy
      WhatsAppButton.tsx            # Configurable WhatsApp CTA with category-aware prefill support
  config/
    hotel.ts                        # Single source of truth for brand, address, rooms, facilities, contact status
    navigation.ts                   # Desktop/mobile nav items (incl. Rooms dropdown) & planned route map
    rooms.ts                        # Centralized typed data model for the 4 room categories
    theme.ts                        # Typed reference for brand color palette & breakpoints
  lib/
    media.ts                        # Server-side asset & room directory image inspection (no fake assets)
    roomMetadata.ts                 # Shared SEO metadata generator for the 4 room category routes
    utilities.ts                    # Classname merging (`cn`) and link/config helpers
    whatsapp.ts                     # Reusable WhatsApp enquiry message formatter & URL encoder

docs/
  project-architecture.md
  design-system.md
  asset-register.md
  hotel-content-register.md
  missing-client-information.md
```

---

## 4. Key Architectural Decisions

### 4.1 Single Source of Truth (`src/config/hotel.ts`)
All verified hotel data (brand identity, editable Nagpur address, 30-room inventory breakdown, restaurant, 50-person conference hall) and pending contact fields (`phone`, `whatsapp`, `email`, `productionDomain`) live in `src/config/hotel.ts`. Components never hardcode contact details or invent missing metrics. When `phone` or `whatsapp` is `null`, `CallButton` and `WhatsAppButton` cleanly render non-broken, clearly labeled inquiry states instead of fabricated `tel:` or `wa.me` links.

### 4.2 Responsive Dual-Video Hero Strategy
Desktop (`>= 768px`) and mobile (`< 768px`) use two distinct video compositions (`16:9` vs `9:16`), not one cropped file.
- **No dual downloads:** The client `<HeroVideo>` component detects viewport width via `window.matchMedia("(min-width: 768px)")` and `prefers-reduced-motion: reduce` before mounting a single `<video>` element with only the matching source (`preload="metadata"`).
- **Immediate first paint:** The matching WebP poster image (`hero-desktop-poster.webp` or `hero-mobile-poster.webp`) renders immediately underneath/prior to video readiness so initial render is never blocked.
- **Asset existence detection:** A server component passes verified file availability from `src/lib/media.ts` (`fs.existsSync` in `public/`) so missing video files never cause broken network requests or console errors—falling back seamlessly to the designated poster.

### 4.3 Navigation & Phase Boundary
Only the Phase 1 homepage (`/`) and its anchored sections (`#overview`, `#rooms`, `#dining`, `#events`, `#contact`) are active navigable routes in Phase 1. Future Phase 2+ routes (`/rooms`, `/dining`, `/meetings-events`, `/gallery`, `/about`, `/contact`, etc.) are documented in `src/config/navigation.ts` as planned routes without creating stub/empty pages or broken 404 links in the primary header.
