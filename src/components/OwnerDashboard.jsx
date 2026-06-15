import React, { useMemo, useState } from 'react';
import { orders, team, shops, products, recoveries } from '../data/mockData.js';

const formatRs = (value) => `Rs ${value.toLocaleString('en-PK')}`;
const menu = ['Dashboard', 'Live Orders', 'Salesmen', 'Customers', 'Products', 'Recovery'];

export function OwnerDashboard() {
  const [active, setActive] = useState('Dashboard');
  const totalSales = useMemo(() => team.reduce((sum, person) => sum + person.sales, 0), []);
  const totalRecovery = useMemo(() => team.reduce((sum, person) => sum + person.recovery, 0), []);
  const totalOutstanding = useMemo(() => shops.reduce((sum, shop) => sum + shop.outstanding, 0), []);

  return (
    <section className="dashboard-shell">
      <aside className="sidebar">
        <div className="brand-box">
          <span>CF</span>
          <div>
            <strong>CosmoField</strong>
            <small>Owner Panel</small>
          </div>
        </div>
        <nav>
          {menu.map((item) => (
            <button key={item} className={active === item ? 'active' : ''} onClick={() => setActive(item)}>{item}</button>
          ))}
        </nav>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-topbar">
          <div>
            <span className="muted-small">Today Overview</span>
            <h2>{active}</h2>
          </div>
          <div className="top-actions">
            <button>Export Report</button>
            <button className="primary-dark">Add Order</button>
          </div>
        </header>

        {active === 'Dashboard' && (
          <>
            <div className="dashboard-metrics">
              <DashMetric title="Today Sales" value={formatRs(totalSales)} note="31 orders" />
              <DashMetric title="Today Recovery" value={formatRs(totalRecovery)} note="3 pending verification" />
              <DashMetric title="Outstanding" value={formatRs(totalOutstanding)} note="4 priority customers" />
              <DashMetric title="Active Salesmen" value={team.length} note="65 visits today" />
            </div>
            <div className="dashboard-grid">
              <Panel title="Live Field Activity">
                {team.map((person) => <ProgressRow key={person.name} person={person} />)}
              </Panel>
              <Panel title="Recent Orders">
                <OrdersTable compact />
              </Panel>
            </div>
          </>
        )}

        {active === 'Live Orders' && <Panel title="Orders From Field"><OrdersTable /></Panel>}
        {active === 'Salesmen' && <Panel title="Salesmen Performance"><SalesmenTable /></Panel>}
        {active === 'Customers' && <Panel title="Customers / Shops"><CustomersTable /></Panel>}
        {active === 'Products' && <Panel title="Products / SKU"><ProductsTable /></Panel>}
        {active === 'Recovery' && <Panel title="Recovery Report"><RecoveryTable /></Panel>}
      </main>
    </section>
  );
}

function DashMetric({ title, value, note }) {
  return (
    <div className="dash-metric">
      <span>{title}</span>
      <strong>{value}</strong>
      <small>{note}</small>
    </div>
  );
}

function Panel({ title, children }) {
  return (
    <section className="panel">
      <div className="panel-head">
        <h3>{title}</h3>
        <button>View details</button>
      </div>
      {children}
    </section>
  );
}

function ProgressRow({ person }) {
  const percentage = Math.min(Math.round((person.sales / person.target) * 100), 100);
  return (
    <div className="progress-row">
      <div className="card-row">
        <div>
          <strong>{person.name}</strong>
          <span>{person.route} • {person.visits} visits • {person.orders} orders</span>
        </div>
        <b>{percentage}%</b>
      </div>
      <div className="progress-track"><div style={{ width: `${percentage}%` }} /></div>
    </div>
  );
}

function OrdersTable({ compact = false }) {
  const rows = compact ? orders.slice(0, 3) : orders;
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr><th>Order</th><th>Salesman</th><th>Shop</th><th>Area</th><th>Amount</th><th>Status</th></tr>
        </thead>
        <tbody>
          {rows.map((order) => (
            <tr key={order.id}>
              <td>{order.id}<small>{order.time}</small></td>
              <td>{order.salesman}</td>
              <td>{order.shop}</td>
              <td>{order.area}</td>
              <td>{formatRs(order.amount)}</td>
              <td><span className="status-pill">{order.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SalesmenTable() {
  return (
    <div className="table-wrap">
      <table>
        <thead><tr><th>Name</th><th>Route</th><th>Visits</th><th>Orders</th><th>Recovery</th><th>Sales</th><th>Target</th></tr></thead>
        <tbody>
          {team.map((person) => (
            <tr key={person.name}>
              <td>{person.name}</td><td>{person.route}</td><td>{person.visits}</td><td>{person.orders}</td><td>{formatRs(person.recovery)}</td><td>{formatRs(person.sales)}</td><td>{formatRs(person.target)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CustomersTable() {
  return (
    <div className="table-wrap">
      <table>
        <thead><tr><th>Shop</th><th>Owner</th><th>Area</th><th>Phone</th><th>Outstanding</th><th>Last Order</th><th>Status</th></tr></thead>
        <tbody>
          {shops.map((shop) => (
            <tr key={shop.id}>
              <td>{shop.name}</td><td>{shop.owner}</td><td>{shop.area}</td><td>{shop.phone}</td><td>{formatRs(shop.outstanding)}</td><td>{shop.lastOrder}</td><td><span className="status-pill">{shop.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ProductsTable() {
  return (
    <div className="table-wrap">
      <table>
        <thead><tr><th>SKU</th><th>Product</th><th>Category</th><th>Stock</th><th>Price</th><th>Scheme</th></tr></thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.sku}</td><td>{product.name}</td><td>{product.category}</td><td>{product.stock}</td><td>{formatRs(product.price)}</td><td>{product.scheme}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function RecoveryTable() {
  return (
    <div className="table-wrap">
      <table>
        <thead><tr><th>ID</th><th>Shop</th><th>Salesman</th><th>Amount</th><th>Method</th><th>Status</th></tr></thead>
        <tbody>
          {recoveries.map((row) => (
            <tr key={row.id}>
              <td>{row.id}</td><td>{row.shop}</td><td>{row.salesman}</td><td>{formatRs(row.amount)}</td><td>{row.method}</td><td><span className="status-pill">{row.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
