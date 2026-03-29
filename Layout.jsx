import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Dispatch from './pages/Dispatch';
import Drivers from './pages/Drivers';
import Billing from './pages/Billing';
import Automation from './pages/Automation';
import Documents from './pages/Documents';
import Contacts from './pages/Contacts';
import Carriers from './pages/Carriers';
import Tracking from './pages/Tracking';
import Settings from './pages/Settings';
import Login from './pages/Login';
import Signup from './pages/Signup';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route
        path="*"
        element={
          <Layout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/dispatch" element={<Dispatch />} />
              <Route path="/drivers" element={<Drivers />} />
              <Route path="/billing" element={<Billing />} />
              <Route path="/automation" element={<Automation />} />
              <Route path="/documents" element={<Documents />} />
              <Route path="/contacts" element={<Contacts />} />
              <Route path="/carriers" element={<Carriers />} />
              <Route path="/tracking" element={<Tracking />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </Layout>
        }
      />
    </Routes>
  );
}
