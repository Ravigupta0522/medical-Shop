# MediCare – Project Tasks and Phased Roadmap

## How to Use This File

Complete tasks in order. Give an AI coding tool one page/task prompt at a time. Before each task, ask it to inspect the current repository and preserve existing work.

Mark tasks complete only after implementation and verification.

## Phase 0 – Repository Setup and Inspection

- [x] Inspect existing repository and package scripts.
- [x] Confirm React/Vite setup.
- [x] Confirm Tailwind configuration.
- [x] Confirm React Router setup.
- [x] Identify existing shared components and design tokens.
- [x] Record current build status.
- [x] Create or update documentation files.

Exit criteria: Existing project structure and current state are documented; baseline build result is known.

## Phase 1 – Foundation and Homepage

- [x] Shared design tokens and global styles.
- [x] Header and responsive navigation.
- [x] Footer.
- [x] Shared ProductCard.
- [x] CategoryCard.
- [x] SearchBar.
- [x] SectionTitle.
- [x] Loading, error and empty states.
- [x] Homepage hero.
- [x] Homepage product/category sections.
- [x] Services and shop information sections.
- [ ] Responsive homepage test.

Exit criteria: Homepage works; shared components are reusable; no unrelated existing functionality is broken.

## Phase 2 – Products and Shopping

- [x] Page 02: All Medicines / Products.
- [x] Page 03: Categories.
- [x] Page 04: Product Details.
- [x] Page 05: Search Results.
- [x] Page 06: Shopping Cart.
- [x] Page 07: Checkout / Order Request.
- [ ] Search and filter tests.
- [ ] Cart interaction tests.
- [ ] Checkout validation tests.

Exit criteria: Product browsing and eligible order-request UI work with clearly labelled demo data or connected API data.

## Phase 3 – Orders and Prescription

- [x] Page 08: Prescription Submission.
- [x] Page 09: Order Confirmation.
- [x] Page 10: Track Order.
- [ ] Secure upload validation.
- [ ] Prescription status workflow.
- [ ] Order reference and status integration.
- [ ] Customer ownership checks.
- [ ] Order workflow tests.

Exit criteria: Order and prescription states are backend-driven; no automatic prescription approval or dispensing.

## Phase 4 – Shop Information

- [x] Page 11: About Us.
- [x] Page 12: Our Services.
- [x] Page 13: Gallery.
- [x] Page 14: Contact Us.
- [x] Page 15: Store Location.
- [ ] Configure actual business information.
- [ ] Test forms, map and contact links.

Exit criteria: Public shop information is complete without invented business details.

## Phase 5 – Customer Account

- [x] Page 16: Customer Login.
- [x] Page 17: Customer Registration.
- [x] Page 18: My Account.
- [x] Page 19: My Orders.
- [x] Page 20: FAQ.
- [ ] Authentication integration.
- [ ] Customer route protection.
- [ ] Server-side ownership checks.
- [ ] Account and order tests.

Exit criteria: Customers can securely access only their own account and order information.

## Phase 6 – Policy Pages

- [ ] Privacy Policy.
- [ ] Terms and Conditions.
- [ ] Refund and Cancellation Policy.
- [ ] Shipping and Delivery Policy.
- [ ] Medical Disclaimer.
- [ ] Connect all policy links in footer.
- [ ] Have business policies and legal wording reviewed as appropriate.

Exit criteria: All policy pages are accessible and use verified business-specific information.

## Phase 7 – Admin Dashboard

- [ ] Dashboard overview.
- [ ] Product management.
- [ ] Add/edit product.
- [ ] Category management.
- [ ] Inventory management.
- [ ] Order management.
- [ ] Order details.
- [ ] Prescription review queue.
- [ ] Customer management.
- [ ] Payment status management (no live gateway in initial scope).
- [ ] Offers management.
- [ ] Reviews moderation.
- [ ] Reports and analytics.
- [ ] Store settings.
- [ ] Role-based access tests.

Exit criteria: Admin operations are protected by backend authorization and sensitive actions are auditable.

## Phase 8 – Backend and Integration

- [ ] Express app and environment configuration.
- [ ] MongoDB connection.
- [ ] Mongoose models.
- [ ] Authentication APIs.
- [ ] Product/category APIs.
- [ ] Enquiry APIs.
- [ ] Customer profile/address APIs.
- [ ] Order request APIs.
- [ ] Private prescription upload and review APIs.
- [ ] Admin APIs.
- [ ] Validation and error middleware.
- [ ] Rate limiting and security headers.
- [ ] CORS allowlist.
- [ ] Frontend API integration.
- [ ] API tests.

## Phase 9 – Final Quality Assurance

- [ ] Verify all customer routes.
- [ ] Verify all policy routes.
- [ ] Verify all admin routes and permissions.
- [ ] Test search, filters and cart.
- [ ] Test checkout and order request.
- [ ] Test prescription upload and review permissions.
- [ ] Test authentication and customer data isolation.
- [ ] Test forms and error states.
- [ ] Test mobile, tablet and desktop.
- [ ] Run production build.
- [ ] Fix blocking console/build errors.
- [ ] Review accessibility basics.
- [ ] Review security configuration.
- [ ] Document remaining issues.

## Prompt Template for Each Task

```text
Read 01_PRD.md, 02_SYSTEM_ARCHITECTURE.md,
03_DEVELOPMENT_RULES.md, 04_DESIGN_SYSTEM.md,
05_PROJECT_TASKS.md and 06_PROJECT_MEMORY.md.

Inspect the existing project before editing.
Implement only the requested task.
Preserve existing working code and visual design.
Do not modify unrelated files.
Reuse existing components and design tokens.
Run relevant checks and report exact files changed,
commands run, test results and remaining issues.
```

## Progress Rule

Update 06_PROJECT_MEMORY.md after each completed phase or meaningful architectural decision. Do not mark a task complete unless it has been implemented and checked.
