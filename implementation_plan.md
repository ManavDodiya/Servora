# Servora — Working Web Prototype

Build a **mobile-first web prototype** from the 9 high-fidelity screens so stakeholders can tap through the full user journey in a browser.

## App Identity

The designs use multiple names ("Digital Concierge", "Bharat Pro"). I'll unify under **"Servora"** as shown in the project folder.

## Screens & User Flow

```mermaid
graph TD
    A[Login] -->|"Login btn"| C[Home]
    A -->|"Sign Up link"| B[Sign Up]
    B -->|"Sign Up btn"| C
    C -->|"Category tap"| D[Service Listing]
    C -->|"Bottom nav: Bookings"| F[My Bookings]
    C -->|"Bottom nav: Profile"| G[Profile]
    D -->|"View Details"| E[Worker Profile]
    E -->|"Book Now"| H[Booking / Review & Book]
    H -->|"Confirm Booking"| I[Confirmation]
    I -->|"Go to Bookings"| F
    F -->|"Bottom nav: Home"| C
    G -->|"Bottom nav: Home"| C
    G -->|"Logout"| A
```

**9 Screens total:**
1. **Login** — Email/Phone + password, social login, link to Sign Up
2. **Sign Up** — Full name, email/phone, password, confirm, T&C checkbox
3. **Home** — Location header, search bar, promo banner, category grid, popular services carousel, bottom nav
4. **Service Listing** — Back button, filter chips, worker cards with rating/price/distance
5. **Worker Profile** — Photo, stats (experience, jobs done, response time), services & pricing, reviews, "Book Now" CTA
6. **Booking (Review & Book)** — Service summary, date picker, time slots, address, price breakdown, "Confirm Booking"
7. **Confirmation** — Success animation, worker info, date/time/address summary, total paid, "Go to Bookings"
8. **My Bookings** — Upcoming / Completed tabs, booking cards with actions
9. **Profile** — Avatar, stats, account settings, language, help, logout

## Tech Stack

| Layer | Choice | Why |
|-------|--------|-----|
| Bundler | **Vite** (vanilla JS template) | Fast dev server, zero-config, HMR |
| Styling | **Vanilla CSS** with CSS custom properties | Full control, matches design system |
| Routing | **Hash-based SPA router** (custom, ~50 lines) | No backend, no page reloads |
| State | **In-memory JS objects** | Prototype only, no persistence needed |
| Icons | **Lucide Icons** (CDN) | Lightweight, clean line icons |
| Fonts | **Google Fonts — Inter** | Matches the modern sans-serif in the designs |

> [!IMPORTANT]
> **No backend / no Flutter**. The previous conversations built a Flutter app. This time we're building a **pure web prototype** (HTML + CSS + JS) that runs in any browser. All data is hardcoded mock data.

## Design System (CSS Custom Properties)

Extracted from the designs:

```css
:root {
  --primary: #1a237e;        /* Deep navy — buttons, headers */
  --primary-light: #3949ab;  /* Lighter navy — hover states */
  --accent: #10b981;         /* Green — verified badges, success */
  --bg: #f5f6fa;             /* Light grey background */
  --card: #ffffff;           /* Card surfaces */
  --text-primary: #1a1a2e;   /* Near-black headings */
  --text-secondary: #6b7280; /* Grey body text */
  --border: #e5e7eb;         /* Subtle borders */
  --star: #f59e0b;           /* Rating stars */
  --danger: #ef4444;         /* Cancel buttons, errors */
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-full: 9999px;
  --shadow: 0 2px 8px rgba(0,0,0,0.08);
  --font: 'Inter', sans-serif;
}
```

## Proposed File Structure

```
Servora Prototype/
├── High Fidelity/          # (existing designs)
├── index.html              # SPA shell
├── style.css               # Global design system + all screen styles  
├── app.js                  # Router + screen renderers + mock data
├── assets/
│   ├── workers/            # Generated worker avatar images
│   └── icons/              # Any custom SVG icons
└── package.json            # Vite dev dependency
```

> [!NOTE]
> Keeping it intentionally **simple** — all JS in one file, all CSS in one file. This is a prototype, not a production app. Easy to share, easy to demo.

## Proposed Changes

### [NEW] [package.json](file:///d:/Programming/Antigravity/Servora Prototype/package.json)
- Vite as dev dependency, dev script

### [NEW] [index.html](file:///d:/Programming/Antigravity/Servora Prototype/index.html)
- Mobile viewport meta tag
- Google Fonts (Inter) link
- Lucide Icons CDN
- `<div id="app">` root container
- Script tag for `app.js`

### [NEW] [style.css](file:///d:/Programming/Antigravity/Servora Prototype/style.css)
- CSS reset + design tokens
- Mobile-first layout (max-width: 430px, centered)
- Screen-specific styles for all 9 screens
- Bottom navigation styles
- Animations (page transitions, success checkmark)
- Form input styles, card styles, chip styles

### [NEW] [app.js](file:///d:/Programming/Antigravity/Servora Prototype/app.js)
- **Router**: Hash-based (`#login`, `#signup`, `#home`, `#services/:category`, `#worker/:id`, `#booking/:id`, `#confirmation`, `#bookings`, `#profile`)
- **Mock Data**: Workers array, services, bookings, user profile — all hardcoded
- **Screen Renderers**: One function per screen that returns HTML string
- **Event Delegation**: Single event listener on `#app` for all clicks
- **State**: Simple object tracking current user, selected service, booking details

### [NEW] [assets/](file:///d:/Programming/Antigravity/Servora Prototype/assets/)
- Generated worker avatar images (using image generation tool)
- App logo/icon

## Key Interactions to Implement

| Interaction | Behavior |
|---|---|
| Login → Home | Store user state, navigate |
| Sign Up → Home | Same as login (prototype) |
| Category tap | Navigate to filtered service listing |
| Filter chips | Toggle active state, reorder cards (visual only) |
| View Details | Navigate to worker profile |
| Book Now | Navigate to booking screen with worker data |
| Date/Time selection | Highlight selected option |
| Confirm Booking | Navigate to confirmation with animation |
| Go to Bookings | Navigate to My Bookings |
| Tab switching (Upcoming/Completed) | Toggle booking list |
| Bottom nav | Navigate between Home, Bookings, Profile |
| Logout | Clear state, return to Login |

## User Review Required

> [!IMPORTANT]
> **Platform choice**: I'm proposing a **web prototype** (HTML/CSS/JS in browser) rather than continuing with Flutter from previous conversations. This means:
> - ✅ Runs instantly in any browser — easy to demo & share
> - ✅ No SDK/build setup required
> - ✅ Faster to iterate on
> - ❌ Not a native mobile app
> 
> **Is this the right approach?** Or would you prefer to continue with the Flutter implementation?

> [!NOTE]
> **Branding**: I'll use **"Servora"** as the app name consistently. The designs show "Digital Concierge" on login and "Bharat Pro" on signup — I'll unify these. Let me know if you prefer a specific name.

## Verification Plan

### Automated
- Run `npm run dev` and verify Vite dev server starts
- Browser walkthrough of all 9 screens verifying navigation

### Manual (Browser Recording)
- Record a full user journey: Login → Home → Category → Service Listing → Worker Profile → Book → Confirm → My Bookings → Profile → Logout
- Compare each screen visually against the high-fidelity mockups
