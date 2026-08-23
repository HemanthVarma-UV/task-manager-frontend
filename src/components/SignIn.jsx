import { useMsal } from '@azure/msal-react';
import { loginRequest } from '../authConfig';

export default function SignIn() {
  const { instance } = useMsal();

  return (
    <div className="card signin-card">
      <div className="signin-icon" aria-hidden="true">🔐</div>
      <h2>Welcome to Azure Tasks</h2>
      <p>
        Sign in with your Microsoft Entra ID (Azure AD) work or school account to
        manage tasks. Your token is validated by the backend API.
      </p>
      <button
        type="button"
        className="btn btn-primary btn-lg"
        onClick={() => instance.loginRedirect(loginRequest)}
      >
        Sign in with Microsoft
      </button>
    </div>
  );
}
