# AGENT.md — BikeBook Project Guide

This document provides context, architecture conventions, and safety rules for AI agents and developers working in the **BikeBook** repository.

---

## 1. Project Overview

**BikeBook** is a client-side React single-page application (SPA) for discovering, comparing, wishlisting, and checking estimated on-road prices for motorcycles, scooters, and electric two-wheelers in India. There is currently no backend API; all catalog, pricing, and review data lives in static JavaScript modules under `src/database/`.

### Tech Stack (`package.json`)
- **Framework:** React `18.3.1` (Create React App / `react-scripts` `5.0.1`)
- **Routing:** `react-router-dom` `^6.26.1`
- **Styling & UI:** `bootstrap` `^5.3.3`, `react-bootstrap` `^2.10.4`, `react-icons` `^5.3.0`, per-component CSS files
- **UI Widgets:** `react-slick` `^0.30.2` + `slick-carousel` `^1.8.1`, `react-simple-star-rating` `^5.1.7`, `react-toastify` `^10.0.6`, `react-slider` `^2.0.6`

### Available Scripts
Run from the project root (`bikebook/`):
- `npm start` — Starts the CRA development server on `http://localhost:3000`
- `npm run build` — Creates a production build in `build/`
- `npm test` — Runs the Jest/React Testing Library test runner in watch mode

---

## 2. Repository Structure

```text
bikebook/
├── public/
│   ├── index.html         # Base SEO meta, Open Graph & Twitter tags
│   ├── manifest.json      # BikeBook PWA manifest
│   ├── robots.txt         # Search crawler rules + sitemap link
│   ├── sitemap.xml        # Static XML sitemap (132 route URLs)
│   └── asset/images/
│       ├── Bike/          # Individual two-wheeler PNG images + empty.png
│       ├── bikes/         # Banner and promotional vehicle images
│       └── logo/          # Brand logos + BikeBookLogo.png
└── src/
    ├── index.js           # ReactDOM root mount (<App /> inside StrictMode)
    ├── App.js             # WishlistContext + WishlistReducer + ToastContainer
    ├── App.test.js        # Default CRA test placeholder
    ├── database/
    │   ├── bikes_data.js  # Static catalog (55 models across 15 brands)
    │   └── city_charges.js# Static RTO tax/fee rules for 8 states / 14 cities
    ├── models/
    │   └── bikes.js       # Pure query, filter, currency, RTO, and EMI helper functions
    ├── router/
    │   ├── AppRouter.jsx      # BrowserRouter + route table
    │   ├── AppHeadNavbar.jsx  # Top navbar + MainNavbar + Outlet + Footer shell
    │   └── AppHeadNavbar.css
    └── components/
        ├── HomePage/HomePage.jsx
        ├── BannerBikeFinder/  # Hero brand/model selector + On-road search banner
        ├── Carousel/          # Global Popular Bikes & EVs slick carousel
        ├── PopularBrands.jsx  # 8-brand logo grid + extra global/EV brand links
        ├── TopSelingBikes.jsx # Data-driven Our Choices grid with category filters (also /ourchoices)
        ├── UserReview/        # Homepage static user reviews
        ├── BikeDetails/       # /bike/:model page (specs, features, reviews)
        ├── BikeComparison/    # /compare & /compare/:model1/:model2 any-to-any tool
        ├── BrandBikes/        # /brand & /brand/:brand catalog + shared BikeCard
        ├── GetOnRoad/         # /OnRoadPrice/:model city & variant breakdown
        ├── EmiCalculator/     # /emi-calculator & /emi-calculator/:model EMI tool
        ├── WishList/          # /wishlist list + EmptyWishList state
        ├── user/              # /login-register toggle between LoginForm & SignUpForm
        ├── footer/Footer.jsx  # Site footer with social links & /privacy link
        ├── MainNavbar.jsx     # Category & preset comparison dropdown bar
        ├── PrivacyPolicy.jsx  # Static privacy policy page
        ├── VisitorAgreement.jsx # Static visitor agreement page (/visitor-agreement)
        ├── SeoMeta.jsx        # Dynamic per-route title, meta, canonical & JSON-LD
        └── Header.jsx         # Unused legacy header component
```

---

## 3. Data & State Conventions

### Static Catalog (`src/database/bikes_data.js`)
Contains **55** entries across **15 brands**: `Bajaj`, `BMW`, `Harley-Davidson`, `Hero`, `Honda`, `KTM`, `LiveWire`, `OLA`, `Revolt`, `Royal Enfield`, `Suzuki`, `TVS`, `Ultraviolette`, `Vespa`, `Yamaha`.

