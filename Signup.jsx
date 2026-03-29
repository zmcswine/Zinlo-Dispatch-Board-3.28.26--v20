import { useEffect } from 'react';
import Card from '../components/Card';
import { setPageTitle } from '../utils';

export default function Carriers() {
  useEffect(() => setPageTitle('Carriers'), []);
  return (
    <div className="page-grid">
      <Card title="Carrier Tracking">
        <p>Track carrier relationships, equipment details, and onboarding status.</p>
      </Card>
    </div>
  );
}
