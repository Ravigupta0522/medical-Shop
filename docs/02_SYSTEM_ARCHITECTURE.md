# MediCare – System Architecture

## 1. Architecture Overview

MediCare uses a separated frontend/backend architecture:

- Frontend: React + Vite, JavaScript, Tailwind CSS.
- Routing: React Router DOM.
- Icons: Lucide React.
- Animation: Framer Motion where it improves usability.
- State: React Context API for shared cart and authentication state; local component state for page-only interactions.
- HTTP: Axios through a centralized API client.
- Backend: Node.js + Express.js.
- Database: MongoDB with Mongoose.
- Authentication: JWT-based authentication with secure password hashing and role-based authorization.

The frontend must never be treated as the security boundary. Authorization, validation and sensitive workflows must be enforced by the backend.

## 2. Suggested Repository Structure

```text
medicare/
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       │   ├── common/
│       │   ├── layout/
│       │   ├── products/
│       │   └── forms/
│       ├── pages/
│       │   ├── customer/
│       │   ├── products/
│       │   ├── orders/
│       │   ├── account/
│       │   └── policies/
│       ├── admin/
│       │   ├── components/
│       │   └── pages/
│       ├── context/
│       ├── hooks/
│       ├── routes/
│       ├── services/
│       ├── data/
│       ├── utils/
│       ├── App.jsx
│       └── main.jsx
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── validators/
│   │   ├── utils/
│   │   └── app.js
│   ├── uploads/
│   └── server.js
├── docs/
│   ├── 01_PRD.md
│   ├── 02_SYSTEM_ARCHITECTURE.md
│   ├── 03_DEVELOPMENT_RULES.md
│   ├── 04_DESIGN_SYSTEM.md
│   ├── 05_PROJECT_TASKS.md
│   └── 06_PROJECT_MEMORY.md
└── README.md
```

If the existing repository already uses a different structure, inspect it and preserve it. Do not move or recreate files merely to match this example.

## 3. Frontend Architecture

### Shared layout

- Header: top information bar, navigation, search/account/cart actions and mobile menu.
- Footer: quick links, support links, contact information and policy links.
- PageLayout: shared page shell.
- Breadcrumbs: page hierarchy.
- ProtectedRoute: frontend convenience guard only; backend authorization remains mandatory.

### Shared components

- ProductCard
- CategoryCard
- SearchBar
- SectionTitle
- FormField
- StatusBadge
- LoadingState
- ErrorState
- EmptyState
- ConfirmDialog
- Toast or notification component

### State boundaries

- Cart context: cart items and derived totals.
- Auth context: current authenticated user and authentication state.
- Store context/config: public shop details if needed.
- Keep filters, accordion state and modal state local to the relevant page.

Do not duplicate state across multiple contexts without a clear need.

## 4. Backend Layers

- Routes: URL mapping and middleware composition.
- Controllers: HTTP request/response handling.
- Services: business rules and workflows.
- Models: database schemas.
- Validators: request body, params and query validation.
- Middleware: authentication, authorization, rate limiting and error handling.

Controllers should remain small. Put reusable business logic in services.

## 5. Suggested MongoDB Collections

### users
- name
- email (normalized, unique where present)
- mobile (normalized, unique where present)
- passwordHash
- role
- account status
- timestamps

### products
- name
- slug
- description
- manufacturer
- categoryId
- image references
- price fields where applicable
- stock/availability data
- prescriptionRequired
- active status
- timestamps

### categories
- name
- slug
- description
- image
- active status

### inventory
- productId
- quantity or stock status
- batch/expiry fields if maintained and operationally appropriate
- updatedBy
- timestamps

### orders
- reference
- customerId
- items snapshot
- address snapshot
- request status
- review/verification status where applicable
- fulfilment method
- status history
- timestamps

### prescriptions
- customerId
- related order reference when applicable
- private file storage key
- original filename and validated MIME metadata
- review status
- reviewedBy
- review notes
- timestamps

### addresses
- customerId
- address fields
- default flag
- timestamps

### reviews
- customerId
- productId or shop reference
- rating and text
- moderation status
- timestamps

### enquiries
- name
- contact details
- subject
- message
- status
- timestamps

Never store prescription documents as publicly accessible URLs. Avoid collecting data that the business does not need.

## 6. API Route Proposal

Prefix: /api/v1

### Public

- GET /products
- GET /products/:id
- GET /categories
- GET /store
- GET /faqs
- POST /enquiries

### Authentication

- POST /auth/register
- POST /auth/login
- POST /auth/logout (if session/token design supports it)
- GET /auth/me

### Customer

- GET /account
- PATCH /account
- GET /addresses
- POST /addresses
- PATCH /addresses/:id
- DELETE /addresses/:id
- POST /orders
- GET /orders
- GET /orders/:id
- POST /prescriptions
- GET /prescriptions/:id/status

### Admin / Authorized Staff

- GET /admin/dashboard
- CRUD routes for products and categories
- inventory management routes
- order management routes
- prescription review routes restricted to authorized pharmacy staff
- customer and enquiry management routes
- store settings routes

These are proposed routes; implement only after confirming the current project and access model. Validate all IDs and ownership on the server.

## 7. Order and Prescription Workflow

1. Customer submits an order request.
2. Backend validates customer, items and product configuration.
3. Backend creates a request with a unique reference and initial status.
4. If prescription review is required, the request remains pending review.
5. Authorized pharmacy staff review relevant prescription information.
6. Staff records an outcome and audit event.
7. Staff confirms, rejects or requests further information according to shop policy and applicable requirements.
8. Fulfilment status changes only when an authorized user records the change.
9. Customer sees only their own order status.

Never auto-approve prescriptions or auto-dispense prescription-only products.

## 8. Security Architecture

- Hash passwords using a suitable password-hashing library.
- Keep secrets in environment variables.
- Validate and normalize all inputs on the server.
- Apply rate limits to authentication and sensitive endpoints.
- Configure CORS for known frontend origins.
- Use Helmet and secure HTTP configuration.
- Enforce role and ownership checks on every protected endpoint.
- Restrict upload file type and size; inspect uploads and store them privately.
- Use secure cookie/session practices appropriate to the deployment.
- Avoid logging passwords, tokens, prescription contents or unnecessary personal data.
- Keep audit records for sensitive admin and prescription-review actions.

## 9. Environment Variables

Example names only:

```env
PORT=
MONGODB_URI=
JWT_SECRET=
CLIENT_ORIGIN=
UPLOAD_STORAGE_PATH=
```

Do not commit real .env files or secrets. Provide a .env.example containing blank or safe placeholder values.

## 10. Integration Principles

- Centralize Axios configuration and API error handling.
- Use environment-based API base URLs.
- Keep demo data clearly separated from production API data.
- Show loading, empty, error and success states.
- Never silently fall back to fake data after a production API failure.
- Document any endpoint that is not yet implemented.
