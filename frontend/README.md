# PorscheHub frontend

React 18, Vite, Tailwind CSS 4, React Router, Lenis (smooth scroll).

```cmd
npm install
npm run dev      # http://localhost:5173, forwards /api to the backend
npm run build    # production build in dist/
```

Backend address in development: `vite.config.js` (default http://localhost:8081, override with `VITE_PROXY_TARGET`).
Backend address in production: set `VITE_API_URL` at build time.

Structure: `src/pages` (one file per page), `src/components` (shared pieces), `src/context` (theme, login, compare list), `src/lib` (API helper, formatting).
