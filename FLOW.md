# FLOW.md — BikeBook Application & Data Flow

This document describes the runtime component hierarchy, routing map, and key user/data flows in **BikeBook**.

---

## 1. Provider & Layout Hierarchy

```mermaid
flowchart TD
    Root["src/index.js (ReactDOM.createRoot)"] --> App["src/App.js (WishlistContext.Provider + ToastContainer)"]
    App --> Router["src/router/AppRouter.jsx (BrowserRouter + Routes)"]
    Router --> Shell["src/router/AppHeadNavbar.jsx"]
    Shell --> TopNav["Top Navbar (Brand, Search Form, Wishlist, Login/Register)"]
    Shell --> SubNav["src/components/MainNavbar.jsx (Bikes, Scooters, Electric, Compare, Brands, Our Choices, EMI Calculator)"]
    Shell --> Outlet["&lt;main&gt; &lt;Outlet /&gt; (Active Page + SeoMeta)"]
    Shell --> Footer["src/components/footer/Footer.jsx (Social Links, /visitor-agreement, /privacy)"]
```

---

## 2. Route Map (`src/router/AppRouter.jsx`)

All routes render inside the `AppHeadNavbar` layout shell:

| Route Path | Page Component | Primary Data Source(s) | Purpose |
| :--- | :--- | :--- | :--- |
| `/` | `HomePage` | `bikes_data.js`, `models/bikes.js` | Hero finder, popular carousel, brand logos, on-road search banner, top selling bikes, user reviews |
| `/bike/:model` | `BikeDetails` | `bikes_data.js`, `WishlistContext` | Bike overview, wishlist toggle, ex-showroom price, specs, features, customer reviews |
| `/OnRoadPrice/:model` | `GetOnRoadPrice` | `bikes_data.js`, `city_charges.js`, `models/bikes.js` | State & city selector, dynamic RTO tax, IRDAI 5-Yr insurance, EV exemptions/charger, variant prices |
| `/emi-calculator` & `/emi-calculator/:model` | `EmiCalculator` | `bikes_data.js`, `city_charges.js`, `models/bikes.js` | Interactive bike EMI calculator with Ex-Showroom/On-Road (State/City) toggle, down payment, rate, and tenure |
| `/brand` & `/brand/:brand` | `BrandBikes` | `bikes_data.js`, `models/bikes.js` | Interactive brand & category filter directory displaying shared `BikeCard` tiles |
| `/compare` & `/compare/:model1/:model2` | `BikeComparison` | `bikes_data.js`, `models/bikes.js` | Any-to-any vehicle selector, swap button, and full specification/feature comparison table |
| `/wishlist` | `WishList` | `WishlistContext` | Displays saved bikes or `EmptyWishList` state |
| `/login-register` | `LoginRegister` | Local component state + `react-toastify` | Toggles between `LoginForm` and `SignUpForm` |
| `/ourchoices` | `TopSellingBikes` | `bikes_data.js`, `models/bikes.js` | Data-driven curated grid with All/Bikes/Scooters/Electric filters and Details/On-Road/EMI links |
| `/privacy` | `PrivacyPolicy` | Static content | BikeBook privacy policy page |
| `/visitor-agreement` | `VisitorAgreement` | Static content | BikeBook visitor agreement & terms page |

---

## 3. Core User & Data Flows

### A. Home Page & Bike Discovery Flow

```mermaid
flowchart LR
    Home["HomePage (/)"] --> Finder["BannerBikeFinder: Select Brand -&gt; Select Model"]
    Home --> Brands["PopularBrands: Click Brand Logo"]
    Home --> Top["TopSellingBikes: Click Bike Card"]
    Home --> Nav["MainNavbar Dropdowns"]

    Finder -->|"navigate(/bike/:model)"| Details["BikeDetails (/bike/:model)"]
    Top -->|"&lt;Link to=/bike/:model&gt;"| Details
    Nav -->|"&lt;Link to=/bike/:model&gt;"| Details
    Brands -->|"&lt;Link to=/brand/:brand&gt;"| BrandList["BrandBikes (/brand/:brand)"]
    BrandList -->|"BikeCard -&gt; /bike/:model"| Details
    Nav -->|"&lt;Link to=/compare/:m1/:m2&gt;"| Compare["BikeComparison (/compare/:model1/:model2)"]
```

1. **Brand → Model Finder (`BannerBikeFinder.jsx`):**
   - Calls `brandList(bikes)` to populate the brand `<select>`.
   - Changing brand calls `bikeByBrand(bike.brand, bikes)` to populate the model `<select>`.
   - Clicking **Search** navigates to `/bike/${bike.model}`.
- **Brand Directory (`PopularBrands.jsx` → `BrandBikes.jsx`):**
  - Clicking **View All 15 Brands** or any brand logo/pill navigates to `/brand` or `/brand/:brand`.
  - `BrandBikes` supports switching across all 15 brands and filtering by `All / Bikes / Scooters / Electric`, rendering shared `BikeCard` tiles linking to `/bike/:model`, `/OnRoadPrice/:model`, and `/emi-calculator/:model`.
- **Globally Popular Carousel (`CarouselBike.jsx`):**
  - Resolves a curated global lineup (`GLOBAL_POPULAR_LIST` covering top global bikes, scooters, electric bikes, and electric scooters) via `locateBike(bikes, entry.model)` and renders clickable cards linking directly to `/bike/:model`.
3. **Bike Details (`BikeDetails.jsx`):**
   - Reads `:model` via `useParams()` and resolves the object with `locateBike(bikes, model)`.
   - Passes `bike` to `BikeName`, `bike.specifications` to `BikeSpecs`, `bike.features` to `BikeFeatures`, and `bike.customer_review.reviews` to `BikeReviews`.

