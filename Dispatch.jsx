import { Link, NavLink } from 'react-router-dom';

const links = [
  ['/', 'Dashboard'],
  ['/dispatch', 'Dispatch'],
  ['/drivers', 'Drivers'],
  ['/billing', 'Billing & Plans'],
  ['/automation', 'Automation'],
  ['/documents', 'Documents'],
  ['/contacts', 'Contacts'],
  ['/carriers', 'Carriers'],
  ['/tracking', 'Tracking'],
  ['/settings', 'Company Settings']
];

export default function Layout({ children }) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link className="brand" to="/">
          <img src="/logo.svg" alt="Zinfinite Logistics" className="brand-logo" />
        </Link>
        <nav className="nav">
          {links.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="content">
        <header className="topbar">
          <div>
            <p className="eyebrow">Operations Platform</p>
            <h1 className="top-title">Zinfinite Logistics</h1>
          </div>
          <div className="top-actions">
            <span className="pill">7-Day Trial Ready</span>
            <Link to="/login" className="button secondary">Login</Link>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
}
