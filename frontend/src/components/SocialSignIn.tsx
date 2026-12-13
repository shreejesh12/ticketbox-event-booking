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
      <div className="grid gap-3 sm:grid-cols-2">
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
          <button type="button" className="btn-outline w-full justify-center text-xs" disabled>
            Google · configure client ID
          </button>
        )}
        <button
          type="button"
          className="btn-outline w-full justify-center"
          onClick={() => void signInWithMicrosoft()}
          disabled={!msal || busy}
          title={!msal ? 'Set the Microsoft client ID and tenant ID in frontend/.env' : undefined}
        >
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
      {error ? <p role="alert" className="rounded-xl bg-danger-500/10 px-3 py-2 text-xs text-danger-500">{error}</p> : null}
    </div>
  );
}
