import useFetch from '../hooks/useFetch';

export default function PostViewer() {
  // Look how much cleaner this is!
  const { data: post, loading, error } = useFetch('https://jsonplaceholder.typicode.com/posts/1');

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '10px' }}>
      <h2>Post Viewer (using custom useFetch hook)</h2>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {post && (
        <div>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </div>
      )}
    </div>
  );
}
