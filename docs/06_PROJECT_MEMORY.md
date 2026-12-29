# MediCare – Project Memory

This file is the handoff note for AI coding sessions. Update it after meaningful work. Do not treat planned work as completed work.

## 1. Project Identity

- Project: MediCare
- Business type: Physical retail medical shop.
- Website type: Customer-facing pharmacy website with permitted online order-request workflows.
- Frontend: React.js with Vite and JavaScript.
- Styling: Tailwind CSS.
- Routing: React Router DOM.
- Icons: Lucide React.
- Animation: Framer Motion where useful.
- State management: Context API.
- HTTP client: Axios.
- Backend plan: Node.js and Express.js.
- Database plan: MongoDB.

## 2. Product Direction

MediCare should look like a premium, modern, clean and trustworthy local pharmacy brand. It should not look like a generic large marketplace.

The website should help customers:

- Learn about the physical shop.
- Browse the product catalogue.
- Search products.
- Make product availability enquiries.
- Submit permitted order requests.
- Submit prescriptions securely when requested.
- Track their own order status.
- Contact or locate the shop.

## 3. Design Decisions

Initial palette:

- Primary: #16845B
- Secondary: #104D3B
- Background: #F8FAF9
- Cards: #FFFFFF
- Text: #202B27
- Accent: #E5F5ED

Design qualities:

- Premium and professional.
- Responsive on desktop, tablet and mobile.
- Consistent typography and spacing.
- Reusable cards, forms and navigation.
- Subtle animation only.
- Accessible focus and readable contrast.

See 04_DESIGN_SYSTEM.md for full tokens and rules.

## 4. Planned Customer Pages

1. Home
2. All Medicines / Products
3. Categories
4. Product Details
5. Search Results
6. Shopping Cart
7. Checkout / Order Request
8. Prescription Submission
9. Order Confirmation
10. Track Order
11. About Us
12. Our Services
13. Gallery
14. Contact Us
15. Store Location
16. Customer Login
17. Customer Registration
18. My Account
19. My Orders
20. FAQ

Additional policy pages:

- Privacy Policy
- Terms and Conditions
- Refund and Cancellation Policy
- Shipping and Delivery Policy
- Medical Disclaimer

## 5. Planned Admin Areas

- Dashboard overview.
- Products and categories.
- Inventory.
- Orders and order details.
- Prescription review.
- Customers.
- Payment status.
- Offers.
- Reviews moderation.
- Reports.
- Store settings.

## 6. Important Business Configuration – Not Yet Supplied

Do not invent these values. Ask the project owner or use clearly labelled placeholders until provided:

- Actual shop address and map coordinates.
- Phone and WhatsApp number.
- Email.
- Opening hours and weekly holidays.
- Logo and actual shop photographs.
- Delivery or pickup availability.
- Service areas and delivery charges.
- Product catalogue, prices and stock.
- Business-specific cancellation, refund and shipping policies.
- Verified licences and permissions relevant to the intended services.

## 7. Safety, Privacy and Operational Decisions

- Initial development uses demo data.
- Demo stock, reviews and orders must be clearly labelled.
- No live payment gateway in the initial scope.
- Checkout submits an order request; it does not automatically confirm a sale.
- Prescription-only products require the applicable valid prescription and authorized pharmacy review.
- Never auto-approve prescriptions or auto-dispense regulated medicines.
- Prescription documents must be stored privately and accessed only by authorized roles.
- Customers may view only their own account, addresses, prescriptions and orders.
- Do not provide diagnosis or personalized treatment recommendations.
- Verify applicable Indian pharmacy and e-pharmacy requirements before enabling real online medicine sales, payment or delivery.

## 8. Current Project Status

Status: Phase 0 complete; Phase 1 foundation and Homepage implemented and production build passing (`vite build`). Live browser responsive/console check pending (`chrome_devtools` could not connect to Chrome).

### Completed

- [x] Repository inspected.
- [x] Baseline build checked.
- [ ] Phase 1 homepage (UI implemented & production build verified; live Chrome responsive check pending).
- [ ] Phase 2 products and shopping.
- [ ] Phase 3 orders and prescription.
- [ ] Phase 4 shop information.
- [ ] Phase 5 customer account.
- [ ] Phase 6 policy pages.
- [ ] Admin dashboard.
- [ ] Backend integration.
- [ ] Final QA.

