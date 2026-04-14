# EliteDarts.fr - Redesign Plan

## 1. Current State Audit

### Tech Stack (current)
- **CMS**: WordPress 6.9.4
- **E-commerce**: WooCommerce 10.6.2
- **Page Builder**: Elementor 4.0.2
- **JS**: jQuery 3.7.1, React 18.3.1 (WooCommerce widgets)
- **Plugins**: YITH Wishlist, BeRocket AJAX Filters, Jeg Elementor Kit, Jetpack
- **Payment**: Stripe + Google Pay
- **No CSS framework** (custom Elementor CSS)
- **205 products** across 13 categories, 4 brands (Bullet, Goat, Unicorn, XQ)

### Current Pages
| Page | Status | Notes |
|------|--------|-------|
| Accueil | Outdated | Basic hero, product carousel, no clear value prop hierarchy |
| Boutique | Functional | Left sidebar filters (Prix, Catégories, Marque, Poids), 16/page pagination |
| Fiche produit | OK | Image gallery, tabs (Description, Info, Avis), similar products, trust badges |
| Promotions | Sparse | Banner + product grid, feels empty |
| Nouveautés | Sparse | Same as promotions layout |
| Contact | Decent | Hero banner, info cards (position, tel, email, horaires), dartboard image |
| Mon compte | Basic | Login/Register split, WooCommerce default |
| Liste de souhaits | Basic | YITH default |
| Panier/Checkout | WooCommerce default | Stripe integration |
| CGV/Mentions légales | Text pages | Legal compliance |

### Current Features
- Product search (header)
- AJAX filters (price slider, categories, brand, weight)
- Wishlist (YITH)
- Product image gallery with thumbnails
- Product variations (e.g. weight selector)
- Similar products section
- Newsletter signup (footer)
- Trust badges (livraison 3j, 30j garantie, paiements sécurisés)
- Cart sidebar
- User accounts (login/register)
- Sorting (default, popularity, rating, date, price)
- Pagination (13 pages of products)
- Facebook social link

---

## 2. Logo & Direction Artistique (DA)

### Logo Analysis
The EliteDarts logo features:
- **Monogram**: Stylized "ED" intertwined in a circular shape
- **Target/bullseye element**: Red concentric circles integrated in the monogram
- **Typography**: "ELITE" in bold white, "DARTS" in red
- **Background**: Very dark (near-black)
- **Feel**: Premium sports branding, competitive, sharp

### Color Palette (derived from logo)
| Role | Color | Hex |
|------|-------|-----|
| Primary | Deep Red | `#C8102E` |
| Dark | Near Black | `#0D0D0D` |
| Dark Surface | Charcoal | `#1A1A1A` |
| Dark Elevated | Dark Grey | `#2A2A2A` |
| Light Text | White | `#FFFFFF` |
| Muted Text | Light Grey | `#A0A0A0` |
| Accent | Warm Red Hover | `#E0132F` |
| Success | Green | `#22C55E` |
| Surface | Off-white | `#F5F5F5` |

### Design Direction
- **Dark premium theme** - dark backgrounds with red accents (like the logo)
- **Clean, minimal layouts** - generous whitespace, strong grid system
- **Sharp typography** - modern sans-serif (Inter or similar), bold headings
- **Subtle animations** - hover effects, smooth transitions
- **Professional product photography** presentation with dark cards
- **Inspired by**: high-end sports equipment retailers

---

## 3. New Tech Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| Framework | **Next.js 15 (App Router)** | SSR/SSG for SEO, React Server Components, speed |
| Styling | **Tailwind CSS 4** | Utility-first, fast iteration, consistent design system |
| UI Components | **shadcn/ui** | Accessible, customizable, professional-grade |
| E-commerce Backend | **WooCommerce REST API** | Keep existing product data, orders, and Stripe config |
| State Management | **Zustand** | Lightweight cart/wishlist state |
| Search | **Built-in WooCommerce API** (upgrade to Algolia later) | Product search |
| Animations | **Framer Motion** | Subtle, performant animations |
| Icons | **Lucide React** | Clean, consistent iconography |
| Forms | **React Hook Form + Zod** | Contact form, checkout validation |
| Images | **Next.js Image** | Optimized loading, WebP, lazy loading |
| Deployment | **Vercel** | Edge network, instant deploys |
| Language | **TypeScript** | Type safety throughout |

> **Note**: The WordPress/WooCommerce backend stays in place. We build a **headless frontend** that consumes the WooCommerce REST API. This preserves all existing product data, orders, payment config, and admin panel.

---

## 4. Sitemap & Page Structure

