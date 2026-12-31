import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../api/client';
const Ctx = createContext();
export const useAuth = () => useContext(Ctx);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(!!localStorage.getItem('token'));
  useEffect(() => {
    if (loading) api('/auth/me').then(setUser).catch(() => {}).finally(() => setLoading(false));
  }, []);
  const signIn = (data) => { localStorage.setItem('token', data.token); setUser(data.user); };
  const signOut = () => { localStorage.removeItem('token'); setUser(null); };
  return <Ctx.Provider value={{ user, loading, signIn, signOut }}>{children}</Ctx.Provider>;
}
