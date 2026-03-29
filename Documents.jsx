import { useEffect } from 'react';
import Card from '../components/Card';
import { loads } from '../mockData';
import { setPageTitle } from '../utils';

export default function Dispatch() {
  useEffect(() => setPageTitle('Dispatch'), []);

  return (
    <div className="page-grid">
      <Card title="Dispatch Board">
        <table className="table">
          <thead>
            <tr>
              <th>Load ID</th><th>Broker</th><th>Driver</th><th>Pickup</th><th>Delivery</th><th>Status</th>
            </tr>
          </thead>
          <tbody>
            {loads.map((load) => (
              <tr key={load.id}>
                <td>{load.id}</td>
                <td>{load.broker}</td>
                <td>{load.driver}</td>
                <td>{load.pickup}</td>
                <td>{load.delivery}</td>
                <td>{load.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <Card title="Dispatcher Notes">
        <ul className="bullet-list">
          <li>Create, assign, and monitor loads from one place.</li>
          <li>Use this page as the live board for operations staff.</li>
          <li>Ready for Firebase-backed data when you connect environment variables.</li>
        </ul>
      </Card>
    </div>
  );
}