Only check an item after verifying it in the actual repository.

## 9. Current Technical Facts

Fill these in after inspecting the repository:

- Frontend folder: `client/`
- Backend folder: `server/` (placeholder `app.js` and `server.js`; dependencies not yet initialized)
- Package manager: `npm` (`11.11.0`, Node `v24.14.1`)
- React version: `18.3.1` (`react-dom@18.3.1`)
- Vite version: `7.3.8` (`@vitejs/plugin-react@4.7.0`)
- Tailwind version: `3.4.19` (`postcss@8.5.35`, `autoprefixer@10.7.1`)
- Router version: `react-router-dom@7.18.8`
- API base URL: `import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1'`
- Database environment: Not yet configured
- Current branch: Not initialized (no `.git` directory)
- Last verified build command/result: `npx vite build` (output to scratch dir) passed in latest verification (`0` errors)

Do not guess missing values.

## 10. Recent Decisions and Change Log

Add newest entries at the top.

### Page 20 – FAQ Implementation

- Implemented `client/src/pages/customer/FaqPage.jsx` at `/faq` matching the design reference: `Home / FAQ` breadcrumbs, `Configurable Store Policies & Help` header card with live question search input, dynamic question count (`16 questions`), and 9 topic filter pills (`All`, `General Questions`, `Medicines`, `Product Availability`, `Prescription Requirements`, `Orders`, `Delivery`, `Payments`, `Refunds and Cancellation`), 16 accessible accordion question cards across all topics with strict non-diagnosis/no-auto-approval wording, `EmptyState` reset fallback, and the dark green `Still Have a Question?` CTA banner (`Contact Support` + `Store Location`).
- Wired `/faq` in `client/src/routes/AppRoutes.jsx`, completing frontend UI pages 1–20 (policy pages, admin dashboard, and Phase 8 backend integration remain).

### Page 19 – My Orders Implementation

- Created `client/src/services/orderService.js` (`fetchMyOrders`, `fetchMyOrderById`) targeting customer-scoped Phase 8 `/api/v1/orders` endpoints.
- Implemented `client/src/pages/orders/MyOrdersPage.jsx` at `/orders` matching the design reference: `Home / My Account / My Orders` breadcrumbs, unauthenticated `Preview State` switcher (`Backend Demo List`, `Empty`, `Loading`, `Error`), authenticated scope disclosure banner with `Track Order by Reference` link, 7-pill status filter bar (`All Orders`, `Pending`, `Under Review`, `Confirmed`, `Processing`, `Completed`, `Cancelled`) with dynamic order count, 2-column order cards grid (`DEMO-REQ-...` cards with accessible status badges, itemized summary, estimated amount / `Pending Review`, `View Details` accessible dialog, and `Track Order` link), and `LoadingState` / `EmptyState` / `ErrorState` reuse.
- Wired `/orders` in `client/src/routes/AppRoutes.jsx`.

### Page 18 – My Account Implementation

- Created `client/src/services/accountService.js` (`fetchMyAccount`, `updateMyAccount`, `fetchMyAddresses`, `createAddress`, `setDefaultAddress`, `deleteAddress`) targeting protected Phase 8 `/api/v1/account` and `/api/v1/addresses` endpoints.
- Implemented `client/src/pages/account/MyAccountPage.jsx` at `/account` matching the design reference: `Home / My Account` breadcrumbs, `Protected Customer Portal` header badge, unauthenticated sign-in guard (with opt-in clearly labelled `Load Demo Account Preview` for UI review without exposing fake customer data by default), sidebar tabs (`My Profile`, `My Addresses`, `My Orders`, `Account Settings`, `Logout` via `ConfirmDialog`), 4-card profile grid (`Full Legal Name`, `Email Address`, `Mobile Number`, `Preferred Pickup Store`), inline `Edit Profile`, saved address add/default/remove workflow with `ConfirmDialog`, and preference settings.
- Wired `/account` in `client/src/routes/AppRoutes.jsx`.

### Page 17 – Customer Registration Implementation

