import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

export default function Chart() {
  const loading = false; // simulate loading state

  return (
    <div style={{ padding: '1rem' }}>
      {loading ? (
        <Skeleton height={300} />
      ) : (
        <div style={{ height: '300px', background: '#ddd' }}>
          📊 Chart Loaded
        </div>
      )}
    </div>
  );
}
