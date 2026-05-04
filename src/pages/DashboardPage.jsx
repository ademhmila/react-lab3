import { Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { useAuth } from '../contexts/AuthContext';

export default function DashboardPage() {
  const { user } = useAuth();
  useDocumentTitle('Dashboard');

  // Fetch a list of posts
  const { data: posts, loading, error } = useFetch('https://jsonplaceholder.typicode.com/posts');

  return (
    <div>
      <h2>Welcome to your Dashboard, {user?.name}!</h2>
      <p>Here are your latest items:</p>
      
      {loading && <p>Loading items...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      
      {/* Display only the first 10 items for brevity */}
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {posts && posts.slice(0, 10).map((post) => (
          <li key={post.id} style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>
            <Link to={`/dashboard/items/${post.id}`} style={{ textDecoration: 'none', color: '#007bff' }}>
              <strong>{post.title}</strong>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
