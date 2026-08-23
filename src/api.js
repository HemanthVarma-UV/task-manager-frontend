import { InteractionRequiredAuthError } from '@azure/msal-browser';
import { apiConfig } from './authConfig';

/**
 * Get an access token for the API, silently if possible.
 * Falls back to a redirect if the user needs to sign in or re-consent.
 */
export async function getAccessToken(instance, account) {
  if (!account) {
    throw new Error('No signed-in account. Please sign in first.');
  }

  const request = { scopes: [apiConfig.scope], account };

  try {
    const response = await instance.acquireTokenSilent(request);
    return response.accessToken;
  } catch (error) {
    if (error instanceof InteractionRequiredAuthError) {
      await instance.acquireTokenRedirect(request);
      throw new Error('Redirecting to complete sign-in / consent…');
    }
    throw error;
  }
}

/**
 * Fetch a backend endpoint with the Bearer token attached.
 * @example await apiFetch('/api/tasks', instance, account)
 */
export async function apiFetch(path, { instance, account, method = 'GET', body } = {}) {
  const token = await getAccessToken(instance, account);

  const response = await fetch(`${apiConfig.baseUrl}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`${response.status} ${response.statusText} — ${text}`);
  }
  if (response.status === 204) return null;
  return response.json();
}
