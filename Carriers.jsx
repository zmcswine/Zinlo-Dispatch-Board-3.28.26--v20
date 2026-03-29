import { useEffect } from 'react';
import Card from '../components/Card';
import { planCards } from '../mockData';
import { setPageTitle } from '../utils';

export default function Billing() {
  useEffect(() => setPageTitle('Billing & Plans'), []);

  return (
    <div className="page-grid">
      <div className="pricing-grid">
        {planCards.map((plan) => (
          <Card key={plan.name} className={plan.name === 'Pro' ? 'featured' : ''}>
            <div className="plan-name">{plan.name}</div>
            <div className="plan-price">{plan.price}</div>
            <p>{plan.description}</p>
            <div className="trial">Includes 7-day free trial</div>
            <ul className="bullet-list">
              {plan.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
            <button className="button primary">Start Trial</button>
          </Card>
        ))}
      </div>
    </div>
  );
}
