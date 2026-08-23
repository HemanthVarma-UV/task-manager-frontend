// Hardcoded Azure configuration for local/static deployment.
const AAD_CLIENT_ID = 'e8dfcb93-1639-4cf9-8d56-e22ee6955b21';
const AAD_TENANT_ID = '5e53e527-bcbc-421e-a5fa-62eb287ad797';
const API_SCOPE = 'api://e8dfcb93-1639-4cf9-8d56-e22ee6955b21/access_as_user';
const API_BASE_URL = 'https://omsaibackend-dge0g2c5dadtc2ds.newzealandnorth-01.azurewebsites.net';

export const msalConfig = {
  auth: {
    clientId: AAD_CLIENT_ID,
    authority: `https://login.microsoftonline.com/${AAD_TENANT_ID}`,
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
