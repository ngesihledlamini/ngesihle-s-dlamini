# Ngesihle Dlamini Portfolio

A vanilla JavaScript portfolio built with Vite. The project will be developed incrementally with Supabase providing authentication, PostgreSQL content, and storage for the private administrator experience.

## Development

```bash
npm install
npm run dev
```

The local development server is available at the URL printed by Vite, normally `http://localhost:5173`.

## Production build

```bash
npm run build
npm run preview
```

## Environment variables

Copy `.env.example` to `.env.local` when Supabase integration is introduced, then add the project URL and anonymous key. Never commit local environment files.

## Initial structure

- `index.html` — semantic browser entry document
- `src/main.js` — browser entry point and stylesheet bootstrap
- `src/app.js` — initial application render module
- `src/styles/` — global and future admin styles
- `src/pages/` — public portfolio pages
- `src/admin/` — private dashboard modules
- `src/components/` — shared UI components
- `src/services/` — external service integrations
- `src/data/` — content and data access modules
- `src/utils/` — shared utilities
