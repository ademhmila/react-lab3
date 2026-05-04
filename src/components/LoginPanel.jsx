import { useAuth } from '../contexts/AuthContext';

export default function LoginPanel() {
  const { user, login, logout } = useAuth();

  return (
    <div style={{ margin: '10px 0' }}>
      {user ? (
        <button onClick={logout} style={{ padding: '8px' }}>Logout</button>
      ) : (
        <button onClick={login} style={{ padding: '8px' }}>Login</button>
      )}
    </div>
  );
}