```
/                          -> Accueil (Homepage)
/boutique                  -> All Products (grid + filters)
/boutique/[slug]           -> Product Detail Page
/categories                -> Category Catalog (inspired by Dartshopper)
/categories/[slug]         -> Category Product Listing
/marques                   -> All Brands
/marques/[slug]            -> Brand Product Listing
/nouveautes                -> New Arrivals
/promotions                -> Sales & Promotions
/liste-de-souhaits         -> Wishlist
/panier                    -> Cart
/checkout                  -> Checkout
/mon-compte                -> Account (login/register/dashboard)
/mon-compte/commandes      -> Order History
/mon-compte/adresses       -> Address Book
/contact                   -> Contact Page
/cgv                       -> CGV/CGU
/mentions-legales          -> Mentions Légales
/politique-confidentialite -> Politique de Confidentialité
```

---

## 5. Page-by-Page Design Specification

### 5.1 Homepage (`/`)
**Goal**: Immersive, premium first impression. Convert visitors to buyers.

**Sections (top to bottom)**:
1. **Hero** - Full-width dark background, large product imagery, bold heading "L'ELITE DES FLECHETTES", CTA "Découvrir la boutique"
2. **Trust Bar** - Horizontal strip: Livraison 3j | Paiement sécurisé | 30j satisfaction | Service FR
3. **Popular Categories** - Grid of 6 category cards with images (inspired by Dartshopper), dark cards with hover lift effect
4. **Featured Products** - Horizontal scroll carousel, dark product cards, quick add-to-cart
5. **Brand Showcase** - Logo strip of partner brands (Bullet, Goat, Unicorn, XQ)
6. **New Arrivals** - 4-product grid with "Voir tout" link
7. **Promotions Banner** - Full-width CTA with percentage off, dark/red gradient
8. **Newsletter CTA** - Clean signup form, dark section
9. **Footer**

### 5.2 Category Catalog (`/categories`)
**Inspired by Dartshopper's /catalog/ page.**

- Hierarchical display of all categories
- Each category = card with image, name, product count
- Organized in a clean grid (3-4 columns)
- Categories: Fléchettes, Ailettes, Tiges, Cibles, Surrounds, Lumières, Housses, Tapis, Pointes, Accessoires, Sets, Trépieds

### 5.3 Shop / Product Listing (`/boutique`, `/categories/[slug]`)
**Layout**: Sidebar filters + product grid

**Filters (left sidebar, collapsible on mobile)**:
- Price range slider
- Categories (checkbox list)
- Brands (checkbox list with brand logos)
- Weight (checkbox list)
- Sort dropdown (Pertinence, Prix croissant/décroissant, Nouveautés, Popularité)
- Active filter pills with "X" to remove

**Product Grid**:
- Responsive: 4 cols desktop, 3 cols tablet, 2 cols mobile
- Dark product cards with:
  - Product image (hover to show second image)
  - Product name
  - Price (sale price in red, old price strikethrough)
  - Quick add-to-cart button
  - Wishlist heart icon
  - "Nouveau" or "Promo" badge
- Infinite scroll or "Load more" button (no old-school pagination)
- Results count + active filters summary

### 5.4 Product Detail Page (`/boutique/[slug]`)
**Layout**: Two-column (images left, info right)

**Left Column**:
- Main image (large, zoomable on hover)
- Thumbnail strip below
- Fullscreen gallery mode

**Right Column**:
- Breadcrumb (Accueil > Catégorie > Produit)
- Product name (h1)
- Price (large, prominent)
- Stock status badge (En stock = green, Rupture = red)
- Variation selector (weight, if applicable)
- Quantity selector + "Ajouter au panier" button (red, prominent)
- Google Pay / Apple Pay express buttons
- Wishlist button
- Trust badges row (icons: livraison, garantie, paiement)

**Below fold**:
- Tabs: Description | Caractéristiques | Avis
- Related Products carousel (4 items)

### 5.5 Cart (`/panier`)
- Product list with image, name, variation, quantity adjuster, subtotal, remove
- Order summary sidebar (subtotal, shipping estimate, total)
- CTA: "Passer la commande"
- Continue shopping link
- Cross-sell section: "Vous aimerez aussi"

### 5.6 Contact (`/contact`)
- Hero with dark background
- Info cards: Address, Phone, Email, Hours
- Contact form (name, email, subject, message)
- Embedded map (optional)

### 5.7 Account (`/mon-compte`)
- Clean login/register forms (tabbed)
- Dashboard after login: recent orders, account details, addresses, wishlist link
- Order history with status badges

---