- Extended `client/src/services/authService.js` with `registerCustomer()` calling `POST /api/v1/auth/register` without client-side password storage.
- Implemented `client/src/pages/account/CustomerRegistrationPage.jsx` at `/register` matching the design reference: `New Customer Account` overview + `Account Security Standards` card on the left, `Customer Registration` card on the right with `Full Name`, `Mobile Number`, `Email Address`, `Password`, `Confirm Password` (with show/hide toggles), 4-segment `Password Strength` indicator (`Weak`/`Fair`/`Good`/`Strong`), Terms & Privacy agreement checkbox, client-side validation, and explicit API connection feedback when Phase 8 backend APIs are not yet connected.
- Wired `/register` in `client/src/routes/AppRoutes.jsx`.

### Page 16 – Customer Login Implementation

- Created `client/src/services/authService.js` using centralized `apiClient` (`POST /api/v1/auth/login`) with email/mobile identifier normalization and zero plaintext credential persistence.
- Implemented `client/src/pages/account/CustomerLoginPage.jsx` at `/login` matching the design reference: centered split layout with `Protected Customer Access` hero, `JWT Session Security` and `Order Request Tracking` cards, plus the `Welcome Back` login card featuring MediCare header & `Secure` badge, `Email or Mobile Number` field, `Password` field with show/hide toggle, `Remember me` checkbox, `Forgot password?` inline guidance, `Create account` link (`/register`), client-side validation, and honest error feedback when the Phase 8 backend API is not yet connected.
- Wired `/login` (`CustomerLoginPage`) and `/register` placeholder in `client/src/routes/AppRoutes.jsx`.

### Page 15 – Store Location Implementation

- Extended `client/src/data/storeConfig.js` with configurable `openingHours.weeklyHolidays`, `mapEmbedUrl`, and `nearbyLandmarks` demo placeholders so no invented store details are hardcoded in JSX.
- Implemented `client/src/pages/customer/StoreLocationPage.jsx` at `/location` matching the design reference: `Home / Store Location` breadcrumbs, split hero card (`Get Directions`, `Call Store`, `WhatsApp` actions + `hero-pharmacy.webp`), `Interactive Store Map` card with interactive card/details/embed toggle and `Get Directions` / `Open in Google Maps` links, stacked `Full Shop Address`, `Opening Hours & Holidays`, and `Direct Store Contact` cards, plus a 3-card `Nearby Landmarks & Access` section.
- Wired `/location` in `client/src/routes/AppRoutes.jsx` without altering unrelated pages.

### Page 14 – Contact Us Implementation

- Added `getMapsHref()` helper to `client/src/data/storeConfig.js` using configured map query or address.
- Implemented `client/src/pages/customer/ContactUsPage.jsx` at `/contact` matching the design reference: `Home / Contact Us` breadcrumbs, split hero card (`Call Store Desk` + `WhatsApp Enquiry`), 4 quick-contact cards (`Phone Number`, `WhatsApp Contact`, `Email Address`, `Shop Address`), validated `Contact Form` (`Full Name`, `Mobile Number`, `Email Address`, `Subject`, `Message`) with demo confirmation state, configured `Opening Hours` card, `Google Maps Preview` card with `Open Maps` link, and interactive 4-item `Frequently Asked Contact Questions` accordion.
- Wired `/contact` in `client/src/routes/AppRoutes.jsx` without altering unrelated pages.

### Page 13 – Gallery Implementation

- Implemented `client/src/pages/customer/GalleryPage.jsx` at `/gallery` matching the design reference: `Home / Shop Gallery` breadcrumbs, `Illustrative Pharmacy Showcase • Replace With Store Photos` disclosure pill, dynamic photo count, 6 category filter tabs (`All`, `Shop Interior`, `Medicine Shelves`, `Healthcare Products`, `Store Environment`, `Shop Exterior`), 8-card responsive photo grid (`1`/`2`/`3` columns), and keyboard-accessible lightbox modal (`Escape`, `ArrowLeft`/`ArrowRight`).
- Wired `/gallery` in `client/src/routes/AppRoutes.jsx` without altering unrelated pages.

### Page 12 – Our Services Implementation

- Implemented `client/src/pages/customer/OurServicesPage.jsx` at `/services` matching the design reference: `Home / Our Services` breadcrumbs, header card with `Pharmacy Support & Store Services` badge + explicit non-diagnosis disclaimer + `WhatsApp Enquiry` (`storeConfig`) and `Contact Store` CTAs, 8-card responsive service grid (`Medicine Availability Enquiry`, `Healthcare Products`, `Personal Care Products`, `Baby Care Products`, `Prescription Assistance`, `Customer Support`, `Store Pickup Information`, `Product Information Assistance`), and dark green `Need Help Finding a Product?` CTA banner.
- Wired `/services` in `client/src/routes/AppRoutes.jsx` without altering unrelated pages.

