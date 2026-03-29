import { useEffect } from 'react';
import Card from '../components/Card';
import { setPageTitle } from '../utils';

export default function Documents() {
  useEffect(() => setPageTitle('Documents'), []);
  return (
    <div className="page-grid">
      <Card title="Documents">
        <p>Store rate confirmations, PODs, invoices, and training materials in one place.</p>
      </Card>
    </div>
  );
}
