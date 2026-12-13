import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { api, getToken, setToken, type User } from '../lib/api';

interface AuthState {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string, remember?: boolean) => Promise<User>;
  register: (name: string, email: string, password: string) => Promise<User>;
  oauthLogin: (provider: 'google' | 'microsoft', credential: string) => Promise<User>;
  updateProfile: (input: { name: string; phone: string }) => Promise<User>;
  logout: () => void;
}

const AuthContext = createContext<AuthState | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function restore() {
      if (!getToken()) {
        setLoading(false);
        return;
      }

      try {
        const response = await api.me();
        if (!cancelled) {
          setUser(response.user);
        }
      } catch {
        setToken(null);
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void restore();

    return () => {
      cancelled = true;
    };
  }, []);

  const login = useCallback(async (email: string, password: string, remember = true) => {
    const response = await api.login({ email, password });
    setToken(response.token, remember);
    setUser(response.user);
    return response.user;
  }, []);

  const register = useCallback(async (name: string, email: string, password: string) => {
    const response = await api.register({ name, email, password });
    setToken(response.token);
    setUser(response.user);
    return response.user;
  }, []);

  const oauthLogin = useCallback(async (provider: 'google' | 'microsoft', credential: string) => {
    const response = provider === 'google'
      ? await api.googleSignIn(credential)
      : await api.microsoftSignIn(credential);
    setToken(response.token);
    setUser(response.user);
    return response.user;
  }, []);

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
  }, []);

  const updateProfile = useCallback(async (input: { name: string; phone: string }) => {
    const response = await api.updateProfile(input);
    setUser(response.user);
    return response.user;
  }, []);

  const value = useMemo<AuthState>(
    () => ({ user, loading, login, register, oauthLogin, updateProfile, logout }),
    [user, loading, login, register, oauthLogin, updateProfile, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthState {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }

  return context;
}