### Page 11 – About Us Implementation

- Implemented `client/src/pages/customer/AboutUsPage.jsx` at `/about` matching the design reference: `Home / About MediCare` breadcrumbs, white split hero card (`Modern Pharmacy Care Built Around Clarity and Trust`), `Our Story` + `About Our Medical Store` (powered dynamically by `storeConfig.js` without invented credentials/years), 3-card Mission/Vision/Customer Commitment row, `Inside MediCare` 3-image gallery strip, 4-card `Why Customers Choose Us` panel, and dark green `Have a Question for Our Pharmacy Team?` CTA banner.
- Wired `/about` in `client/src/routes/AppRoutes.jsx` without altering unrelated pages.

### Page 10 – Track Order Implementation

- Implemented `client/src/pages/orders/TrackOrderPage.jsx` at `/track-order` matching the design reference: `Home / Track Order` breadcrumbs, `Verified Order Tracking` badge, `Order Reference` + `Registered Mobile Number` verification form, `Demo Lookup` preset pills (`Rx Review`, `Ready for Pickup`, `Cancelled`), 7-stage `Order Progress Timeline` (with `Completed`, `Current Stage`, `Pending`, and `Cancelled` states), `Order Details` & `Product Summary` sidebar, `Need Assistance?` support card, and strict verification guard before exposing any order details.
- Wired `/track-order` in `client/src/routes/AppRoutes.jsx` without altering unrelated pages.

### Page 09 – Order Confirmation Implementation

- Updated `CheckoutPage.jsx` to store the demo order snapshot in `sessionStorage` and navigate to `/order-confirmation` on valid form submission.
- Implemented `client/src/pages/orders/OrderConfirmationPage.jsx` at `/order-confirmation` matching the design reference: `Home / Checkout / Order Request Confirmation` breadcrumbs, centered confirmation card (`Demo Order Request Confirmation • Not Live Fulfilment` badge, reference/date/`Pending Confirmation` status strip, `Track Order`, `Continue Shopping`, and `Contact Support` actions), `Requested Products` breakdown, `Customer Information`, `Estimated Order Summary`, and an `EmptyState` guard with explicit `Load Demo Confirmation Preview` button when visited directly without an active session order.
- Wired `/order-confirmation` (plus `/track-order` placeholder route) in `client/src/routes/AppRoutes.jsx`.

### Page 08 – Prescription Submission Implementation

- Implemented `client/src/pages/orders/PrescriptionSubmissionPage.jsx` at `/prescription` matching the design reference: `Home / Upload Your Prescription` breadcrumbs, `Private Access • Authorized Pharmacy Review` badge, drag-and-drop & picker validation (JPG, PNG, PDF up to 5 MB), `Load Demo Sample` preview action, patient contact & optional order reference/notes form, explicit privacy/non-auto-approval consent checkbox, 5-state `Verification Workflow` sidebar (`Pending Review` default, `In Validation`, `Approved`, `Rejected`, `Request New Prescription`), `Secure Access Controls` panel, and `Pending Review` demo confirmation state.
- Wired `/prescription` in `client/src/routes/AppRoutes.jsx` without altering unrelated pages.

### Header Layout Update (Logo + Location Selector + Log in / Offers / Cart)

- Updated `client/src/components/layout/Header.jsx` to match the user's supplied header reference: `MediCare` brand lockup + vertical divider + interactive `Pickup / Enquiry to -> Select Location >` modal (Store Pickup or 6-digit PIN enquiry with no unverified delivery promise) on the left; `Hello, Log in`, `Offers` (`/offers` placeholder), and `Cart` (`/cart`) on the right, paired with a slim primary navigation bar below for desktop and drawer navigation on mobile.

### Home Search Bar & Quick Actions Update

- Updated `client/src/components/common/SearchBar.jsx` (`variant="elevated"`, `"Search for Medicine"` placeholder, subtle emerald border, and dynamic submit button on input) and `client/src/pages/customer/HomePage.jsx` to match the user's supplied search widget reference: overlapping elevated search input bar, centered `"You can also order via"` divider, and side-by-side `WhatsApp` (from `storeConfig`) and `Upload Prescription` (`/prescription`) action cards.

