# KlearKem company website

## What to build
- Replace the home-page placeholder with a customer-facing KlearKem website grounded in the supplied company profile.
- Present industrial and mining cleaning solutions, product categories, industries served, service support, and the company’s clean, clear, confident promise.
- Use quote requests as the initial primary action, pending the user’s choice, and do not invent contact details or unsupported claims.
- Create a distinctive, safety-conscious industrial visual identity with semantic design tokens and one original, relevant workplace image.
- Add page-specific search and social metadata and confirm the home page renders well at desktop and mobile sizes.

## Technical approach
- Keep the site on the existing TanStack Start home route and use its route-level `head()` metadata.
- Define colors, typography, and reusable visual treatments in `src/styles.css`; use existing project dependencies and semantic tokens.
- Keep the site static unless the user requests a real submission service; wire contact actions only to verified details.
- Record the initial page-structure decision in `AGENTS.md`.