# TOPIQ Talent Test Website

A responsive React/Vite website presenting the TOPIQ Talent Test as one continuous,
seven-section homepage. The legacy page URLs remain available and redirect to their matching
homepage sections.

## Technology

- React and Vite
- React Router
- Tailwind CSS with shared CSS design tokens
- Framer Motion
- Lucide React
- Prettier

## Project structure

```text
src/
├── app/                 App shell and route configuration
├── assets/              Logo and section images
├── components/
│   ├── common/          Logo and language selector
│   ├── forms/           Contact form and validation
│   └── layout/          Header and footer
├── config/              Contact, navigation and site configuration
├── constants/           Route paths and homepage section IDs
├── context/             Language state and translations
├── hooks/               Scrolling, active-section and outside-click logic
├── pages/
│   ├── Home/            Homepage and its seven section folders
│   └── NotFound/        Fallback page
├── services/            Contact enquiry preparation
├── styles/              Global CSS and design variables
├── utils/               Shared validation helpers
└── main.jsx             Application entry point
```

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
npm run format
npm run format:check
```

## Common editing locations

- Global colours, fonts, radii and shadows: `src/styles/variables.css`
- Global and responsive styles: `src/styles/globals.css`
- TOPIQ logo: `src/assets/logo/topiq-logo.png`
- Section imagery: `src/assets/images/<section>/`
- Homepage section order: `src/pages/Home/HomePage.jsx`
- Homepage section content: `src/pages/Home/sections/<SectionName>/`
- English, Marathi and Hindi translations: `src/context/LanguageContext.jsx`
- Contact details: `src/config/contact.js`
- Why TOPIQ links: `src/config/navigation.js`
- Route paths: `src/constants/routes.js`
- Section anchor IDs: `src/constants/sectionIds.js`

## Adding content

To add a page, create its folder under `src/pages/`, export it from `index.js`, add the path to
`src/constants/routes.js`, and register it in `src/app/router.jsx`.

To add a homepage section, create a named folder under `src/pages/Home/sections/`, add its ID to
`src/constants/sectionIds.js`, add it to `src/config/navigation.js`, and render it in
`src/pages/Home/HomePage.jsx`.

Smooth scrolling is handled by `useScrollToSection`. Active navigation state is managed by
`useActiveSection` using `IntersectionObserver`.

## Deployment

The project includes `vercel.json` and `public/_redirects` for SPA fallback routing. Run
`npm run build` and deploy the generated `dist` directory to Vercel, Netlify, or another static
hosting provider.
