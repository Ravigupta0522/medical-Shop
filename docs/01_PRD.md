# MediCare – Product Requirements Document (PRD)

## 1. Project Overview

**Product name:** MediCare

**Product type:** Retail medical shop website with online order-request workflows.

**Primary goal:** Help a physical retail pharmacy present its shop and products online, receive customer enquiries and order requests, and manage permitted orders through an admin interface.

MediCare is not intended to operate as an unrestricted medicine marketplace. Product visibility, order acceptance, prescription handling, fulfilment and delivery must be configured according to the shop's verified licences, applicable Indian laws and professional pharmacy requirements.

## 2. Goals

- Establish a professional online presence for the physical shop.
- Display shop information, opening hours, location, services and product catalogue.
- Let visitors search and browse products.
- Allow customers to submit enquiries and eligible order requests.
- Provide a controlled prescription-submission and pharmacist-review workflow where applicable.
- Let authenticated customers view their own account and order information.
- Let authorized staff manage catalogue, inventory, enquiries and order status.

## 3. Users and Roles

### Visitor
- Browse public pages and product catalogue.
- Search products and view product information.
- View shop details, services, location, FAQs and policies.
- Contact the shop.

### Customer
- Register and sign in.
- Manage own profile and saved addresses.
- Submit permitted order requests.
- Submit prescription documents when requested by the pharmacy.
- View only their own orders and status.

### Admin
- Access protected administration features.
- Manage products, categories, inventory, enquiries and orders.
- Manage store information and content.
- View operational reports.

### Authorized Pharmacy Staff
- Review prescription submissions and relevant order requests.
- Record review outcomes and notes.
- Only perform actions permitted by their role and applicable regulations.

## 4. Customer Website – 20 Pages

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

### Additional Policy Pages

- Privacy Policy
- Terms and Conditions
- Refund and Cancellation Policy
- Shipping and Delivery Policy
- Medical Disclaimer

## 5. Page Requirements

### Home
- Shop introduction and hero section.
- Product search.
- Featured categories and products.
- Shop services, store hours, location preview and contact CTA.
- Testimonials only when genuine and approved for publication.

### Product Catalogue
- Product cards with image, name, manufacturer/brand, applicable price and availability.
- Search, category and brand filters.
- Sorting and pagination.
- Clearly identify products requiring prescription or further pharmacy review.
- Demo data must be labelled as demo and must not be represented as live stock.

### Product Details
- Product description and factual product information.
- Manufacturer information when available.
- Availability and prescription requirement.
- No diagnosis, personalized treatment advice or unsupported medical claims.

### Cart and Checkout
- Cart quantity and removal controls.
- Customer contact and address details.
- Store pickup or delivery enquiry only when configured.
- Submit an order request; do not represent it as an accepted sale until verified by the shop.
- No live payment gateway in the initial demo.

### Prescription Submission
- Accept only configured file types and size limits.
- Securely upload files through the backend.
- Restrict access to authorized staff and the submitting customer as appropriate.
- Record review status and audit events.
- Never auto-approve a prescription or automatically dispense prescription-only products.

### Orders and Tracking
- Generate a unique order reference on the server.
- Show only statuses stored by the backend.
- Require customer authentication or a secure verification mechanism before exposing order details.
- Do not expose another customer's data.

### Customer Account
- Secure login and registration.
- Profile and saved address management.
- Customer-specific order history.

### Shop Information
- About, services, gallery, contact, location, opening hours and FAQs.
- All business details must be configurable; do not invent address, phone number, opening hours, credentials or years of experience.

## 6. Admin Requirements

- Dashboard overview.
- Product and category management.
- Inventory and expiry information where maintained by the shop.
- Order request management.
- Prescription review queue.
- Customer management with least-privilege access.
- Enquiries, reviews, offers and store settings.
- Reports based only on actual stored data.

## 7. Functional Requirements

- Responsive navigation and routing.
- Product search and filters.
- Cart state management.
- Customer authentication and role-based authorization.
- Order request submission and tracking.
- Secure prescription upload and review workflow.
- Contact and enquiry forms.
- WhatsApp and click-to-call links using configured shop details.
- Google Maps using configured address or coordinates.
- Validation, loading, empty, success and error states.

## 8. Non-Functional Requirements

- Responsive on mobile, tablet and desktop.
- Accessible labels, keyboard navigation and meaningful image alt text.
- Maintainable reusable components.
- Secure handling of personal and prescription data.
- Server-side validation and authorization.
- Clear error handling and useful logs without exposing secrets.
- Reasonable performance and optimized images.

## 9. Initial Scope and Out of Scope

### Initial scope

- React customer website using demo catalogue data.
- Order-request flow without live payment processing.
- Admin UI and backend foundations.
- Configurable shop details.

### Out of scope until separately approved

- Live payment gateway.
- Automated dispensing or sale of regulated medicines.
- Medical diagnosis or treatment recommendations.
- Unverified delivery promises.
- Public access to prescription files.
- Claims of legal or regulatory compliance without professional verification.

## 10. Acceptance Criteria

- All defined routes load and navigation works.
- Shared header and footer are consistent.
- Search, filters and cart interactions work.
- Forms validate input and display useful feedback.
- Order requests are saved by the backend when integrated.
- Customer data is isolated by authenticated user.
- Admin routes enforce server-side role checks.
- Prescription files are private and reviewed by authorized staff.
- No demo data is presented as real stock, real reviews or real orders.
- Desktop, tablet and mobile layouts are checked.
- No known blocking console or build errors remain.

## 11. Configurable Business Information

Keep the following in configuration, environment-backed settings or admin-managed store settings:

- Shop name and logo.
- Phone and WhatsApp number.
- Email.
- Full address and map coordinates.
- Opening hours and weekly holidays.
- Delivery/pickup availability and service areas.
- Social media links.
- Product prices and stock.
- Applicable business policies.

Do not insert invented business details into production content.

## 12. Design Reference and Implementation Rules

The project owner will provide design references separately for each page or phase.

These references may include:
- Figma designs
- Screenshots
- Images
- UI mockups
- Website reference URLs

### Mandatory Rules

1. Treat the provided design reference as the primary visual source.
2. Do not independently redesign the provided reference.
3. Match the reference layout, colors, typography, spacing, alignment, borders, shadows, cards, buttons and overall visual hierarchy.
4. Maintain the same design consistency across all pages.
5. Use the PRD for functionality and the provided design reference for visual implementation.
6. Do not invent additional UI sections unless required by the PRD or approved by the project owner.
7. Make the implementation fully responsive while preserving the original design direction.
8. Reuse existing components and design tokens.
9. Do not modify unrelated pages or existing working functionality.
10. After implementation, compare the result against the supplied reference and correct visual differences.

### Important Workflow

Before implementing any page:

1. Read the relevant project documentation.
2. Inspect the supplied design reference.
3. Understand the page layout and interactions.
4. Prepare the implementation plan.
5. Wait for approval if the task or reference is ambiguous.
6. Implement the page.
7. Test responsiveness and functionality.
8. Report completed work and remaining differences.

**Final Rule:** The developer must not replace the owner's supplied design with their own creative interpretation.
