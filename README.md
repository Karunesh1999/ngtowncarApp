# NG Town Car: Mobile App (React + Vite)

Mobile-first booking app for **NG Town Car / Seattle Town Car Service** (ngtowncar.com).
Visual design follows the supplied reference (soft grey canvas, white rounded cards, yellow accent,
pill chips, floating bottom nav). All content and pricing logic come from the real website.

**Stack:** React 18, Vite 5, TypeScript, Tailwind CSS 3, shadcn/ui (Radix), lucide-react, React Router 6.

## Run
```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in /dist
```
On desktop the app renders inside a phone frame; on a phone it is full screen.

## Screens (20 routes)
| Route | Screen |
|---|---|
| `/welcome` | Onboarding with slide-to-start button |
| `/login` | Sign in / Create account / Continue as guest |
| `/` | Home: search, filters, category chips, fleet cards |
| `/vehicle/:id` | Vehicle details: specs, features, SeaTac rate rules, Message / Book Now |
| `/book` | Booking form with live price summary |
| `/book/confirmed/:id` | Booking confirmation |
| `/rates` | Rates from & to SeaTac by city and vehicle class |
| `/trips`, `/trips/:id` | My trips (upcoming / completed / cancelled), trip detail, cancel |
| `/favorites` | Saved vehicles |
| `/services`, `/services/:id` | Services list and detail |
| `/profile`, `/profile/edit` | Profile, preferences, edit profile |
| `/notifications` | Notifications |
| `/messages` | Chat with dispatch |
| `/contact` | Phone, email, map, social, web booking link |
| `/about` | Company story, why us, testimonials, FAQ |

## Content taken from ngtowncar.com
Company details, services, FAQ, testimonials, SeaTac rates by city, and pricing rules:
SUV +$20 (up to 5) / +$35 (up to 7), van +$90 (up to 11), +$20 late night (11pm to 5am),
20% gratuity not included, no meet & greet, Vancouver BC $550 / SUV $660 / Van $950.

## Notes
- **Vehicle illustrations** are original SVG artwork (`src/components/CarArt.tsx`); the fleet list in
  `src/lib/data.ts` uses generic vehicle classes because the site does not publish specific models.
  Replace them with real photos by swapping `CarArt` for an `<img>`.
- **Demo data:** sign-in, trips, favorites and chat are stored in `localStorage` (`src/lib/store.tsx`).
  Bookings are not sent anywhere. To go live, post the trip in `Booking.tsx → submit()` to your backend
  or to the MyLimoBiz booking API used by ngtowncar.com.
- Rates list is a selection of popular cities; the full zip-code table is at ngtowncar.com/rates.
- Theme tokens live in `src/index.css` (`--primary` is the yellow accent).
