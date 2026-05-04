
import { useAuth } from '../contexts/AuthContext';

export default function UserProfile() {
  const { user } = useAuth();

  return (
    <div style={{ padding: '15px', border: '2px dashed #888', margin: '10px 0' }}>
      {user ? (
        <h3>Welcome back, {user.name}! 👋</h3>
      ) : (
        <h3>Please log in to see your profile. 🔒</h3>
      )}
    </div>
  );
}