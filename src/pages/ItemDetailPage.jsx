import { useParams, Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import useDocumentTitle from '../hooks/useDocumentTitle';

export default function ItemDetailPage() {
  const { id } = useParams();
  useDocumentTitle(`Item ${id} Details`);

  // Fetch the specific item based on the ID in the URL
  const { data: item, loading, error } = useFetch(`https://jsonplaceholder.typicode.com/posts/${id}`);

  return (
    <div>
      <Link to="/dashboard">← Back to Dashboard</Link>
      <h2 style={{ marginTop: '20px' }}>Item Detail View</h2>
      
      {loading && <p>Loading item details...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      
      {item && (
        <div style={{ padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '8px', color: '#333' }}>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
          <small>Item ID: {item.id} | User ID: {item.userId}</small>
        </div>
      )}
    </div>
  );
}
