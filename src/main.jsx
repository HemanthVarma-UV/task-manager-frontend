import React from 'react';
import ReactDOM from 'react-dom/client';
import { PublicClientApplication, EventType } from '@azure/msal-browser';
import { MsalProvider } from '@azure/msal-react';
import App from './App';
import { msalConfig } from './authConfig';
import './styles.css';

// One MSAL instance for the whole app (auth code flow + PKCE).
const msalInstance = new PublicClientApplication(msalConfig);

// Keep the active account in sync after a successful sign-in.
msalInstance.addEventCallback((message) => {
  if (message.eventType === EventType.LOGIN_SUCCESS && message.payload?.account) {
    msalInstance.setActiveAccount(message.payload.account);
  }
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MsalProvider instance={msalInstance}>
      <App />
    </MsalProvider>
  </React.StrictMode>
);
