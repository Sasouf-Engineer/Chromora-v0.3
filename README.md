# Maison Chromora — Haute Couture Digital Atelier & Virtual Fitting Workspace

Maison Chromora is an avant-garde digital workspace and luxury fashion application designed to merge high-end haute couture with cutting-edge interactive technology. The platform serves as an immersive canvas for creative directors, client stylists, brand ambassadors, and luxury fashion houses to design, curate, and experience tailored digital garments.

---

## 1. System Architecture & High-Level Flow

Maison Chromora is engineered as a performance-optimized, single-page application (SPA) backed by an Express utility microserver. It seamlessly blends resilient client-side interactivity with secure, credential-governed integrations to Google Sheets and Gmail services.

```
                      ┌──────────────────────────────────────────┐
                      │          Maison Chromora Client          │
                      │     (React / TypeScript / Tailwind)      │
                      └──────┬────────────────────────────┬──────┘
                             │                            │
                             ▼ (Local State / Persistence)▼ (Direct API Actions)
                      ┌──────────────┐             ┌──────────────────────┐
                      │ LocalStorage │             │  Express API Server  │
                      │  Wardrobe &  │             │     (server.ts)      │
                      │  Community   │             └──────────┬───────────┘
                      └──────────────┘                        │
                                                              ├──────────────────────┐
                                                              ▼                      ▼
                                                    ┌──────────────────┐   ┌──────────────────┐
                                                    │  Google Sheets   │   │    Gmail API     │
                                                    │   B2B/B2C Logs   │   │   Instant Alerts │
                                                    │ (googleSheets.ts)│   │ (gmailService.ts)│
                                                    └──────────────────┘   └──────────────────┘
```

### Core Frontend Stack
* **Framework**: React 18 running on Vite for rapid asset loading and minimal bundle size.
* **Typing**: Strict TypeScript definition layer ensures structural integrity of styled apparel catalogs, custom silhouettes, and user configurations.
* **Layout & Style**: Modern Tailwind CSS. Employs a strict spacing matrix, balanced typography hierarchy, and a luxury aesthetic to reflect the traditional atmosphere of physical fashion houses.
* **Motion Choreography**: Framer Motion handles route-level entrance screens, immersive canvas fades, and transition effects.
* **Persistent States**: Utilizes a combination of local state models and localized client database persistence, safeguarding the client's custom-designed outfits across browser reloads.

### Backend Integrations & Business Logic
* **Express Server (`server.ts`)**: Serves as the secure API gateway running on port 3000. It proxies requests that involve OAuth scopes to bypass browser-side CORS limits and secure sensitive operational tokens.
* **Google Sheets Sync (`googleSheets.ts`)**: When brand partners register or B2C consumers join the waiting list, entries are automatically logged in multi-tab spreadsheets. It auto-creates columns and handles batch insertions dynamically.
* **Gmail Automation (`gmailService.ts`)**: Direct integration with Google Gmail APIs allows instant dispatch of beautiful, formatted B2B applicant portfolios to the Maison's internal team.

---

## 2. Immersive Core Features

Maison Chromora is divided into distinct, cohesive modules tailored to the needs of modern haute couture clients and boutique partners:

### A. Interactive Atelier Workspace
The main styling cockpit. Users can mix, match, and prototype full haute couture assemblies:
* **Silhouettes & Cuts**: Curate structural foundations ranging from timeless classic gowns and modern bespoke suits to daring avant-garde drapes.
* **Fabric & Textile Selection**: Select rich, detailed textures including Velvet, Silk, Organza, and Brocade.
* **Color Theory & Palettes**: Adjust active color schemes with beautiful live swatches.
* **Apparel Customization**: Assemble layered garments, including tailored outerwear, draped mid-pieces, fine leather footwear, and luxury accessories.
* **Save & Export**: Finalize custom looks with designer notes and add them to a personal digital wardrobe.