---

### B. On-Road Price & Variant Calculation Flow

```mermaid
sequenceDiagram
    participant User
    participant Entry as OnroadBanner / BikeName
    participant Page as ShowOnRoadPrice (/OnRoadPrice/:model)
    participant Data as models/bikes.js + city_charges.js
    participant Variants as VariantPrice

    User->>Entry: Enter/select bike model or click "Get on Road Price"
    Entry->>Page: navigate("/OnRoadPrice/" + model)
    Page->>Data: locateBike(bikes, model) & cityName(cityCharges)
    Note over Page: Defaults selected city to cityCharges[0] (Mumbai)
    User->>Page: Select city from dropdown
    Page->>Data: locateCity(cityCharges, selectedCity)
    Page->>Data: convertCurrencyToInt(price & charges)
    Page->>Variants: Pass base onRoadPrice & bike
    Variants-->>User: Render Top (+10,000), Middle (+5,000), Bottom (+0)
```

1. Users enter from either `OnroadBanner` (datalist input on `/`) or the **Get on Road Price** button in `BikeName` (`/bike/:model`).
2. `ShowOnRoadPrice.jsx` reads `model` from `GetOnRoadPrice.jsx`, looks up the bike with `locateBike`, and initializes State/City to `cityCharges[0]` (`Maharashtra` / `Mumbai`).
3. Selecting State/City or toggling Comprehensive Insurance / EV Fast Charger runs `calculateOnRoadBreakdown(bike, cityData, options)` in `models/bikes.js` (applying state percentage RTO slabs, EV exemptions, IRDAI 5-year TP rates, registration, smart card, and HSRP charges).
4. `VariantPrice.jsx` renders three derived tiers (`Top`: `onRoadPrice + 10000`, `Middle`: `onRoadPrice + 5000`, `Bottom`: `onRoadPrice + 0`) alongside brake and power specs.

---

### C. Wishlist State Flow (`WishlistContext`)

```mermaid
flowchart LR
    BikeName["BikeName (/bike/:model)"] -->|"Heart icon click"| Reducer["WishlistReducer (src/App.js)"]
    WishPage["WishList (/wishlist)"] -->|"Trash icon click"| Reducer
    Reducer -->|"ADDTOWISHLIST / REMOVETOWISHLIST"| State["wishlist[] in App.js"]
    State -->|"Context value"| BikeName
    State -->|"Context value"| WishPage
    BikeName -->|"toast.success(...)"| Toast["ToastContainer"]
    WishPage -->|"toast.success(...)"| Toast
    WishPage -->|"wishlist.length === 0"| Empty["EmptyWishList"]
```

1. `App.js` initializes `wishlist` from `localStorage` (`"bikebook_wishlist"`) via `useReducer` and provides `{ wishlist, addToWishlist, removeFromWishlist, clearWishlist }` via `WishlistContext`.
2. In `BikeName.jsx`, clicking the heart button dispatches `addToWishlist(bike)` or `removeFromWishlist(bike)` (deduplicated/matched by `model`) and shows a dark-themed toast notification. `AppHeadNavbar` displays a live badge count when `wishlist.length > 0`.
3. Visiting `/wishlist` renders `EmptyWishList` (with navigation links to `/`, `/ourchoices`, and `/compare`) when empty, or a card grid of saved bikes with **Compare First 2**, **Clear All**, **Details**, **On-Road**, **EMI**, and **Remove** actions.

---

### D. Bike Comparison & Auth UI Flows

- **Comparison (`/compare` & `/compare/:model1/:model2`):** `BikeComparison.jsx` lets users pick any Brand + Model for both vehicles (or jump in from `MainNavbar.jsx` presets / `BikeName.jsx` **Compare** button), swap them with one click, and renders `BikeComDetails` with quick action links plus all specification and feature rows side by side.
- **Login / Register (`/login-register`):** `LoginRegister.jsx` renders a split showcase + form card with tab toggles between `LoginForm` and `SignUpForm`. Submitting either form validates inputs, displays a `react-toastify` success notification (`autoClose: 2000`), and navigates to `/` (login) or switches back to `LoginForm` (sign-up).

---

### E. EMI Calculator Flow (`/emi-calculator` & `/emi-calculator/:model`)

```mermaid
flowchart LR
    Nav["MainNavbar (EMI Calculator)"] --> Emi["EmiCalculator"]
    Details["BikeName (/bike/:model)"] -->|"Calculate EMI"| Emi
    OnRoad["ShowOnRoadPrice (/OnRoadPrice/:model)"] -->|"Calculate EMI"| Emi
    Emi -->|"Select Brand & Model"| Helpers["models/bikes.js"]
    Emi -->|"Toggle Ex-Showroom / On-Road + City"| Helpers
    Helpers -->|"calculateEmi(principal, rate, tenure)"| Summary["Live EMI Summary + Principal/Interest Bar"]
```

1. Entering via `/emi-calculator/:model` pre-selects that bike's brand and model; `/emi-calculator` defaults to the first bike in `bikes_data.js`.
2. Users can switch between **Ex-Showroom** and **On-Road (Est.)** pricing (selecting any city from `city_charges.js` via `calculateOnRoadEstimate`).
3. Adjusting **Down Payment**, **Interest Rate (% p.a.)**, or **Loan Tenure (Months)** recalculates `calculateEmi` live and updates the `#4a4946` summary card and principal-vs-interest breakdown bar.
