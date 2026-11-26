# NOIR — Professional Web Presentation

An interactive, standalone web presentation that showcases the NOIR eyewear e-commerce project as a complete professional design portfolio piece.

## Overview

This is a **separate project** from the main NOIR online store. It does not modify or depend on the store's source code — it is a self-contained interactive presentation built with the same design language.

## Sections

1. **Cover** (`/`) — cinematic first screen with the NOIR identity
2. **About the Project** (`/about`) — concept, stack, and scope
3. **Brand Style** (`/brand`) — color palette, typography, spacing, principles
4. **Homepage** (`/homepage`) — device mockups (desktop / tablet / mobile)
5. **Catalog** (`/catalog`) — filters, search, sorting showcase
6. **Product Page** (`/product`) — detail view with specs and add-to-bag
7. **Cart & Checkout** (`/cart-checkout`) — bag and 3-step demo checkout
8. **Wishlist & Account** (`/wishlist-account`) — favorites and dashboard
9. **Responsive** (`/responsive`) — breakpoint showcase
10. **Features** (`/features`) — complete functional feature list
11. **Final** (`/final`) — closing screen with links

## Tech Stack

- React 18
- TypeScript
- Vite 5
- Tailwind CSS v3
- React Router v6
- Lucide React

## Development

```bash
cd noir-presentation
npm install
npm run dev
```

The dev server runs at `http://localhost:5173/noir-presentation/`.

## Production Build

```bash
npm run build
```

Output is generated in `dist/`.

## Preview Production Build

```bash
npm run preview
```

## Deploy to GitHub Pages

This project is configured with `base: '/noir-presentation/'` in `vite.config.ts` and includes a GitHub Actions workflow (`.github/workflows/pages.yml`).

### Automatic deployment

1. Create a GitHub repository (e.g. `noir-presentation`).
2. Push this folder's contents to the `main` branch.
3. In the repository settings → Pages → Source, select **GitHub Actions**.
4. Every push to `main` triggers a build and deploy.

The site will be available at:

```
https://<username>.github.io/noir-presentation/
```

### Manual deployment

```bash
npm run build
# then upload the dist/ folder to any static host
```

## Routes

| Route | Section |
|-------|---------|
| `/` | Cover |
| `/about` | About the Project |
| `/brand` | Brand Style |
| `/homepage` | Homepage showcase |
| `/catalog` | Catalog showcase |
| `/product` | Product page showcase |
| `/cart-checkout` | Cart & Checkout |
| `/wishlist-account` | Wishlist & Account |
| `/responsive` | Responsive |
| `/features` | Features |
| `/final` | Final screen |

## Notes

- Dark Premium aesthetic preserved from the main NOIR project.
- All navigation, buttons, and route transitions are functional.
- Fully responsive: 375px / 390px / 768px / 1024px / 1440px.
- This presentation is a portfolio piece — it does not process payments or store real user data.