### Page 07 – Checkout / Order Request Implementation

- Created reusable `client/src/components/forms/FormField.jsx` with label, required marker, validation error display, and accessible attributes.
- Extended `CartContext.jsx` with `clearOtcItems()` so submitting an OTC order request clears OTC cart items while keeping any pending pharmacist verification references separate.
- Implemented `client/src/pages/orders/CheckoutPage.jsx` at `/checkout` matching the design reference: `Home / Shopping Cart / Order Request Checkout` breadcrumbs, `1. Customer Details` (Full Name, Indian Mobile +91, Email), `2. Delivery Address` (House/Flat, Street, Area, City, State, 6-digit PIN Code), `3. Delivery Method` (configured `Store Pickup (Free)` and `Delivery Enquiry`), sticky `Order Summary` with Rx exclusion notice & no-payment order-request disclaimer, client-side validation preserving valid inputs, and a clearly labelled `Demo Order Request Preview` confirmation state.
- Wired `/checkout` in `client/src/routes/AppRoutes.jsx` without altering unrelated pages.

### Page 06 – Shopping Cart Implementation

- Created reusable `client/src/components/common/ConfirmDialog.jsx` modal with Escape dismissal and accessible dialog semantics.
- Extended `client/src/context/CartContext.jsx` with sessionStorage persistence and separate `verificationItems` handling (`addVerificationItem`, `removeVerificationItem`) so prescription-only items never enter OTC checkout totals.
- Implemented `client/src/pages/orders/ShoppingCartPage.jsx` at `/cart` matching the design reference: `Home / Shopping Cart` breadcrumbs, `Continue Shopping` & confirmed `Clear Cart` actions, `Eligible OTC & Wellness Items` quantity/remove controls, `Pending Pharmacist Verification` isolated section (`Not Included in Subtotal` + `Verify In-Store`), `Quick Add Demo Items` test strip, and sticky `Order Summary` with configurable `storeConfig.demoCharges`.
- Wired `/cart` (plus `/checkout` placeholder route) in `client/src/routes/AppRoutes.jsx` without modifying unrelated pages.

### Page 05 – Search Results Implementation

- Extracted shared filtering and sorting helpers into `client/src/utils/catalogFilter.js` (`filterCatalogProducts`, `sortCatalogProducts` with relevance scoring) and reused them across `AllMedicinesPage.jsx` and `SearchResultsPage.jsx`.
- Added 2 clearly labelled OTC demo Paracetamol entries (`Paracetamol 500mg Caplets`, `Paracetamol Extra Gentle Caplets`) to `client/src/data/catalogData.js`.
- Implemented `client/src/pages/products/SearchResultsPage.jsx` at `/search` matching the design reference: breadcrumbs, `Demo Catalog Search Results` header with dynamic query heading & match count, inline search input, `Try searches` chips, collapsible `Filter Results` sidebar (`Category`, `Brand`, `Availability`), `Relevance` / name / price sort bar, 3-column `ProductCard` grid, `EmptyState`, and pagination synchronized with URL query parameters.
- Wired `/search` in `client/src/routes/AppRoutes.jsx` without altering unrelated pages.

### Page 04 – Product Details Implementation

- Enriched `client/src/data/catalogData.js` with factual demo product specifications (`packSize`, `sku`, `storage`, `workflowNote`, `detailedDescription`, `gallery`) and `getCategoryLabel`.
- Implemented `client/src/pages/products/ProductDetailsPage.jsx` at `/products/:id` matching the design reference: 4-level breadcrumbs, `Demo State Preview` bar (`OTC In Stock`, `Unavailable (Demo)`, `Rx Required`, `Loading State`, `Mock API Error`), 3-thumbnail image gallery, factual details & 2x2 info grid, `Add to Demo Cart` integrated with `CartContext` (enforcing Rx-only & unavailable restrictions), WhatsApp enquiry link, non-advice medical disclaimer note, and 4-card `Related Demo Products` grid.
- Wired `/products/:id` in `client/src/routes/AppRoutes.jsx` without modifying unrelated pages.

### Page 03 – Product Categories Implementation

