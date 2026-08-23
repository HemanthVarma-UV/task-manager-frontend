// Entra ID (Azure AD) + API configuration for the SPA.
// All values come from the VITE_ environment variables (see .env.example).

export const msalConfig = {
  auth: {
    clientId: import.meta.env.VITE_AAD_CLIENT_ID,
    authority: `https://login.microsoftonline.com/${import.meta.env.VITE_AAD_TENANT_ID}`,
    // window.location.origin works for both localhost:5173 (dev) and the
    // deployed Static Web App URL — just register BOTH as redirect URIs.
    redirectUri: window.location.origin,
    postLogoutRedirectUri: window.location.origin,
    navigateToLoginRequestUrl: false,
  },
  cache: {
    cacheLocation: 'sessionStorage',
    storeAuthStateInCookie: false,
  },
};

// Scopes requested at sign-in. The API scope must be exposed on the app
// registration and consented for this client.
export const loginRequest = {
  scopes: [import.meta.env.VITE_API_SCOPE],
};

export const apiConfig = {
  baseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001',
  scope: import.meta.env.VITE_API_SCOPE,
};
