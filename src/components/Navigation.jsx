import { Link } from 'react-router-dom';
import LoginPanel from './LoginPanel';
import ThemeToggleButton from './ThemeToggleButton';

export default function Navigation() {
  return (
    <nav style={{ display: 'flex', gap: '15px', alignItems: 'center', paddingBottom: '20px', borderBottom: '1px solid #ccc' }}>
      {/* Navigation Links */}
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/profile">Profile</Link>
      <Link to="/dashboard">Dashboard</Link> {/* NEW: Added Dashboard Link */}
      <Link to="/login">Login Page</Link>
      
      {/* Global Context Controls */}
      <div style={{ marginLeft: 'auto', display: 'flex', gap: '10px' }}>
        <ThemeToggleButton />
        <LoginPanel />
      </div>
    </nav>
  );
}