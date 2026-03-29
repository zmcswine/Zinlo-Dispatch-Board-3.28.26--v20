import { useEffect } from 'react';
import Card from '../components/Card';
import { setPageTitle } from '../utils';

export default function Automation() {
  useEffect(() => setPageTitle('Automation'), []);

  return (
    <div className="page-grid">
      <Card title="Automation Center">
        <ul className="bullet-list">
          <li>Auto assign loads by driver availability.</li>
          <li>Send issue alerts when a delay flag is added.</li>
          <li>Prepare status-triggered workflows for delivery completion.</li>
        </ul>
      </Card>
      <Card title="Next Automations">
        <p>Ready to connect to real-time data and external services like messaging or compliance workflows.</p>
      </Card>
    </div>
  );
}