## 6. Component Architecture

```
src/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout (header, footer)
│   ├── page.tsx                  # Homepage
│   ├── boutique/
│   │   ├── page.tsx              # Product listing
│   │   └── [slug]/page.tsx       # Product detail
│   ├── categories/
│   │   ├── page.tsx              # Category catalog
│   │   └── [slug]/page.tsx       # Category products
│   ├── marques/
│   │   ├── page.tsx              # Brands page
│   │   └── [slug]/page.tsx       # Brand products
│   ├── nouveautes/page.tsx
│   ├── promotions/page.tsx
│   ├── liste-de-souhaits/page.tsx
│   ├── panier/page.tsx
│   ├── checkout/page.tsx
│   ├── mon-compte/
│   │   ├── page.tsx
│   │   ├── commandes/page.tsx
│   │   └── adresses/page.tsx
│   ├── contact/page.tsx
│   ├── cgv/page.tsx
│   ├── mentions-legales/page.tsx
│   └── politique-confidentialite/page.tsx
├── components/
│   ├── layout/
│   │   ├── Header.tsx            # Sticky header with mega menu
│   │   ├── Footer.tsx
│   │   ├── MobileMenu.tsx
│   │   ├── CartSidebar.tsx       # Slide-out cart drawer
│   │   └── SearchModal.tsx       # Full-screen search overlay
│   ├── home/
│   │   ├── Hero.tsx
│   │   ├── TrustBar.tsx
│   │   ├── CategoryGrid.tsx
│   │   ├── FeaturedProducts.tsx
│   │   ├── BrandShowcase.tsx
│   │   └── PromoBanner.tsx
│   ├── product/
│   │   ├── ProductCard.tsx       # Reusable product card
│   │   ├── ProductGallery.tsx
│   │   ├── ProductInfo.tsx
│   │   ├── ProductTabs.tsx
│   │   ├── VariationSelector.tsx
│   │   ├── RelatedProducts.tsx
│   │   └── AddToCartButton.tsx
│   ├── shop/
│   │   ├── FilterSidebar.tsx
│   │   ├── PriceRangeSlider.tsx
│   │   ├── FilterCheckboxGroup.tsx
│   │   ├── ActiveFilters.tsx
│   │   ├── SortDropdown.tsx
│   │   └── ProductGrid.tsx
│   ├── cart/
│   │   ├── CartItem.tsx
│   │   ├── CartSummary.tsx
│   │   └── QuantitySelector.tsx
│   └── ui/                       # shadcn/ui components
│       ├── button.tsx
│       ├── badge.tsx
│       ├── input.tsx
│       ├── select.tsx
│       ├── tabs.tsx
│       ├── dialog.tsx
│       ├── sheet.tsx
│       └── ...
├── lib/
│   ├── woocommerce.ts            # WooCommerce REST API client
│   ├── utils.ts                  # Utility functions
│   └── constants.ts              # Site config, nav items
├── stores/
│   ├── cart.ts                   # Zustand cart store
│   └── wishlist.ts               # Zustand wishlist store
├── types/
│   └── woocommerce.ts            # WC API types (Product, Category, Order...)
└── styles/
    └── globals.css               # Tailwind directives, custom CSS vars
```

---

## 7. Header / Navigation Design

### Desktop Header (sticky)
```
┌─────────────────────────────────────────────────────────────────┐
│ [Logo]   Catégories▼  Nouveautés  Promotions  Contact  [Search] [Wishlist♡] [Cart🛒] [Account👤] │
└─────────────────────────────────────────────────────────────────┘
```

**"Catégories" Mega Menu** (opens on hover, inspired by Dartshopper):
```
┌─────────────────────────────────────────────────────────────┐
│  Fléchettes       Cibles & Surrounds     Accessoires       │
│  ├ Pointe acier    ├ Cibles sisal         ├ Ailettes        │
│  ├ Pointe soft     ├ Surrounds            ├ Tiges           │
│  └ Sets            ├ Lumières             ├ Pointes         │
│                    └ Trépieds             ├ Housses         │
│                                           └ Tapis           │
│                                                             │
│  Marques                                                    │
│  [Bullet] [Goat] [Unicorn] [XQ]                           │
└─────────────────────────────────────────────────────────────┘
```

### Mobile Header
```
┌──────────────────────────────┐
│ [☰]  [Logo]  [Search] [Cart]│
└──────────────────────────────┘
```
Full-screen slide-in menu with accordion categories.

---

## 8. Design Tokens (Tailwind Config)