- Generated and optimized `client/src/assets/category-medicines.webp` and `client/src/assets/category-baby-care.webp`.
- Created `client/src/data/categoriesData.js` and `client/src/pages/products/CategoriesPage.jsx` matching the supplied design reference: `Home / Product Categories` breadcrumbs, dark green hero split banner with `View All Medicines` CTA, and 6-card responsive department grid linking directly to filtered `/products` views.
- Wired `/categories` in `client/src/routes/AppRoutes.jsx` without modifying unrelated pages.

### Page 02 – All Medicines / Products Implementation

- Created `client/src/components/layout/Breadcrumbs.jsx` and `client/src/data/catalogData.js` (10 clearly labelled demo products across 6 categories, with explicit `Rx Required` / `In-Store Verification` flags for prescription reference entries).
- Implemented `client/src/pages/products/AllMedicinesPage.jsx` at `/products` matching the supplied design reference: breadcrumb navigation, banner with `Demo Catalog` & `No Online Rx Dispensing` tags, keyword search, collapsible mobile / sticky desktop filter sidebar (Category, Manufacturer, Availability), count & sort toolbar, 3-column responsive `ProductCard` grid, `EmptyState` fallback, pagination, and full URL query parameter synchronization (`?category=`, `?brand=`, `?q=`, `?inStock=`, `?sort=`, `?page=`).
- Wired `/products` in `client/src/routes/AppRoutes.jsx` without modifying Homepage (`HomePage.jsx`), `Header.jsx`, or `Footer.jsx`.

### Responsive Full-Width Layout Update

- Widened the shared container (`max-w-container: 1840px` with responsive padding `px-4 sm:px-6 lg:px-10 xl:px-12`) across `Header`, `Footer`, `HomePage`, `RoutePlaceholderPage`, and `NotFoundPage` to match the full-width layout proportion of the design reference on wide desktop screens without horizontal overflow on mobile/tablet.
- Added Escape key dismissal for the mobile menu drawer, `whitespace-nowrap` desktop nav links, fluid `SearchBar` sizing on narrow phones, and responsive grid/aspect refinements (`grid-cols-1` -> `sm:grid-cols-2`/`3` -> `lg:grid-cols-4`/`6`).

### Phase 0 & Phase 1 Foundation + Homepage Implementation

- Initialized `client/` with React 18, Vite 7, Tailwind CSS 3, React Router DOM 7, Lucide React, Framer Motion, and Axios.
- Configured exact `04_DESIGN_SYSTEM.md` color tokens and typography scale in `client/tailwind.config.js` and `client/src/index.css`.
- Created environment-backed `client/src/data/storeConfig.js` and clearly labelled demo homepage catalog/services/highlight data in `client/src/data/homeData.js`.
- Built reusable layout (`Header.jsx`, `Footer.jsx`, `PageLayout.jsx`), common (`SectionTitle.jsx`, `SearchBar.jsx`, `StatusBadge.jsx`, `LoadingState.jsx`, `ErrorState.jsx`, `EmptyState.jsx`), and product (`CategoryCard.jsx`, `ProductCard.jsx`) components.
- Implemented `HomePage.jsx` matching the supplied design reference with clear demo product, prescription-only (`In-Store Rx` / `In-Store Verification`), and illustrative visitor-example labels.
- Added placeholder routing (`AppRoutes.jsx`, `RoutePlaceholderPage.jsx`, `NotFoundPage.jsx`) so Homepage links do not hit dead ends before Phases 2–6.
- Verified `npm run build` succeeds after final edits; live Chrome verification remains pending due to missing `DevToolsActivePort`.

### Initial documentation baseline

- Defined MediCare as a retail medical shop website.
- Defined 20 customer pages and 5 additional policy pages.
- Defined admin management areas.
- Selected React/Vite, Tailwind, React Router, Context API, Axios, Node/Express and MongoDB as the intended stack.
- Defined the initial green-and-white premium design direction.
- Defined phased development and QA expectations.

## 11. Instructions for the Next AI Session

1. Read all six documentation files.
2. Inspect the actual repository and current git diff.
3. Check which tasks are truly complete.
4. Update this memory file with verified facts only.
5. Ask which exact page or task to implement if it is not specified.
6. Make a scoped change and preserve working code.
7. Run relevant checks and report the results.
