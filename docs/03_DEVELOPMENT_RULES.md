# MediCare – Development Rules

These rules apply to all AI-assisted and manual changes in this repository.

## 1. Inspect Before Editing

- Read the existing project structure before making changes.
- Inspect relevant components, routes, styles, package scripts and dependencies.
- Identify the exact files needed for the requested task.
- Do not assume a file or component exists.
- If requirements conflict with existing implementation, explain the conflict before making broad changes.

## 2. Preserve Existing Work

- Do not recreate the project.
- Do not delete or rename unrelated files.
- Do not rewrite working components without a clear reason.
- Do not change unrelated routes, styles or business logic.
- Keep changes scoped to the requested page or feature.
- Preserve existing component APIs unless a change is necessary and documented.

## 3. React Rules

- Use functional components and hooks.
- Keep components focused and reusable.
- Use stable keys when rendering lists.
- Avoid unnecessary state and duplicated derived state.
- Keep page-specific state local.
- Use shared Context only for genuinely shared state.
- Do not place complex business logic directly inside JSX.
- Handle loading, empty, error and success states.

## 4. File and Naming Conventions

- React components: PascalCase, e.g. ProductCard.jsx.
- Hooks: use prefix, e.g. useCart.js.
- Utility functions: camelCase.
- CSS/Tailwind classes should remain consistent with the design system.
- Keep files in the existing project convention; do not force a new structure.

## 5. Routing Rules

- Use the existing React Router setup.
- Use clear, stable route paths.
- Handle unknown routes with a Not Found page.
- Preserve query parameters required for search and filters.
- Protect customer and admin pages appropriately.
- Frontend route guards do not replace backend authorization.

## 6. Styling Rules

- Use design tokens from 04_DESIGN_SYSTEM.md.
- Reuse existing layout and UI components.
- Avoid arbitrary colors and inconsistent spacing.
- Do not add global CSS that unintentionally affects other pages.
- Ensure keyboard focus and readable contrast.
- Test at mobile, tablet and desktop widths.
- Prevent horizontal overflow.

## 7. Data and API Rules

- Keep API calls in service modules.
- Use the configured Axios client.
- Validate inputs on both client and server.
- Treat backend responses as untrusted input.
- Do not hardcode secrets, credentials, customer data or real shop details.
- Do not use fake data as if it were live.
- Clearly label demo products, reviews, stock and orders.
- Do not silently hide API errors by substituting demo content.

## 8. Authentication and Authorization

- Never store plaintext passwords.
- Never hardcode admin credentials.
- Enforce roles and resource ownership on the backend.
- Customers may access only their own account, addresses, prescriptions and orders.
- Restrict admin features to authorized roles.
- Do not expose tokens or sensitive data in logs or UI.

## 9. Pharmacy Workflow Rules

- Do not provide diagnosis or personalized medicine recommendations.
- Do not automatically approve prescriptions.
- Do not automatically dispense prescription-only medicines.
- Keep prescription documents private.
- Restrict prescription review to authorized staff.
- Treat checkout as an order request until the shop confirms it.
- Do not claim the business is legally authorized for online sale or delivery unless verified by the business and qualified advisers.
- Keep product, stock, pricing, delivery and policy details configurable.

## 10. Forms and Accessibility

- Every field must have a visible or programmatic label.
- Show clear validation messages.
- Do not rely on color alone to communicate status.
- Support keyboard interaction.
- Provide descriptive button labels.
- Add useful alt text to meaningful images.
- Confirm destructive actions.

## 11. Dependency Rules

- Reuse installed packages where possible.
- Do not install a new dependency for a trivial feature.
- If a dependency is necessary, explain why and use a compatible version.
- Do not replace the existing build tool or styling system without approval.

## 12. Testing Rules

After each task:

- Run the relevant build or test command.
- Check browser console errors.
- Verify the requested page.
- Verify affected navigation and interactions.
- Check mobile and desktop layouts.
- Report what was tested and what remains untested.

Never claim tests passed unless they were run.

## 13. AI Task Completion Report

At the end of each coding task, report:

1. Summary of implementation.
2. Files created.
3. Files modified.
4. Dependencies added, if any.
5. Commands run.
6. Tests actually performed and results.
7. Known limitations or remaining work.

## 14. Standard Instruction for AI Coding Tools

Before editing, inspect the existing project. Implement only the requested task. Preserve existing design, routes and working functionality. Do not modify unrelated files. Reuse components and design tokens. Test the change and report exact files and results.
