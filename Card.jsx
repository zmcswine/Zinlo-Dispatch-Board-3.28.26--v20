:root {
  --bg: #06291f;
  --bg-soft: #0c3b2d;
  --panel: rgba(255, 255, 255, 0.06);
  --panel-strong: rgba(255, 255, 255, 0.09);
  --line: rgba(255, 255, 255, 0.12);
  --text: #eef9f2;
  --muted: #b9dcca;
  --accent: #39e58c;
  --accent-dark: #0b1f17;
}

* { box-sizing: border-box; }
html, body, #root { margin: 0; min-height: 100%; font-family: Arial, Helvetica, sans-serif; background: var(--bg); color: var(--text); }
a { color: inherit; text-decoration: none; }

.app-shell {
  display: grid;
  grid-template-columns: 280px 1fr;
  min-height: 100vh;
}

.sidebar {
  background: linear-gradient(180deg, #052319 0%, #082f23 100%);
  border-right: 1px solid var(--line);
  padding: 20px;
  position: sticky;
  top: 0;
  height: 100vh;
}

.brand-logo {
  width: 100%;
  max-width: 220px;
  display: block;
  margin: 0 auto 20px;
  border-radius: 18px;
  background: #06291f;
}

.nav {
  display: grid;
  gap: 10px;
}

.nav-link {
  padding: 12px 14px;
  border-radius: 14px;
  color: var(--muted);
  background: transparent;
  border: 1px solid transparent;
}

.nav-link.active, .nav-link:hover {
  color: var(--text);
  background: var(--panel);
  border-color: var(--line);
}

.content {
  padding: 24px;
}

.topbar {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: center;
  margin-bottom: 24px;
}

.eyebrow {
  margin: 0 0 6px;
  color: var(--accent);
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: .18em;
}

.top-title {
  margin: 0;
  font-size: 30px;
}

.top-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.page-grid {
  display: grid;
  gap: 20px;
}

.kpi-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.two-col, .pricing-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.pricing-grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.card {
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 22px;
  padding: 18px;
  box-shadow: 0 10px 30px rgba(0,0,0,.18);
}

.card.featured {
  border-color: rgba(57, 229, 140, 0.45);
  background: rgba(57, 229, 140, 0.10);
}

.card-title {
  margin: 0 0 14px;
  font-size: 20px;
}

.kpi-label { color: var(--muted); font-size: 14px; }
.kpi-value { font-size: 36px; margin-top: 10px; font-weight: 700; }
.plan-name { font-size: 24px; font-weight: 700; }
.plan-price { font-size: 36px; margin: 10px 0; font-weight: 700; }
.trial { color: var(--accent); margin: 10px 0; font-weight: 600; }

.table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}

.table th, .table td {
  padding: 12px 10px;
  border-bottom: 1px solid var(--line);
  text-align: left;
}

.status, .pill {
  display: inline-flex;
  align-items: center;
  background: rgba(57, 229, 140, 0.12);
  color: var(--accent);
  border: 1px solid rgba(57, 229, 140, 0.25);
  padding: 8px 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
}

.pill.small { padding: 6px 10px; font-size: 11px; }
.list { display: grid; gap: 12px; }
.list-item { padding: 14px; border-radius: 16px; background: var(--panel-strong); border: 1px solid var(--line); }
.list-head { display: flex; justify-content: space-between; gap: 10px; align-items: center; margin-bottom: 8px; }

.bullet-list {
  margin: 0;
  padding-left: 18px;
  color: var(--muted);
  line-height: 1.7;
}

.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 14px;
  padding: 12px 16px;
  border: 1px solid var(--line);
  cursor: pointer;
  font-weight: 700;
}

.button.primary {
  background: var(--accent);
  color: var(--accent-dark);
  border-color: transparent;
}

.button.secondary {
  background: transparent;
  color: var(--text);
}

.auth-shell {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 24px;
  background: radial-gradient(circle at top, #0c3b2d, #06291f 55%);
}

.auth-card {
  width: 100%;
  max-width: 520px;
  background: rgba(255,255,255,0.07);
  border: 1px solid var(--line);
  border-radius: 28px;
  padding: 28px;
  box-shadow: 0 18px 40px rgba(0,0,0,.25);
}

.auth-logo {
  width: 100%;
  max-width: 280px;
  display: block;
  margin: 0 auto 20px;
}

.auth-form {
  display: grid;
  gap: 12px;
  margin-top: 16px;
}

.auth-form input {
  width: 100%;
  padding: 14px 14px;
  border-radius: 14px;
  border: 1px solid var(--line);
  background: rgba(255,255,255,0.06);
  color: var(--text);
}

.auth-links {
  color: var(--muted);
  margin-top: 14px;
}

@media (max-width: 1000px) {
  .app-shell { grid-template-columns: 1fr; }
  .sidebar { position: static; height: auto; }
  .kpi-grid, .two-col, .pricing-grid { grid-template-columns: 1fr; }
  .topbar { flex-direction: column; align-items: flex-start; }
}
