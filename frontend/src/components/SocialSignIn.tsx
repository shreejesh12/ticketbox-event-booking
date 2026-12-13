import { useMemo, useState } from 'react';
import { GoogleLogin, GoogleOAuthProvider } from '@react-oauth/google';
import { PublicClientApplication } from '@azure/msal-browser';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authReturnTo } from '../lib/bookingGate';

const publicEnv = import.meta.env as ImportMetaEnv & {
  VITE_GOOGLE_CLIENT_ID?: string;
  VITE_MICROSOFT_CLIENT_ID?: string;
  VITE_MICROSOFT_TENANT_ID?: string;
};

const googleClientId = publicEnv.VITE_GOOGLE_CLIENT_ID ?? '';
const microsoftClientId = publicEnv.VITE_MICROSOFT_CLIENT_ID ?? '';
const microsoftTenantId = publicEnv.VITE_MICROSOFT_TENANT_ID ?? '';

export default function SocialSignIn() {
  const { oauthLogin } = useAuth();
  const navigate = useNavigate();
  const from = authReturnTo(useLocation().state);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const msal = useMemo(() => {
    if (!microsoftClientId || !microsoftTenantId) return null;
    return new PublicClientApplication({
      auth: {
        clientId: microsoftClientId,
        authority: `https://login.microsoftonline.com/${microsoftTenantId}`,
        redirectUri: window.location.origin,
      },
      cache: { cacheLocation: 'sessionStorage' },
    });
  }, []);

  async function completeSignIn(provider: 'google' | 'microsoft', credential: string) {
    setBusy(true);
    setError(null);
    try {
      await oauthLogin(provider, credential);
      navigate(from, { replace: true });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : `${provider} sign-in failed`);
    } finally {
      setBusy(false);
    }
  }

  async function signInWithMicrosoft() {
    if (!msal || busy) return;
    setBusy(true);
    setError(null);
    try {
      await msal.initialize();
      const result = await msal.loginPopup({ scopes: ['User.Read'], prompt: 'select_account' });
      if (!result.accessToken) throw new Error('Microsoft did not return an access token');
      await oauthLogin('microsoft', result.accessToken);
      navigate(from, { replace: true });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Microsoft sign-in failed');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt-5 space-y-3">
      <div className="relative flex items-center">
        <span className="h-px flex-1 bg-ink-200" />
        <span className="px-3 text-xs text-ink-400">or continue with</span>
        <span className="h-px flex-1 bg-ink-200" />
      </div>
<<<<<<< HEAD
      <div className="auth-social-row flex justify-center gap-3">
=======
      <div className="grid gap-3 sm:grid-cols-2">
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
        {googleClientId ? (
          <div className={busy ? 'pointer-events-none opacity-60' : 'flex justify-center'}>
            <GoogleOAuthProvider clientId={googleClientId}>
              <GoogleLogin
                onSuccess={(response) => {
                  if (response.credential) void completeSignIn('google', response.credential);
                  else setError('Google did not return a sign-in credential');
                }}
                onError={() => setError('Google sign-in could not be completed')}
                theme="outline"
                shape="rectangular"
                size="large"
                text="continue_with"
                width="280"
              />
            </GoogleOAuthProvider>
          </div>
        ) : (
<<<<<<< HEAD
          <button type="button" className="auth-social-btn" disabled aria-label="Google sign in unavailable" title="Unavailable">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5"><path fill="#4285F4" d="M21.6 12.23c0-.72-.06-1.42-.18-2.1H12v3.98h5.38a4.6 4.6 0 0 1-2 3.02v2.46h3.24c1.9-1.75 2.98-4.33 2.98-7.36Z"/><path fill="#34A853" d="M12 22c2.7 0 4.97-.9 6.62-2.41l-3.24-2.46c-.9.6-2.04.96-3.38.96-2.6 0-4.8-1.76-5.59-4.12H3.06v2.54A10 10 0 0 0 12 22Z"/><path fill="#FBBC05" d="M6.41 13.97a6 6 0 0 1 0-3.94V7.49H3.06a10 10 0 0 0 0 9.02l3.35-2.54Z"/><path fill="#EA4335" d="M12 5.91c1.47 0 2.79.5 3.82 1.5l2.86-2.86A9.57 9.57 0 0 0 12 2a10 10 0 0 0-8.94 5.49l3.35 2.54C7.2 7.67 9.4 5.91 12 5.91Z"/></svg>
=======
          <button type="button" className="btn-outline w-full justify-center text-xs" disabled>
            Google · configure client ID
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
          </button>
        )}
        <button
          type="button"
<<<<<<< HEAD
          className="auth-social-btn"
=======
          className="btn-outline w-full justify-center"
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
          onClick={() => void signInWithMicrosoft()}
          disabled={!msal || busy}
          title={!msal ? 'Set the Microsoft client ID and tenant ID in frontend/.env' : undefined}
        >
<<<<<<< HEAD
          <span aria-hidden="true" className="grid h-4 w-4 grid-cols-2 gap-0.5 grayscale">
            <i className="bg-ink-700" /><i className="bg-ink-500" />
            <i className="bg-ink-500" /><i className="bg-ink-700" />
          </span>
          {busy ? '…' : <span className="sr-only">Microsoft sign in</span>}
        </button>
        <button type="button" className="auth-social-btn" disabled aria-label="GitHub sign in unavailable" title="Unavailable">
          <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4 fill-current">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38l-.01-1.49c-2.23.48-2.7-.94-2.7-.94-.36-.92-.89-1.17-.89-1.17-.73-.5.05-.49.05-.49.8.06 1.22.82 1.22.82.71 1.21 1.87.86 2.33.66.07-.52.28-.86.51-1.06-1.78-.2-3.65-.89-3.65-3.96 0-.88.31-1.6.82-2.16-.08-.2-.36-1.02.08-2.13 0 0 .67-.22 2.2.82A7.65 7.65 0 0 1 8 4.33c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.11.16 1.93.08 2.13.51.56.82 1.28.82 2.16 0 3.08-1.87 3.75-3.66 3.95.29.25.54.74.54 1.5l-.01 2.22c0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
          </svg>
          <span className="sr-only">GitHub sign in</span>
        </button>
      </div>
=======
          <span aria-hidden="true" className="grid h-4 w-4 grid-cols-2 gap-0.5">
            <i className="bg-[#f25022]" /><i className="bg-[#7fba00]" />
            <i className="bg-[#00a4ef]" /><i className="bg-[#ffb900]" />
          </span>
          {busy ? 'Connecting…' : microsoftClientId && microsoftTenantId ? 'Microsoft' : 'Microsoft · configure'}
        </button>
      </div>
      {!googleClientId || !microsoftClientId || !microsoftTenantId ? (
        <p className="text-center text-[11px] leading-5 text-ink-400">
          Social sign-in becomes available after provider client IDs are set in the frontend and backend environment files.
        </p>
      ) : null}
>>>>>>> 8a71d5a277610e33a489937a4aaf5106d8fa51d3
      {error ? <p role="alert" className="rounded-xl bg-danger-500/10 px-3 py-2 text-xs text-danger-500">{error}</p> : null}
    </div>
  );
}
