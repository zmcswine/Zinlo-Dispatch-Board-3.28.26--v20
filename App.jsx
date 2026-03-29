export const kpis = [
  { label: 'Active Loads', value: '18' },
  { label: 'Revenue This Week', value: '$24,860' },
  { label: 'On-Time Delivery', value: '96%' },
  { label: 'Active Drivers', value: '11' }
];

export const loads = [
  { id: 'LD-1001', broker: 'TQL', pickup: 'Atlanta, GA', delivery: 'Dallas, TX', driver: 'Andre', status: 'In Transit', rate: 2850 },
  { id: 'LD-1002', broker: 'Echo', pickup: 'Charlotte, NC', delivery: 'Nashville, TN', driver: 'Maya', status: 'Booked', rate: 1950 },
  { id: 'LD-1003', broker: 'CH Robinson', pickup: 'Birmingham, AL', delivery: 'Memphis, TN', driver: 'Devon', status: 'Delivered', rate: 1640 }
];

export const drivers = [
  { name: 'Andre Roberts', truck: 'T-12', location: 'Dallas, TX', hos: '6h', status: 'Running' },
  { name: 'Maya Johnson', truck: 'T-07', location: 'Charlotte, NC', hos: '9h', status: 'Available' },
  { name: 'Devon Blake', truck: 'T-03', location: 'Memphis, TN', hos: 'Off Duty', status: 'Completed' }
];

export const alerts = [
  { title: 'Brake service follow-up', priority: 'High', detail: 'Trailer inspection due before next dispatch.' },
  { title: 'Rate confirmation missing POD', priority: 'Medium', detail: 'Upload final signed delivery doc for LD-1003.' },
  { title: 'Driver renewal', priority: 'Low', detail: 'Medical card update needed next month.' }
];

export const planCards = [
  {
    name: 'Starter',
    price: '$49/mo',
    description: 'Best for owner-operators and small fleets.',
    features: ['7-day free trial', 'Dispatch board', 'Up to 3 drivers', 'Basic revenue view']
  },
  {
    name: 'Pro',
    price: '$149/mo',
    description: 'Best for growing fleets and dispatch teams.',
    features: ['7-day free trial', 'Unlimited loads', 'Unlimited drivers', 'Financial dashboard', 'Alerts']
  },
  {
    name: 'Enterprise',
    price: '$299/mo',
    description: 'Best for high-volume operations.',
    features: ['7-day guided trial', 'Automation center', 'Advanced analytics', 'Priority support']
  }
];
