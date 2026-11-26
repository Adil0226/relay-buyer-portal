# RELAY — Buyer Portal (Module 1)

> **Sprint Work Allocation Ref:** `RMPL/RELAY/SPRINT/NOV/2026/01`  
> **Module Owner:** Adil (SD/03) — Buyer Portal  
> **Company:** Revithalize Mobility Private Limited (RELAY)

The buyer-facing React web application built for used two-wheeler buyers. A buyer standing next to a used bike opens this page, enters the last 5 characters of the chassis number, and within 10 seconds knows with cryptographic certainty whether the service history is real and untampered.

---

## 📸 Portal Screenshots & Live Previews

### 1. English Portal View (Default)
Clean, high-contrast, mobile-first design with 5-character chassis input, single action button, and 1-click test chassis quick-picks.

![RELAY Buyer Portal - English View](screenshots/english-portal.jpg)

---

### 2. Telugu Language Toggle View (తెలుగు)
Full static localization across all headings, helpers, buttons, status badges, and sample descriptions powered by static JSON dictionary (`src/data/translations.json`).

![RELAY Buyer Portal - Telugu Language Toggle](screenshots/telugu-portal.jpg)

---

## ⚡ Key Highlights & Core Deliverables

- **10-Second Inspection Flow**: Extremely simple interface — one 5-character input, one primary button, and instant, unambiguous results.
- **Chassis Verification**: Single text input (auto-uppercases, restricts to 5 alphanumeric characters). Integrates with `GET /api/v1/vehicles/search?chassis=XXXXX` and subsequent cryptographic verify endpoint.
- **Cryptographic Signature Banners**:
  - 🟢 **Signature Valid**: `Signature valid – Issued by RELAY` (Green banner, verified root ledger status).
  - 🔴 **Signature Invalid / Tampered**: `This record could not be verified — do not trust it.` (Red banner, alerts buyer to mileage rollback / altered payload).
  - ⚪ **No Match**: `No RELAY record found for this vehicle.` (Neutral warning to inspect manual papers).
- **Vehicle Summary Card**:
  - OEM Badge (Hero, Honda, TVS, etc.)
  - Model Name & Variant
  - Manufacturing Year
  - Masked Registration Number (e.g., `TS 09 ** 4821`)
  - Odometer Status Indicator
  - Care Score Label (e.g., `88/100 (Grade A • Well Maintained)`)
- **Service History Timeline with Explicit Gaps**:
  - Vertical list of service milestones.
  - Date, verified odometer reading, service description, and **Confirmed by Authorized Center** vs **Unconfirmed / Self-Reported** badges.
  - **Explicit gap cards** (e.g., `Gap: 18 months without recorded service`) — gaps are never hidden.
- **Odometer Engine Automated Observations**:
  - Plain-language forensic observations at the bottom of the timeline:
    - *"No reading went backwards across 5 logged intervals."*
    - *"One gap exceeds 15 months: 18-month unrecorded interval between Oct 2021 and Apr 2023."*
    - *"Average calculated usage is 9,800 km/year, matching authentic urban commuter patterns."*
- **Fair Market Price Display**:
  - Large price range from **Sai Charan's Price Engine** (e.g., `Fair Price: Rs. 52,500 – Rs. 60,500`).
  - Plain-language note explaining exactly what factors determine the valuation (verified mileage, care score, single-owner status, and regional Hyderabad benchmarks).
- **Telugu Language Toggle**:
  - Instant one-click switch between **English** and **తెలుగు** using static JSON translations (`src/data/translations.json`) without heavy external i18n dependencies.
- **Mobile-Responsive at 375px**:
  - Optimized for smartphone screens (iPhone SE / 375px through modern Android and iOS devices).

---

## 🌐 Language Toggle Feature (English ⇄ తెలుగు)

The portal provides an accessible top-bar toggle allowing users to switch languages seamlessly on the fly:
- **English**: Built for nationwide users with clean automotive terminology.
- **Telugu (తెలుగు)**: Native translation tailored for regional Telangana & Andhra Pradesh buyers checking bikes in local markets and dealerships.
- **Implementation**: Zero overhead, no heavy i18n framework. Uses `src/data/translations.json` with synchronous state toggling for instant responsiveness.

---

## 🧪 Quick Test Chassis Numbers

Three test chassis codes are pre-configured with quick-pick buttons for immediate live verification:

| Chassis Code | Status | Outcome |
|---|---|---|
| **`AB123`** | **VALID** | Green banner (`Signature valid – Issued by RELAY`), complete service history with 18-month gap card, 88 Care Score, Sai Charan Fair Price (Rs. 52,500 – Rs. 60,500). |
| **`CD456`** | **TAMPERED** | Red banner (`This record could not be verified — do not trust it.`), rollback anomaly detection (38,100 km down to 14,000 km), depreciated price range. |
| **`EF789`** | **NO MATCH** | Neutral banner (`No RELAY record found for this vehicle.`). |

*(Any other 5-character alphanumeric string will dynamically query or simulate a verified vehicle record)*

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js** v18+ (tested on Node v25)
- **npm** v9+

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Locally (Development)
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your mobile browser or DevTools set to **Responsive / 375px**.

### 4. Build for Production
```bash
npm run build
```
The optimized static bundle is output to `dist/`.

---

## 🌐 Deploy to Vercel / Netlify / GitHub Pages

### Deploying to Vercel (One Click)
```bash
npx vercel
```
Or connect this GitHub repository directly to Vercel with framework preset `Vite`.

### Deploying to Netlify
```bash
npx netlify deploy --prod --dir=dist
```

---

## 📁 Project Architecture

```
nov/
├── dist/                      # Production build assets
├── screenshots/               # Portal screenshots for documentation
│   ├── english-portal.jpg     # Default English view
│   └── telugu-portal.jpg      # Telugu toggle view
├── public/                    # Static assets
├── src/
│   ├── components/
│   │   ├── ChassisInput.jsx        # 5-char uppercase input + quick-picks + verify button
│   │   ├── FairPriceDisplay.jsx    # Sai Charan Price Engine card (large text + rationale)
│   │   ├── Footer.jsx              # Sprint metadata & disclaimer
│   │   ├── Header.jsx              # Brand header + Telugu toggle
│   │   ├── OdometerObservations.jsx# Automated plain-language engine insights
│   │   ├── ServiceTimeline.jsx     # Timeline with explicit gap cards & badges
│   │   ├── SignatureBanner.jsx     # Green / Red / Neutral verification banners
│   │   └── VehicleSummary.jsx      # OEM badge, model, year, masked reg, care score
│   ├── data/
│   │   ├── mockVehicles.js         # RELAY ledger mock database
│   │   └── translations.json       # English & Telugu dictionaries
│   ├── services/
│   │   └── api.js                  # Search, verify & Sai Charan pricing client
│   ├── App.jsx                     # Root application coordinator
│   ├── index.css                   # Tailwind v4 configuration
│   └── main.jsx                    # React 19 bootstrap
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🛡️ License & Sprint Allocation
Revithalize Mobility Private Limited (RELAY) — Internal Sprint Allocation Ref: `RMPL/RELAY/SPRINT/NOV/2026/01`.
