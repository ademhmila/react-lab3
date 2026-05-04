import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function FakeLoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate(); // Get the navigate function

  const handleLogin = () => {
    // 1. Log the user in via context
    login(); 
    
    // 2. Programmatically redirect them to the profile page!
    navigate('/profile'); 
  };

  return (
    <div>
      <h2>Login Page</h2>
      <p>Click the button below to log in. You will be automatically redirected to your profile!</p>
      <button 
        onClick={handleLogin} 
        style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}
      >
        Log In
      </button>
    </div>
  );
}
