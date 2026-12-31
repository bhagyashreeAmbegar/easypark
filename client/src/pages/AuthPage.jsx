import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { api } from '../api/client';
import { useAuth } from '../context/Auth';
export default function AuthPage({ mode }) {
  const { user, signIn } = useAuth();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const isNew = mode === 'register';
  if (user) return <Navigate to="/" />;
  async function submit(e) {
    e.preventDefault(); setBusy(true); setError('');
    try { signIn(await api(`/auth/${mode}`, 'POST', Object.fromEntries(new FormData(e.target)))); }
    catch (err) { setError(err.message); setBusy(false); }
  }
  return (
    <form onSubmit={submit} className="panel">
      <h1>{isNew ? 'Create account' : 'Log in'}</h1>
      {isNew && <label>Name<input name="name" required /></label>}
      <label>Email<input name="email" type="email" required /></label>
      <label>Password<input name="password" type="password" minLength={isNew ? 8 : 1} required /></label>
      {error && <p className="error" role="alert">{error}</p>}
      <button disabled={busy}>{isNew ? 'Create account' : 'Log in'}</button>
      <Link to={isNew ? '/login' : '/register'}>{isNew ? 'I have an account' : 'Create an account'}</Link>
    </form>
  );
}
