import { Routes, Route, Link, Navigate } from 'react-router-dom';
import { useAuth } from './context/Auth';
import AuthPage from './pages/AuthPage';
import Lots from './pages/Lots';
import LotDetail from './pages/LotDetail';
import Bookings from './pages/Bookings';
import Admin from './pages/Admin';
export default function App() {
  const { user, loading, signOut } = useAuth();
  if (loading) return <main><p>Loading…</p></main>;
  const guard = (page) => (user ? page : <Navigate to="/login" />);
  return (
    <>
      <nav>
        <Link to="/"><b>EasyPark</b></Link>
        {user && <><Link to="/bookings">My bookings</Link>{user.role === 'admin' && <Link to="/admin">Manage lots</Link>}<button onClick={signOut}>Log out</button></>}
      </nav>
      <main>
        <Routes>
          <Route path="/login" element={<AuthPage key="l" mode="login" />} />
          <Route path="/register" element={<AuthPage key="r" mode="register" />} />
          <Route path="/" element={guard(<Lots />)} />
          <Route path="/lots/:id" element={guard(<LotDetail />)} />
          <Route path="/bookings" element={guard(<Bookings />)} />
          <Route path="/admin" element={guard(user?.role === 'admin' ? <Admin /> : <Navigate to="/" />)} />
          <Route path="*" element={<p>Page not found. <Link to="/">Go home</Link></p>} />
        </Routes>
      </main>
    </>
  );
}
