import React, { useMemo, useState } from 'react';
import { salesman, shops, products, orders } from '../data/mockData.js';

const tabs = [
  { id: 'home', label: 'Home' },
  { id: 'shops', label: 'Shops' },
  { id: 'order', label: 'Order' },
  { id: 'recovery', label: 'Recovery' },
  { id: 'profile', label: 'Profile' },
];

const formatRs = (value) => `Rs ${value.toLocaleString('en-PK')}`;

export function SalesmanApp() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedShop, setSelectedShop] = useState(shops[0]);
  const [cart, setCart] = useState([]);
  const [query, setQuery] = useState('');
  const [area, setArea] = useState('All');

  const filteredShops = shops.filter((shop) => {
    const matchesSearch = shop.name.toLowerCase().includes(query.toLowerCase()) || shop.area.toLowerCase().includes(query.toLowerCase());
    const matchesArea = area === 'All' || shop.area === area;
    return matchesSearch && matchesArea;
  });

  const cartTotal = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.qty, 0), [cart]);

  const addProduct = (product) => {
    setCart((current) => {
      const exists = current.find((item) => item.id === product.id);
      if (exists) return current.map((item) => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      return [...current, { ...product, qty: 1 }];
    });
  };

  const resetCart = () => setCart([]);

  return (
    <section className="demo-stage mobile-stage">
      <div className="phone-frame">
        <div className="phone-status"><span>9:41</span><span>● ● ●</span></div>
        <div className="mobile-app">
          <header className="mobile-header">
            <div>
              <span className="muted-small">Cosmetics Field App</span>
              <h2>{activeTab === 'home' ? `Hi, ${salesman.name.split(' ')[0]}` : tabs.find((tab) => tab.id === activeTab)?.label}</h2>
            </div>
            <button className="avatar" onClick={() => setActiveTab('profile')}>BA</button>
          </header>

          <div className="mobile-content">
            {activeTab === 'home' && (
              <HomeScreen setActiveTab={setActiveTab} selectedShop={selectedShop} setSelectedShop={setSelectedShop} />
            )}
            {activeTab === 'shops' && (
              <ShopsScreen
                query={query}
                setQuery={setQuery}
                area={area}
                setArea={setArea}
                filteredShops={filteredShops}
                selectedShop={selectedShop}
                setSelectedShop={setSelectedShop}
                setActiveTab={setActiveTab}
              />
            )}
            {activeTab === 'order' && (
              <OrderScreen selectedShop={selectedShop} products={products} cart={cart} cartTotal={cartTotal} addProduct={addProduct} resetCart={resetCart} />
            )}
            {activeTab === 'recovery' && (
              <RecoveryScreen selectedShop={selectedShop} />
            )}
            {activeTab === 'profile' && <ProfileScreen />}
          </div>

          <nav className="bottom-nav">
            {tabs.map((tab) => (
              <button key={tab.id} className={activeTab === tab.id ? 'active' : ''} onClick={() => setActiveTab(tab.id)}>
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      
    </section>
  );
}

function HomeScreen({ setActiveTab, selectedShop, setSelectedShop }) {
  return (
    <>
      <div className="route-card">
        <span>Today Route</span>
        <strong>{salesman.route}</strong>
        <small>{salesman.visitsToday} visits done • {salesman.pendingVisits} pending</small>
      </div>

      <div className="stats-grid two-col">
        <Metric title="Sales" value={formatRs(salesman.salesToday)} />
        <Metric title="Recovery" value={formatRs(salesman.recoveryToday)} />
        <Metric title="Orders" value="9" />
        <Metric title="Pending" value={salesman.pendingVisits} />
      </div>

      <div className="section-head">
        <h3>Priority Shops</h3>
        <button onClick={() => setActiveTab('shops')}>View all</button>
      </div>

      {shops.slice(0, 3).map((shop) => (
        <button className={`shop-card ${selectedShop.id === shop.id ? 'selected' : ''}`} key={shop.id} onClick={() => { setSelectedShop(shop); setActiveTab('order'); }}>
          <div>
            <strong>{shop.name}</strong>
            <span>{shop.area} • Last order {shop.lastOrder}</span>
          </div>
          <div className="right-text">
            <small>Outstanding</small>
            <b>{formatRs(shop.outstanding)}</b>
          </div>
        </button>
      ))}

      <div className="quick-actions">
        <button onClick={() => setActiveTab('order')}>New Order</button>
        <button onClick={() => setActiveTab('recovery')}>Add Recovery</button>
      </div>
    </>
  );
}

function ShopsScreen({ query, setQuery, area, setArea, filteredShops, selectedShop, setSelectedShop, setActiveTab }) {
  const areas = ['All', ...new Set(shops.map((shop) => shop.area))];

  return (
    <>
      <div className="search-card">
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search shop or area" />
        <select value={area} onChange={(e) => setArea(e.target.value)}>
          {areas.map((item) => <option key={item}>{item}</option>)}
        </select>
      </div>

      {filteredShops.map((shop) => (
        <div className={`shop-detail-card ${selectedShop.id === shop.id ? 'selected' : ''}`} key={shop.id}>
          <div className="card-row">
            <div>
              <strong>{shop.name}</strong>
              <span>{shop.area} • {shop.phone}</span>
            </div>
            <em>{shop.status}</em>
          </div>
          <div className="mini-grid">
            <span>Owner: {shop.owner}</span>
            <span>Outstanding: {formatRs(shop.outstanding)}</span>
            <span>Last order: {shop.lastOrder}</span>
          </div>
          <div className="inline-actions">
            <button onClick={() => { setSelectedShop(shop); setActiveTab('order'); }}>New Order</button>
            <button onClick={() => { setSelectedShop(shop); setActiveTab('recovery'); }}>Recovery</button>
            <button>Visit Note</button>
          </div>
        </div>
      ))}
    </>
  );
}

function OrderScreen({ selectedShop, products, cart, cartTotal, addProduct, resetCart }) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      <div className="selected-shop-banner">
        <span>Selected Shop</span>
        <strong>{selectedShop.name}</strong>
        <small>{selectedShop.area} • Outstanding {formatRs(selectedShop.outstanding)}</small>
      </div>

      <div className="section-head">
        <h3>Products / SKU</h3>
        <small>{cart.length} items</small>
      </div>

      {products.map((product) => (
        <div className="product-row" key={product.id}>
          <div>
            <strong>{product.name}</strong>
            <span>{product.sku} • Stock {product.stock} • {product.scheme}</span>
          </div>
          <button onClick={() => addProduct(product)}>+ {formatRs(product.price)}</button>
        </div>
      ))}

      <div className="cart-box">
        <div className="card-row">
          <strong>Order Cart</strong>
          <b>{formatRs(cartTotal)}</b>
        </div>
        {cart.length === 0 ? <p className="empty">No products added yet.</p> : cart.map((item) => (
          <div className="cart-line" key={item.id}><span>{item.name} × {item.qty}</span><span>{formatRs(item.price * item.qty)}</span></div>
        ))}
        <button className="primary-btn" disabled={cart.length === 0} onClick={() => { setSubmitted(true); resetCart(); }}>Submit Order</button>
        {submitted && <p className="success-msg">Order submitted for approval. Office will verify stock and dispatch.</p>}
      </div>
    </>
  );
}

function RecoveryScreen({ selectedShop }) {
  const [amount, setAmount] = useState('');
  const [saved, setSaved] = useState(false);

  return (
    <>
      <div className="selected-shop-banner">
        <span>Recovery From</span>
        <strong>{selectedShop.name}</strong>
        <small>Outstanding {formatRs(selectedShop.outstanding)}</small>
      </div>

      <div className="form-card">
        <label>Amount received</label>
        <input value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="e.g. 15000" />
        <label>Payment method</label>
        <select>
          <option>Cash</option>
          <option>Bank Transfer</option>
          <option>Cheque</option>
        </select>
        <label>Note</label>
        <textarea rows="4" placeholder="Add recovery note or next follow-up" />
        <button className="primary-btn" onClick={() => setSaved(true)}>Save Recovery</button>
        {saved && <p className="success-msg">Recovery note submitted to office.</p>}
      </div>

      <div className="visit-card">
        <strong>Visit Report</strong>
        <textarea rows="3" placeholder="Product demand, complaint, no-order reason, competitor update..." />
        <button>Save Visit Note</button>
      </div>
    </>
  );
}

function ProfileScreen() {
  return (
    <>
      <div className="profile-card">
        <div className="big-avatar">BA</div>
        <h3>{salesman.name}</h3>
        <p>{salesman.route}</p>
      </div>
      <div className="stats-grid two-col">
        <Metric title="Target" value={formatRs(salesman.target)} />
        <Metric title="Achieved" value={formatRs(salesman.salesToday)} />
        <Metric title="Visits" value={salesman.visitsToday} />
        <Metric title="Pending" value={salesman.pendingVisits} />
      </div>
      <div className="submitted-list">
        <h3>Submitted Orders</h3>
        {orders.filter((order) => order.salesman === salesman.name).map((order) => (
          <div className="order-chip" key={order.id}>
            <span>{order.id} • {order.shop}</span>
            <b>{formatRs(order.amount)}</b>
          </div>
        ))}
      </div>
    </>
  );
}

function Metric({ title, value }) {
  return (
    <div className="metric-card">
      <span>{title}</span>
      <strong>{value}</strong>
    </div>
  );
}
