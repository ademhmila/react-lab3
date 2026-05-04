import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div>
      <h2>Home Page</h2>
      <p>Welcome to our SPA!</p>
      {/* Links for Exercise 3.2 */}
      <h3>Check out these users:</h3>
      <ul>
        <li><Link to="/users/1">User 1</Link></li>
        <li><Link to="/users/42">User 42</Link></li>
      </ul>
    </div>
  );
}