Each bike object follows this shape:
- Top-level fields: `model`, `price` (formatted string like `"₹1,49,900"`), `brand`, `type`, `year`, `imageURL`, `description`
- `specifications`: `Engine`, `Max_Torque`, `Kerb_Weight`, `Fuel_Tank_Capacity`, `Body_Type`, `ABS`, `Tripmeter`, `Clutch`, `Overall_Length`, `Max_Power`, `Mileage`, `Brake_Type`, `Transmission`, `no_of_Cylinders`, `LED_light`, `Speedometer`, `Fuel_Type`, `Seat_Height`
- `features`: `Touch_Screen_Display`, `Odometer`, `Fuel_Gauge`, `Stant_Alarm`, `Battery`, `Anti_Theft_Alarm`, `Automatic_headlight_on`, `GPS_Navigation`, `Pillion_Seat`, `Instrument_Console`, `Hazard_Warning_Indicator`, `Low_Battery_Indicator`, `Call_SMS_Alerts`, `Low_Fuel_Indicator`, `Mobile_Phone_Connectivity`, `Passenger_Footrest`, `USB_Charging_Port`, `Low_Oil_Indicator`
- `customer_review.reviews`: array of `{ name, rating, comment }`

When adding a new bike:
1. Place its image in `public/asset/images/Bike/` and reference it via `"/asset/images/Bike/<filename>"`.
2. Ensure `model` is unique because routes (`/bike/:model`, `/OnRoadPrice/:model`, `/compare/:model1/:model2`) look up bikes by exact `item.model === targetModel` via `locateBike`.
3. Keep `price` in `"₹X,XX,XXX"` format so `convertCurrencyToInt` in `src/models/bikes.js` parses it accurately.

### City & State Charges (`src/database/city_charges.js`)
Contains **14 cities across 8 states** (`Maharashtra`, `Delhi`, `Karnataka`, `Tamil Nadu`, `Gujarat`, `Telangana`, `Uttar Pradesh`, `West Bengal`) with percentage-based RTO road tax slabs (`roadTaxByCC` / `roadTaxByPrice`), EV tax & MoRTH registration exemptions (`evRoadTaxRate`, `evRegExempt`), `registrationFee`, `smartCardFee`, and `hsrpCharges`.

### Model Helpers (`src/models/bikes.js`)
Reuse the existing pure helpers instead of duplicating array queries in components:
- `locateBike(collection, targetModel)` / `wishlistBike(collection, targetModel)`
- `locateCity(collection, targetCity)` / `stateList(cityObject)` / `citiesByState(state, cityObject)`
- `cityName(cityObject)` / `brandList(bikeObject)`
- `bikeByBrand(brand, bikeObject)`
- `convertCurrencyToInt(currencyString)` / `formatINR(amount)`
- `isElectricBike(bike)` / `parseEngineCC(bike)` / `getRoadTaxRate(bike, cityData)` / `calculateInsurance5Yr(bike, includeOwnDamage)`
- `calculateOnRoadBreakdown(bike, cityData, options)` / `calculateOnRoadEstimate(bike, cityData)` / `calculateEmi(principal, annualRatePercent, tenureMonths)`

### Global Wishlist State (`src/App.js`)
- Exposed via `WishlistContext` (`{ wishlist, addToWishlist, removeFromWishlist, clearWishlist }`).
- Backed by `useReducer(WishlistReducer, [], loadInitialWishlist)` supporting `ADDTOWISHLIST` (deduplicated by `model`), `REMOVETOWISHLIST` (matched by `model`), and `CLEARWISHLIST`.
- Persisted to `localStorage` under `"bikebook_wishlist"`.

---

## 4. Known Code Quirks & Caveats

Documented from the current codebase so agents do not misread them or break assumptions unexpectedly:
- **Unused file (`src/components/Header.jsx`):** Legacy header component not mounted by `AppRouter` or `AppHeadNavbar`.
- **Auth forms (`src/components/user/LoginForm.jsx`, `SignUpForm.jsx`):** UI-only flows using `react-toastify` alerts with no backend or persistent user session.
- **Sitemap domain (`public/sitemap.xml`):** Uses `https://bikebook.example.com` as placeholder base URL until a production domain is configured.
- **CSS / filename typos:** `src/components/TopSelingBikes.jsx` (single `l`), `Stant_Alarm` key in `bikes_data.js` / `BikeComDetails.jsx`.
- **Tests & `package.json`:** `src/App.test.js` still contains the default CRA `"learn react"` test, and `package.json` lists `"bikebook": "file:../bikebook"` under `dependencies`.

---

## 5. Agent Workflow & Git Rules

1. **Ask before modifying:** Always explain planned edits and get explicit user approval before modifying source files, dependencies, or configuration.
2. **Never push without permission:** Never run `git push` (or commit/tag/force operations) unless the user explicitly instructs you to.
3. **Verify changes locally:** After any approved code edit, run `npm run build` (and relevant tests) before reporting completion.
