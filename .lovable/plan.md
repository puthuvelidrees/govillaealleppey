# Restructure Packages: 1–3 Hour Ladder at ₹1,000/Hour

## Goal
Offer exactly these five packages, all ₹1,000 per hour, and remove anything longer than 3 hours:

| Duration | Price |
|---|---|
| 1 Hour | ₹1,000 |
| 1.5 Hours (Sunset) | ₹1,500 |
| 2 Hours | ₹2,000 |
| 2.5 Hours | ₹2,500 |
| 3 Hours (Sunrise) | ₹3,000 |

## Changes

### 1. `src/data/packages.ts`
- **New 1-Hour package**: "1-Hour Alleppey Shikara Ride", ₹1,000, slug `1-hour-shikara-ride` — quick intro ride through narrow Kuttanadu canals, foldable roof, up to 7 guests.
- **Kuttanadu Village Backwater Tour**: change 4 Hours / ₹4,000 → 2.5 Hours / ₹2,500; update description, long description, meta title, and meta description (drop "4-hour" wording, mention 2.5 hours).
- **Remove** the "Full Day Alleppey Backwater Cruise" (8 Hours / ₹8,000) package entirely.
- Keep 2-Hour Shikara (₹2,000), Sunset 1.5-Hour (₹1,500), Sunrise 3-Hour (₹3,000) as-is.
- Update `homePackages`: village tour becomes 2.5 Hours / ₹2,500.

### 2. `src/components/BookingModal.tsx`
- Fix stale internal package names so time-slot auto-selection works with the real package names ("2-Hour Alleppey Shikara Ride", "Kuttanadu Village Backwater Tour", "Sunset Boat Ride Alleppey", "Sunrise Photography Tour Alleppey", "1-Hour Alleppey Shikara Ride"); remove the Full Day entry.
- Remove the per-person logic for sunset: the sunset package becomes a flat ₹1,500 per boat (like all packages), so no "per person ₹600" calculation and no minimum-2-guest price note tied to that logic. Keep the sunset slot's min-guest requirement from the package data.

### 3. Copy updates elsewhere
- `src/pages/HomePage.tsx` (~line 340) and `src/pages/PackagesPage.tsx` (~line 30): change "full-day backwater cruises/adventures" wording to reflect rides up to 3 hours.
- `index.html` JSON-LD description (~line 71): remove "full-day backwater cruises".
- `src/data/blogPosts.ts` (~line 119): change "4-5 hour tour" for the Kuttanadu Village Tour to "2.5-hour tour".

### 4. Verification
- Check the build log for errors.
- View the Packages page and a package detail page in the preview to confirm the five packages render with correct durations and prices.
- Open the booking modal and confirm price summary shows the flat ₹1,000/hour per-boat total.
