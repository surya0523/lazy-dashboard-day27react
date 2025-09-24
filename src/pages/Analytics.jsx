import { lazy, Suspense } from 'react';

const Chart = lazy(() => import('../components/Chart'));

export default function Analytics() {
  return (
    <main>
      <h2>Analytics</h2>
      <Suspense fallback={<div>Loading Chart...</div>}>
        <Chart />
      </Suspense>
    </main>
  );
}
