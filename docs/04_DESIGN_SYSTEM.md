# MediCare – Design System

## 1. Brand Direction

Brand: MediCare

Type: Local retail pharmacy

Visual personality: Trustworthy, modern, clean, premium, approachable and professional.

The interface should feel like a well-organized physical medical shop with a polished digital presence. Avoid generic marketplace styling.

## 2. Color Tokens

Use the following initial palette consistently:

| Token | Hex | Usage |
|---|---|---|
| Primary | #16845B | Primary actions, links, highlights |
| Primary Dark | #104D3B | Dark sections, hover states |
| Background | #F8FAF9 | Main page background |
| Surface | #FFFFFF | Cards, panels, forms |
| Accent | #E5F5ED | Soft highlights and selected states |
| Text | #202B27 | Main text |
| Muted Text | #68756F | Secondary text |
| Border | #E3EAE6 | Dividers and card borders |
| Success | #16845B | Successful states |
| Warning | #B7791F | Pending or warning states |
| Danger | #C0392B | Errors and destructive actions |

Do not use color alone to convey meaning; pair status colors with text or icons.

## 3. Typography

- Use a clean, highly readable sans-serif typeface.
- Suggested families: Inter or a similar available sans-serif.
- Use a consistent type scale.
- Body text should remain comfortable to read on mobile.
- Use clear heading hierarchy.
- Avoid excessively large headings and long all-caps text.

Suggested scale:

- Display: 48–56px desktop, responsive smaller on mobile.
- H1: 36–44px.
- H2: 28–32px.
- H3: 20–24px.
- Body: 15–16px.
- Small: 12–14px.

## 4. Layout and Spacing

- Use a centered content container with a sensible maximum width.
- Use a consistent spacing scale based on 4px increments.
- Give sections clear vertical separation.
- Align cards and section headings consistently.
- Avoid cramped layouts and excessive whitespace.
- Use responsive grids rather than fixed widths.

Suggested desktop container: approximately 1180–1280px, adjusted to existing project conventions.

## 5. Shape, Borders and Shadows

- Cards: medium rounded corners, approximately 12–18px.
- Buttons and inputs: consistent rounded corners.
- Use subtle borders and soft shadows.
- Avoid heavy shadows, excessive glassmorphism and decorative gradients.
- Keep hover effects restrained and consistent.

## 6. Buttons

### Primary

- Primary green background.
- White readable text.
- Clear hover, focus and disabled states.

### Secondary

- White or transparent surface.
- Primary-colored border/text.

### Text / Icon

- Use for low-emphasis actions.
- Provide accessible labels for icon-only controls.

Every visible button must have a real action or be visibly disabled with an explanation.

## 7. Forms

- Clear labels above inputs.
- Helpful placeholders, not substitutes for labels.
- Consistent field heights.
- Inline validation messages.
- Visible focus state.
- Clear required-field indicators.
- Responsive form columns.
- Do not clear valid user input unnecessarily after an error.

## 8. Product Cards

Each product card may display:

- Product image.
- Product name.
- Manufacturer or brand when known.
- Applicable price.
- Availability status based on real or clearly labelled demo data.
- Prescription-required indicator.
- View Details action.

Keep card heights and image ratios consistent. Do not imply a product is available when stock is unknown.

## 9. Header and Footer

### Header

- Optional slim top bar for shop hours and contact.
- Main navigation with logo, primary links, search, account and cart.
- Sticky behavior only if it does not obscure content.
- Mobile navigation must be keyboard accessible.

### Footer

- Shop introduction.
- Quick links.
- Customer support.
- Configured contact details.
- Social links only when real links are provided.
- Policy links and copyright.

## 10. Responsive Breakpoints

Follow Tailwind defaults unless the existing project defines its own:

- Small: below 640px.
- Medium: 640px and above.
- Large: 1024px and above.
- Extra large: 1280px and above.

Test narrow mobile widths, tablet portrait/landscape and desktop.

## 11. Imagery and Icons

- Use clean, relevant pharmacy and healthcare product imagery.
- Optimize image sizes and loading.
- Provide descriptive alt text.
- Use Lucide React icons consistently.
- Avoid mixing unrelated icon styles.
- Use actual shop photographs when supplied by the business.
- Clearly treat stock/demo imagery as illustrative.

## 12. Motion

- Use subtle transitions for hover, menus, accordions and page feedback.
- Avoid animation that delays essential actions.
- Respect reduced-motion preferences.
- Keep motion consistent across pages.

## 13. Accessibility

- Maintain readable contrast.
- Support keyboard navigation.
- Use semantic headings and landmarks.
- Associate labels with form fields.
- Provide focus indicators.
- Make dialogs and menus accessible.
- Do not rely on color alone for status.

## 14. Design Consistency Rule

Every new page must reuse the same brand colors, typography, spacing, buttons, cards, header, footer and interaction patterns. Do not invent a separate visual style for an individual page.
