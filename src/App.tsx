import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import Footer from './components/Footer';
import NavBar from './components/NavBar';
import ProtectedRoute from './components/ProtectedRoute';
import HoloSphereCanvas from './home/HoloSphereCanvas';
import AdminBlog from './pages/AdminBlog';
import Account from './pages/Account';
import AuthCallback from './pages/AuthCallback';
import BlogDetail from './pages/BlogDetail';
import BlogList from './pages/BlogList';
import Contact from './pages/Contact';
import Home from './pages/Home';
import AiServices from './pages/AiServices';
import Login from './pages/Login';
import Projects from './pages/Projects';
import Resume from './pages/Resume';
import Services from './pages/Services';
import { isAiHostname } from './lib/aiHost';
import { authApi } from './lib/api';
import type { User } from './lib/types';
import { useTheme } from './theme/ThemeProvider';
import './home/landing.css';

const tokenStorageKey = 'personal-site-token';
const userStorageKey = 'personal-site-user';
const motionQuery = '(prefers-reduced-motion: reduce)';

function useReducedMotion() {
  const [reduce, setReduce] = useState(() => window.matchMedia(motionQuery).matches);

  useEffect(() => {
    const media = window.matchMedia(motionQuery);
    const onChange = () => setReduce(media.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return reduce;
}

function readStoredUser(): User | null {
  const raw = localStorage.getItem(userStorageKey);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<User>;
    if (typeof parsed.id !== 'number' || typeof parsed.email !== 'string') return null;
    return {
      id: parsed.id,
      email: parsed.email,
      displayName: typeof parsed.displayName === 'string' ? parsed.displayName : parsed.email,
      role: parsed.role === 'admin' ? 'admin' : 'user',
      authProvider: parsed.authProvider ?? 'local',
    };
  } catch {
    return null;
  }
}

function AppRoutes() {
  const navigate = useNavigate();
  const location = useLocation();
  const onAiHost = isAiHostname(window.location.hostname);
  const isLanding = location.pathname === '/' && !onAiHost;
  const { theme } = useTheme();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(tokenStorageKey));
  const [user, setUser] = useState<User | null>(() => readStoredUser());

  const persistAuth = useCallback((newToken: string, newUser: User) => {
    localStorage.setItem(tokenStorageKey, newToken);
    localStorage.setItem(userStorageKey, JSON.stringify(newUser));
    setToken(newToken);
    setUser(newUser);
  }, []);

  const clearAuth = useCallback(() => {
    localStorage.removeItem(tokenStorageKey);
    localStorage.removeItem(userStorageKey);
    setToken(null);
    setUser(null);
  }, []);

  const authHandlers = useMemo(
    () => ({
      login: persistAuth,
      logout: clearAuth,
    }),
    [persistAuth, clearAuth],
  );

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    (async () => {
      try {
        const fresh = await authApi.getMe(token);
        if (!cancelled) {
          setUser(fresh);
          localStorage.setItem(userStorageKey, JSON.stringify(fresh));
        }
      } catch {
        if (!cancelled) {
          clearAuth();
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [token, clearAuth]);

  const onAuthSuccess = useCallback(
    (newToken: string, newUser: User) => {
      persistAuth(newToken, newUser);
      if (newUser.role === 'admin') {
        navigate('/admin/blog', { replace: true });
      } else {
        navigate('/account', { replace: true });
      }
    },
    [navigate, persistAuth],
  );

  return (
    <div className={isLanding ? 'app-shell app-shell-landing' : 'app-shell'}>
      <div
        className={isLanding ? 'site-holo-bg site-holo-bg-interactive' : 'site-holo-bg'}
        aria-hidden="true"
      >
        <HoloSphereCanvas interactive={isLanding} reduceMotion={reduceMotion} theme={theme} />
      </div>
      <div className="app-foreground">
        {isLanding ? null : <NavBar user={user} onLogout={authHandlers.logout} />}
        <main>
          <Routes>
            <Route path="/" element={onAiHost ? <AiServices /> : <Home />} />
            <Route path="/ai" element={<AiServices />} />
            <Route path="/blog" element={<BlogList />} />
            <Route path="/blog/:slug" element={<BlogDetail />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/services" element={<Services />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/contact" element={<Contact />} />
            <Route
              path="/login"
              element={
                token ? (
                  <Navigate to={user?.role === 'admin' ? '/admin/blog' : '/account'} replace />
                ) : (
                  <Login onAuthSuccess={onAuthSuccess} />
                )
              }
            />
            <Route path="/auth/callback" element={<AuthCallback onAuthSuccess={onAuthSuccess} />} />
            <Route
              path="/account"
              element={
                <ProtectedRoute token={token} user={user}>
                  {token && user ? (
                    <Account
                      token={token}
                      user={user}
                      onUserUpdate={(u) => {
                        setUser(u);
                        localStorage.setItem(userStorageKey, JSON.stringify(u));
                      }}
                      onTokenUpdate={(t) => {
                        localStorage.setItem(tokenStorageKey, t);
                        setToken(t);
                      }}
                      onLogout={authHandlers.logout}
                    />
                  ) : (
                    <Navigate to="/login" replace />
                  )}
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/blog"
              element={
                <ProtectedRoute token={token} user={user} requireAdmin>
                  <AdminBlog token={token ?? ''} onAuthError={authHandlers.logout} />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        {isLanding ? null : <Footer />}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <AppRoutes />
      <Analytics />
    </>
  );
}
