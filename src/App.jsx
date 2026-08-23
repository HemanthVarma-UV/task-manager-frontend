import {
  AuthenticatedTemplate,
  UnauthenticatedTemplate,
} from '@azure/msal-react';
import SignIn from './components/SignIn';
import TaskManager from './components/TaskManager';

export default function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>
          <span className="logo" aria-hidden="true">☁️</span> Azure Tasks
        </h1>
        <p className="subtitle">
          Node.js + React on Azure · Entra ID auth · Azure SQL · Application Insights
        </p>
      </header>

      <main className="app-main">
        <UnauthenticatedTemplate>
          <SignIn />
        </UnauthenticatedTemplate>
        <AuthenticatedTemplate>
          <TaskManager />
        </AuthenticatedTemplate>
      </main>

      <footer className="app-footer">
        Learning project — App Service + Static Web Apps + Azure SQL + App Insights
      </footer>
    </div>
  );
}