```js
// Key design tokens
colors: {
  brand: {
    red: '#C8102E',
    'red-hover': '#E0132F',
    'red-dark': '#9B0C23',
  },
  dark: {
    DEFAULT: '#0D0D0D',
    surface: '#1A1A1A',
    elevated: '#2A2A2A',
    border: '#3A3A3A',
  },
  light: {
    DEFAULT: '#FFFFFF',
    muted: '#A0A0A0',
    subtle: '#6B7280',
    surface: '#F5F5F5',
  }
},
fontFamily: {
  sans: ['Inter', 'system-ui', 'sans-serif'],
  heading: ['Inter', 'system-ui', 'sans-serif'],  // weight 700-900
}
```

---

## 9. WooCommerce API Integration

### Key Endpoints
| Feature | Endpoint | Method |
|---------|----------|--------|
| All products | `/wp-json/wc/v3/products` | GET |
| Single product | `/wp-json/wc/v3/products/{id}` | GET |
| Categories | `/wp-json/wc/v3/products/categories` | GET |
| Search | `/wp-json/wc/v3/products?search=` | GET |
| Cart | WooCommerce Store API `/wp-json/wc/store/v1/cart` | GET/POST |
| Add to cart | `/wp-json/wc/store/v1/cart/add-item` | POST |
| Checkout | `/wp-json/wc/store/v1/checkout` | POST |
| Customer login | `/wp-json/jwt-auth/v1/token` | POST |
| Orders | `/wp-json/wc/v3/orders` | GET |

### Required WP Plugins (backend)
- **WooCommerce REST API** (built-in)
- **WooCommerce Store API** (built-in since WC 8+)
- **JWT Authentication for WP REST API** (for customer auth)
- **CORS headers** configured for the Next.js frontend domain

---

## 10. Implementation Phases

### Phase 1 - Foundation (Week 1)
- [ ] Next.js project setup with TypeScript
- [ ] Tailwind CSS + shadcn/ui configuration
- [ ] Design tokens and global styles
- [ ] WooCommerce API client (`lib/woocommerce.ts`)
- [ ] TypeScript types for WC data
- [ ] Root layout with Header and Footer
- [ ] Mobile responsive navigation with mega menu

### Phase 2 - Core Pages (Week 2)
- [ ] Homepage with all sections
- [ ] Category catalog page (`/categories`)
- [ ] Product listing page with filters (`/boutique`)
- [ ] Product detail page (`/boutique/[slug]`)
- [ ] Product cards component

### Phase 3 - E-commerce Flow (Week 3)
- [ ] Cart store (Zustand)
- [ ] Cart page + sidebar drawer
- [ ] Wishlist store + page
- [ ] Checkout integration (WC Store API + Stripe)
- [ ] User account pages (login/register/dashboard)

### Phase 4 - Remaining Pages & Polish (Week 4)
- [ ] Contact page with form
- [ ] Promotions page
- [ ] Nouveautés page
- [ ] Legal pages (CGV, Mentions, Confidentialité)
- [ ] SEO metadata for all pages
- [ ] Open Graph / social sharing tags
- [ ] Loading states and skeletons
- [ ] Error boundaries and 404 page
- [ ] Performance optimization (image lazy loading, code splitting)
- [ ] Cross-browser testing
- [ ] Mobile testing
- [ ] Deployment to Vercel

---

## 11. Key UX Improvements Over Current Site

| Current Problem | New Solution |
|----------------|--------------|
| Outdated visual design, mismatched styles | Cohesive dark premium theme matching logo DA |
| Slow page loads (WordPress + Elementor bloat) | Next.js SSR/SSG, optimized images, edge caching |
| Basic pagination (13 pages) | Infinite scroll / load more |
| Small product images | Large zoomable gallery |
| No mega menu, flat category list | Organized mega menu with subcategories (Dartshopper style) |
| No product image hover preview | Second image on hover |
| Basic WooCommerce cart page | Slide-out cart drawer for quick access |
| No search suggestions | Live search with product previews |
| Poor mobile experience | Mobile-first responsive design |
| No brand pages | Dedicated brand pages with filtering |
| Generic Elementor sections | Custom-designed components with animations |
| No loading states | Skeleton screens for perceived performance |

---

## 12. SEO Strategy

- Server-side rendering for all pages (critical for Google)
- Semantic HTML (proper heading hierarchy, landmarks)
- Structured data (JSON-LD): Product, BreadcrumbList, Organization
- Dynamic sitemap.xml generation
- Optimized meta titles/descriptions per page
- Image alt texts from WooCommerce data
- Canonical URLs
- French language `lang="fr"` attribute
- Open Graph tags for social sharing
