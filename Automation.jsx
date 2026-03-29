import { useEffect } from 'react';
import Card from '../components/Card';
import { alerts, kpis, loads } from '../mockData';
import { setPageTitle } from '../utils';

export default function Dashboard() {
  useEffect(() => setPageTitle('Dashboard'), []);

  return (
    <div className="page-grid">
      <div className="kpi-grid">
        {kpis.map((item) => (
          <Card key={item.label}>
            <div className="kpi-label">{item.label}</div>
            <div className="kpi-value">{item.value}</div>
          </Card>
        ))}
      </div>

      <div className="two-col">
        <Card title="Live Dispatch Overview">
          <table className="table">
            <thead>
              <tr>
                <th>Load</th><th>Pickup</th><th>Delivery</th><th>Status</th><th>Rate</th>
              </tr>
            </thead>
            <tbody>
              {loads.map((load) => (
                <tr key={load.id}>
                  <td>{load.id}</td>
                  <td>{load.pickup}</td>
                  <td>{load.delivery}</td>
                  <td><span className="status">{load.status}</span></td>
                  <td>${load.rate.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card title="Priority Alerts">
          <div className="list">
            {alerts.map((alert) => (
              <div key={alert.title} className="list-item">
                <div className="list-head">
                  <strong>{alert.title}</strong>
                  <span className="pill small">{alert.priority}</span>
                </div>
                <p>{alert.detail}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
