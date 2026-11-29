# ND Suites by Sagar — Missing Client Information & Pre-Publish Checklist

This document lists all details not yet supplied by the hotel owner/client. In accordance with strict accuracy rules, **none of these items have been invented** in the Phase 1 codebase.

---

## 1. Critical Contact & Domain Details (Required Before Launch)
- [ ] **Reception Telephone Number** (for `CallButton`, Header/Footer, and Google Business alignment)
- [ ] **Official WhatsApp Booking Number** (for `WhatsAppButton` and booking inquiry links)
- [ ] **Official Reservations / Reception Email Address**
- [ ] **Confirmed Production Domain & SSL Verification** (currently using configurable reference `https://www.ndsuites.com`)
- [ ] **Final Address Sign-off** (confirm spelling/landmark of *Plot Number 2A/2B, Shraddhanand Peth, South Ambazari Road, Opposite Anna Idili, Nagpur – 440022, Maharashtra, India*)

## 2. Accommodation Details (Needed for Phase 2 Room Pages)
- [ ] Room tariff / nightly rack rates and seasonal pricing rules (INR, GST structure)
- [ ] Room floor areas (sq. ft. / sq. m.) for Suite, Business Twin Bed, Oak, and Maple rooms
- [ ] Bed configurations for Suite, Oak, and Maple rooms (king/queen/double)
- [ ] Maximum adult/child occupancy per room category
- [ ] Verified in-room and property-wide amenities list (e.g., Wi-Fi, breakfast inclusion, parking, elevator, room service, laundry, accessibility)
- [ ] Check-in and check-out times

## 3. Dining & Conference Details
- [ ] Fine Dining Restaurant name, cuisine focus, seating capacity, and daily operating hours
- [ ] Restaurant menu (or PDF/highlights) and breakfast/in-room dining policy
- [ ] Conference Hall name (if branded), seating styles (theater, classroom, U-shape, boardroom) up to the verified 50-person capacity, and included AV/catering facilities

## 4. Brand Story, Policies & Legal Information
- [ ] Opening year / hotel history / Sagar hospitality background (for `/about` — `HOTEL_CONFIG.about`)
- [ ] Verified guest reviews or Google rating link (never fabricate testimonials)
- [ ] Owner review & approval of the three editable draft legal templates:
  - `/privacy-policy` (Draft template only — not adopted hotel policy)
  - `/terms-and-conditions` (Draft template only — not adopted hotel policy)
  - `/cancellation-policy` (Draft template only — not adopted hotel policy)
- [ ] Verified exact Google Maps embed URL & Get Directions URL (`address.mapsVerified`, `googleMapsEmbedUrl`, `googleMapsUrl`)
- [ ] Optional contact form backend delivery endpoint (`contactFormEndpoint`) or WhatsApp fallback (`whatsappNumber`)
- [ ] Official social media URLs (Instagram, Facebook)

## 5. Visual & Media Assets
- [ ] High-resolution transparent/vector master of **ND Suites by Sagar** logo (`.svg` or transparent `.png` in addition to the supplied JPEG)
- [ ] Real photographs of Exterior, Reception, Lobby, Suite Rooms, Business Twin Bed Rooms, Oak Rooms, Maple Rooms, Fine Dining Restaurant, and Conference Hall
- [ ] Optional: Confirm whether the subtle AI watermark icon in the lower-right corner of the supplied hero video frames should be replaced/cropped cleanly before final production launch
