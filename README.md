# Azure Tasks — Frontend (React SPA)

React single-page app built with **Vite** and **MSAL** (`@azure/msal-react` /
`@azure/msal-browser`) for Entra ID authentication. It calls the Node.js API in
[`../backend`](../backend) with the user's access token.

## Structure

```
frontend/
├── index.html
├── vite.config.js
├── staticwebapp.config.json   # Static Web App routing/headers
├── .env.example
└── src/
    ├── main.jsx               # MSAL instance + provider
    ├── authConfig.js          # MSAL + API config from VITE_ env vars
    ├── api.js                 # token acquisition + authenticated fetch
    ├── App.jsx                # auth-aware shell
    ├── components/
    │   ├── SignIn.jsx
    │   └── TaskManager.jsx    # list/create/update/delete tasks
    └── styles.css
```

## Environment variables

See [`.env.example`](.env.example). Vite only exposes `VITE_*` variables to the
browser, and they are **baked in at build time**.

## Run locally

```bash
npm install
cp .env.example .env   # fill in client id, tenant id, scope, API URL
npm run dev            # http://localhost:5173
```

Make sure `http://localhost:5173` is a registered SPA redirect URI and the
backend allows it in `CORS_ORIGINS`.

## Build

```bash
npm run build   # outputs to dist/
```

## Deploy to Azure Static Web Apps

See the root README (Part 4). The essential bits:

- **App location**: `frontend`
- **Output location**: `dist`
- Set the `VITE_*` values as SWA **Application settings**.
- Add the deployed URL to the app registration's SPA redirect URIs.
