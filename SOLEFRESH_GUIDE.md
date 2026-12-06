# SOLEFRESH — Premium WhatsApp Commerce Website

**Tagline:** `FRESHNESS. REDEFINED.`  
**Product:** SOLEFRESH Shoe Deodorizing Spray (`120 mL`)  
**Market:** Pakistan (Cash on Delivery via WhatsApp)  
**Creative Direction:** Futuristic Liquid Glass × Luxury Product Editorial

---

## 1. Design System

### Color Palette
| Token | Hex | Usage |
| :--- | :--- | :--- |
| **Midnight Navy** | `#0D1622` | Primary canvas & background |
| **Secondary Navy** | `#111E2D` | Subtle section alternation & pills |
| **Elevated Surface** | `#172638` | Interactive glass surfaces & hover states |
| **Deep Surface** | `#09111B` | Announcement bar, footer, image backdrops |
| **Electric Volt** | `#A5E619` | Primary CTAs, brand highlights, active states |
| **Hover Lime** | `#B9F542` | CTA hover states & validation highlights |
| **Pure White** | `#FFFFFF` | Primary headings & high-contrast text |
| **Secondary Text** | `#AAB4C1` | Body copy & descriptions |
| **Muted Text** | `#718096` | Micro-labels & metadata |
| **Borders** | `#28394B` | Hairline dividers & input borders |

### Typography
- **Display / Headings:** `Space Grotesk` (`--font-space-grotesk`)
- **Body / UI:** `Inter` (`--font-inter`)

### Liquid Glass System (`src/app/globals.css`)
- `.glass-nav`: Translucent sticky navigation bar with `backdrop-filter: blur(22px) saturate(160%)` and inner top highlight.
- `.glass-card` / `.glass-card-interactive`: Dark navy glass panels with hairline borders (`rgba(255,255,255,0.08)`), subtle inner edge highlights, and ambient shadows.
- `.glass-input`: Translucent dark form inputs with Electric Volt focus ring.
- Respects `prefers-reduced-motion` globally via CSS and Framer Motion `<MotionConfig reducedMotion="user">`.

---

## 2. Route Inventory

| Route | Purpose | Key Features |
| :--- | :--- | :--- |
| `/` | Cinematic Homepage | 11-section editorial showcase: Announcement Bar, Floating Glass Nav, Hero (`FRESHNESS. REDEFINED.`), Brand Intro (`A NEW PERSPECTIVE ON FOOTWEAR CARE.`), Product Showcase (`MEET SOLEFRESH.`), Why SOLEFRESH (`NOT JUST ANOTHER FRAGRANCE.`), Product Science (`SCIENCE MEETS SHOE CARE.`), How To Use (`THREE SIMPLE STEPS.`), Experience Slider (`EXPERIENCE SOLEFRESH.`), Final CTA (`ELEVATE YOUR EVERYDAY.`), Footer |
| `/products` | Product Catalogue & Details | Interactive 3-image gallery (`p1.jpeg`, `p3.jpeg`, `p2.jpeg`), 120 mL specs table, quantity selector, Add to Cart, JSON-LD Product structured data |
| `/about` | Brand Story | SOLEFRESH & SOLE brand philosophy, Pakistan footwear care mission |
| `/contact` | Concierge Contact | Pakistan service hours, direct WhatsApp inquiry message builder |
| `/cart` | Shopping Cart | `localStorage` persistence, quantity `+`/`-`, remove item, clear cart, empty state, subtotal & delivery notes |
| `/checkout` | WhatsApp Checkout | Customer form (Full name, Phone, City, Complete address, Optional notes), validation, Cash on Delivery summary, `CONFIRM ORDER ON WHATSAPP` (`https://wa.me/...`) |

Additional Next.js App Router metadata routes:
- `/sitemap.xml` (`src/app/sitemap.ts`)
- `/robots.txt` (`src/app/robots.ts`)

---

## 3. Centralized Configuration (`src/config/solefresh.ts`)

All business settings live in `SOLEFRESH_CONFIG` inside `src/config/solefresh.ts`:

1. **WhatsApp Business Number** (`whatsapp.businessNumber`):
   - Format: International digits **without** `+` (`"923483254097"`).
   - Display format: `"+92 348 3254097"`.
2. **Product Price** (`products[0].price`):
   - Currently `null` (`"Price Upon Release"`).
   - When a numeric PKR price is entered (e.g., `1499`), all product cards, cart subtotals, checkout totals, and WhatsApp order messages automatically calculate and format `PKR` amounts.
3. **Delivery Charges** (`shipping.deliveryCharge`):
   - Currently `null` (`"Confirmed on WhatsApp based on your city & order"`).
   - Set to `0` for Free Delivery or a numeric PKR amount when finalized.
4. **Verified Testimonials** (`testimonials`):
   - Currently `[]`. Add verified customer reviews to populate the `EXPERIENCE SOLEFRESH.` slider with real quotes.
5. **Product Assets** (`public/images/`):
   - `/images/logo.jpeg`
   - `/images/p1.jpeg`
   - `/images/p2.jpeg`
   - `/images/p3.jpeg`

---

## 4. WhatsApp Shopping Flow

```
Browse Products (/ or /products)
  → Add to Cart (persisted in localStorage: solefresh_cart_v1)
    → Cart Drawer / Cart Page (/cart)
      → Checkout (/checkout)
        → Form Validation (Name, Phone, City, Address, Optional Notes)
          → Build Formatted Order Message + URL-encode
            → Open https://wa.me/<PAKISTAN_BUSINESS_NUMBER>?text=<ENCODED_MESSAGE>
              → Customer sends message in WhatsApp for final confirmation (Cash on Delivery)
```

No backend, database, authentication, or payment gateway is used.

---

## 5. Implementation Status

- [x] Next.js App Router + TypeScript + Tailwind CSS + Framer Motion + GSAP + Lucide React
- [x] Official SOLEFRESH product photography & logo preserved in `public/images/`
- [x] Centralized configuration with safe unset price & WhatsApp number handling
- [x] 11-section Homepage, Products, About, Contact, Cart, and Checkout pages
- [x] `localStorage` cart persistence & animated Cart Drawer
- [x] SEO metadata, Open Graph, `sitemap.ts`, `robots.ts`, and Product JSON-LD
