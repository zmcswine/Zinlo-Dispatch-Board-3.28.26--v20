import { useEffect } from 'react';
import Card from '../components/Card';
import { setPageTitle } from '../utils';

export default function Contacts() {
  useEffect(() => setPageTitle('Contacts'), []);
  return (
    <div className="page-grid">
      <Card title="Contacts">
        <p>Maintain shippers, brokers, customers, and internal team contacts.</p>
      </Card>
    </div>
  );
}
