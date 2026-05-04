import { useParams, Link } from 'react-router-dom';

export default function UserDetailPage() {
  // useParams extracts the dynamic ':id' part of the URL
  const { id } = useParams();

  return (
    <div>
      <h2>User Detail View</h2>
      <p>Viewing information for <strong>User ID: {id}</strong></p>
      <Link to="/">← Back to Home</Link>
    </div>
  );
}
