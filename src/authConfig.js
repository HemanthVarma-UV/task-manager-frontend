// Hardcoded Azure configuration for local/static deployment.
const AAD_CLIENT_ID = 'e8dfcb93-1639-4cf9-8d56-e22ee6955b21';
const AAD_AUTHORITY = 'https://login.microsoftonline.com/common';
const API_SCOPE = 'api://e8dfcb93-1639-4cf9-8d56-e22ee6955b21/access_as_user';
const API_BASE_URL = 'http://localhost:3001';

export const msalConfig = {
  auth: {
    clientId: AAD_CLIENT_ID,
    // common supports work/school accounts and personal Microsoft accounts.
    authority: AAD_AUTHORITY,
    redirectUri: window.location.origin,
    postLogoutRedirectUri: window.location.origin,
    navigateToLoginRequestUrl: false,
  },
  cache: {
    cacheLocation: 'sessionStorage',
    storeAuthStateInCookie: false,
  },
};

export const loginRequest = {
  scopes: [API_SCOPE],
};

export const apiConfig = {
  baseUrl: API_BASE_URL,
  scope: API_SCOPE,
};