### B. Collective Community Showcase
A social curation gallery where stylists can publish their designed ensembles:
* **Published Outfits**: Browse other creators' collections with fully visible fabric selections and styling color swatches.
* **Interactive Engagement**: Express appreciation via lightweight like counts and track active community trends.
* **Designer Notes**: View the conceptual vision behind each styling design.

### C. Brand Portal (B2B Partner Hub)
A high-end registry dedicated to global boutique owners, designers, and e-commerce merchants:
* **Flexible Tiers**: View clear tier configurations (Basic Boutique, Couture House, Atelier Enterprise) designed for different scale requirements.
* **In-Depth Inquiry Flow**: Submit comprehensive merchant applications covering website integrations, expected monthly try-on metrics, and current software stacks.
* **Instant Sheets Synchronization**: Submissions flow directly into the active Google Spreadsheet brand registry.

### D. VIP Client Waiting List (B2C)
An exclusive onboarding gateway for luxury patrons seeking private fittings:
* **Tailored Profiling**: Collects preferred currencies, styling vibes, and luxury shopping habits.
* **Priority Pass Codes**: Issues a unique, deterministic VIP Pass Code upon registration for priority tracking.

### E. Developer & Admin Control Deck
A secure operations panel built directly into the interface for creative administrators:
* **Live Workspace Telemetry**: View real-time logs and active system states.
* **Oauth Google Integrations**: Authorize and manage OAuth tokens for Gmail alerts and Google Sheets logging.
* **On-the-Fly Configuration**: Track connected spreadsheet IDs, update sheets directly, and audit submitted data.

---

## 3. Localization & Personalization Matrix

To welcome international fashion houses and global luxury clients, the workspace features dynamic, native localization systems:

### Dynamic Currencies
Prices and enterprise subscription models recalculate immediately across three primary currencies:
* **TND (Tunisian Dinar)**: Native dinar pricing for North African couture hubs.
* **USD (United States Dollar)**: Standardized global currency representation.
* **EUR (Euro)**: European atelier billing matching Paris and Milan fashion quarters.

### Native Multi-Language Systems
Maison Chromora supports full, fluid translation models across:
* **English (EN)**: Clean sans-display styling with balanced line gaps.
* **French (FR)**: High-fashion typographic tracking reflecting traditional French tailoring.
* **Arabic (AR)**: A native **Right-to-Left (RTL)** layout with cursive alignment, adjusted word gaps, and custom letter-spacing resets to maintain impeccable reading ergonomics.

---

## 4. UI/UX Rules & Visual Polish

Maison Chromora implements deliberate, highly controlled design patterns to ensure maximum elegance:
* **Anti-Slop Color Theory**: Free of generic, over-used neon gradients. Instead, the layout uses warm champagne golds, rich ivory whites, and luxurious deep twilight backgrounds.
* **Unified Border Radius**: All main containers employ a subtle `12px` to `16px` border-radius, while navigational chips and action pills use rounded caps.
* **Label Constraints**: Standard button tags and active statuses are protected by `whitespace-nowrap` constraints to prevent text from breaking awkwardly.
* **High Contrast Typography**: High visual hierarchy achieved by pairing modern Space Grotesk display headings with Inter UI body text.

---

## 5. Development & Startup Reference

### Running the Application Locally

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment Variables**:
   Copy `.env.example` to `.env` and fill in your details:
   ```env
   GEMINI_API_KEY="your-gemini-key"
   APP_URL="http://localhost:3000"
   ```

3. **Launch the Development Server**:
   ```bash
   npm run dev
   ```
   The application boots instantly at `http://localhost:3000` with the Express backend acting as a local file watch and API proxy.

4. **Production Compilation**:
   ```bash
   npm run build
   ```
   This generates compiled frontend static assets under `/dist` and bundles the Express server to a optimized `/dist/server.cjs` file using esbuild.

5. **Production Execution**:
   ```bash
   npm run start
   ```
