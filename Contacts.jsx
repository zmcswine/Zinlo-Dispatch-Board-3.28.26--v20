import { useEffect } from 'react';
import Card from '../components/Card';
import { drivers } from '../mockData';
import { setPageTitle } from '../utils';

export default function Drivers() {
  useEffect(() => setPageTitle('Drivers'), []);

  return (
    <div className="page-grid">
      <Card title="Driver & Equipment">
        <table className="table">
          <thead>
            <tr>
              <th>Driver</th><th>Truck</th><th>Location</th><th>HOS</th><th>Status</th>
            </tr>
          </thead>
          <tbody>
            {drivers.map((driver) => (
              <tr key={driver.name}>
                <td>{driver.name}</td>
                <td>{driver.truck}</td>
                <td>{driver.location}</td>
                <td>{driver.hos}</td>
                <td>{driver.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <Card title="Driver Mobile Workflow">
        <ul className="bullet-list">
          <li>View assigned loads.</li>
          <li>Accept or reject dispatches.</li>
          <li>Update arrival, loaded, and delivered statuses.</li>
        </ul>
      </Card>
    </div>
  );
}
