import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft, ArrowRight, BadgePercent, Box, Check, ChevronDown, CircleHelp,
  CreditCard, LayoutDashboard, LocateFixed, Menu, Minus, Package, Plus,
  Search, ShoppingBag, ShoppingCart, Sparkles, Store, Trash2, Truck, X,
} from 'lucide-react';
import StoreScene from './components/StoreScene.jsx';
import { starterProducts } from './data/demoProducts.js';

const STORAGE_KEY = 'marketverse.products.v1';
const money = (value) => `LKR ${Number(value || 0).toLocaleString('en-LK')}`;

function readProducts() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : starterProducts;
  } catch {
    return starterProducts;
  }
}

function Header({ onHome, onAdmin, onCart, cartCount, isShop }) {
  return (
    <header className="topbar">
      <button className="brand" onClick={onHome} aria-label="MarketVerse home">
        <span className="brand-mark"><Store size={19} /></span>
        <span>MARKET<span className="brand-accent">VERSE</span><small>VIRTUAL SUPERMARKET</small></span>
      </button>
      <div className="topbar-center"><span className="live-dot" /> {isShop ? 'VIRTUAL STORE OPEN' : 'A NEW WAY TO SHOP'}</div>
      <nav className="top-actions">
        <button className="nav-link" onClick={onAdmin}><LayoutDashboard size={16} /> Admin Portal</button>
        <button className="cart-top" onClick={onCart}><ShoppingCart size={17} /><span>Cart</span>{cartCount > 0 && <b>{cartCount}</b>}</button>
      </nav>
    </header>
  );
}

function HomeScreen({ onEnter, onAdmin, products }) {
  const departments = [...new Set(products.map((p) => p.category))];
  return (
    <div className="home-layer">
      <div className="home-copy">
        <div className="eyebrow"><Sparkles size={14} /> THE NEXT GENERATION OF ONLINE GROCERY</div>
        <h1>Step inside.<br /><em>Shop differently.</em></h1>
        <p>Explore a virtual supermarket, discover products on real-looking shelves and build your basket as you walk through the store.</p>
        <div className="home-actions">
          <button className="primary-btn" onClick={onEnter}>Shop Now <ArrowRight size={18} /></button>
          <button className="secondary-btn" onClick={onAdmin}><LayoutDashboard size={16} /> Manage Store</button>
        </div>
        <div className="home-proof">
          <div><strong>{products.length.toString().padStart(2, '0')}</strong><span>DEMO PRODUCTS</span></div>
          <i />
          <div><strong>{departments.length.toString().padStart(2, '0')}</strong><span>DEPARTMENTS</span></div>
          <i />
          <div><strong>3D</strong><span>WALK-IN SHOPPING</span></div>
        </div>
      </div>
      <div className="home-note"><span className="note-icon"><LocateFixed size={17} /></span><span><b>Explore the store</b><small>Use WASD or arrow keys to move once inside</small></span></div>
      <div className="home-bottom"><span>BUILT FOR A MORE HUMAN WAY TO SHOP</span><span>DESKTOP · TABLET · MOBILE READY DESIGN</span></div>
    </div>
  );
}

function ShopHUD({ products, categories, category, setCategory, query, setQuery, onOpenCart, cartCount, onBack, onSelectProduct }) {
  const [mobileCategories, setMobileCategories] = useState(false);
  const matches = query.trim()
    ? products.filter((p) => `${p.name} ${p.category} ${p.sku || ''}`.toLowerCase().includes(query.toLowerCase())).slice(0, 5)
    : [];
  return (
    <div className="shop-ui">
      <div className="shop-toolbar">
        <button className="back-square" onClick={onBack} aria-label="Back"><ArrowLeft size={18} /></button>
        <div className="location-chip"><span className="live-dot" /><span><b>MARKETVERSE</b><small>MAIN FLOOR · OPEN</small></span></div>
        <div className="search-box"><Search size={17} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products, brands or categories..." />{query && <button onClick={() => setQuery('')}><X size={15} /></button>}</div>
        <button className="cart-top shop-cart" onClick={onOpenCart}><ShoppingCart size={17} /><span>Basket</span><b>{cartCount}</b></button>
      </div>
      <div className="category-rail">
        <button className="category-toggle" onClick={() => setMobileCategories((v) => !v)}><Menu size={15} /> Departments <ChevronDown size={14} /></button>
        <div className={`category-list ${mobileCategories ? 'open' : ''}`}>
          <button className={category === 'All' ? 'active' : ''} onClick={() => { setCategory('All'); setMobileCategories(false); }}>All aisles</button>
          {categories.map((cat) => <button key={cat} className={category === cat ? 'active' : ''} onClick={() => { setCategory(cat); setMobileCategories(false); }}>{cat}</button>)}
        </div>
      </div>
      {matches.length > 0 && (
        <div className="search-results">
          <div className="search-results-title">PRODUCT MATCHES <span>{matches.length}</span></div>
          {matches.map((p) => <button key={p.id} onClick={() => onSelectProduct(p)}><span className="result-swatch" style={{ background: p.color }} /><span><b>{p.name}</b><small>{p.category}</small></span><strong>{money(p.price)}</strong></button>)}
        </div>
      )}
      <div className="walk-instruction"><span className="crosshair">＋</span><span>CLICK STORE TO LOOK AROUND <b>WASD</b> MOVE <b>SHIFT</b> RUN <b>ESC</b> UNLOCK</span></div>
      <div className="floor-status"><span><span className="live-dot" /> LIVE 3D VIEW</span><span>CLICK A PRODUCT TO INSPECT</span></div>
    </div>
  );
}

function ProductPanel({ product, onClose, onAdd }) {
  if (!product) return null;
  return (
    <div className="product-backdrop" onClick={onClose}>
      <div className="product-panel" onClick={(e) => e.stopPropagation()}>
        <button className="panel-close" onClick={onClose}><X size={18} /></button>
        <div className="product-art" style={{ '--product-color': product.color || '#b4c2b8' }}>
          <div className="art-light" /><div className={`art-pack art-${product.shape || 'box'}`}><span>{product.name.split(' ').slice(0, 2).join(' ').toUpperCase()}</span></div>
          <span className="art-caption">3D SHELF PRODUCT</span>
        </div>
        <div className="product-details">
          <div className="eyebrow">{product.category} <span>·</span> {product.sku || 'NEW PRODUCT'}</div>
          <h2>{product.name}</h2>
          <div className="stock-line"><span className="stock-dot" /> {product.stock > 0 ? `${product.stock} available` : 'Out of stock'}</div>
          <div className="product-price">{money(product.price)}</div>
          <p>Selected from the virtual shelf. Product details, live availability and price are provided by the store catalogue.</p>
          <button className="primary-btn add-product" disabled={product.stock <= 0} onClick={() => onAdd(product)}><ShoppingBag size={17} /> Add to basket <Plus size={17} /></button>
          <div className="product-meta"><span><Package size={15} /> Store catalogue item</span><span><Truck size={15} /> Delivery options at checkout</span></div>
        </div>
      </div>
    </div>
  );
}

function CartDrawer({ open, onClose, cart, products, onChangeQty, onCheckout }) {
  if (!open) return null;
  const items = cart.map((entry) => ({ ...entry, product: products.find((p) => p.id === entry.id) })).filter((x) => x.product);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head"><div><small>YOUR SHOPPING</small><h2>Basket <span>({items.reduce((n, x) => n + x.qty, 0)})</span></h2></div><button className="panel-close" onClick={onClose}><X size={18} /></button></div>
        {items.length === 0 ? <div className="empty-cart"><ShoppingBag size={34} /><h3>Your basket is empty</h3><p>Walk around the store and select products from the shelves.</p></div> : <>
          <div className="cart-items">{items.map(({ id, product, qty }) => <div className="cart-row" key={id}><span className="cart-swatch" style={{ background: product.color }} /><div className="cart-product"><b>{product.name}</b><small>{money(product.price)} each</small></div><div className="quantity"><button onClick={() => onChangeQty(id, qty - 1)}><Minus size={13} /></button><b>{qty}</b><button onClick={() => onChangeQty(id, qty + 1)}><Plus size={13} /></button></div><strong>{money(product.price * qty)}</strong></div>)}</div>
          <div className="cart-summary"><div><span>Subtotal</span><b>{money(subtotal)}</b></div><div><span>Delivery</span><span>Calculated at checkout</span></div><div className="cart-total"><span>Estimated total</span><strong>{money(subtotal)}</strong></div><button className="primary-btn checkout-btn" onClick={onCheckout}>Continue to checkout <ArrowRight size={17} /></button><p className="demo-warning">Demo checkout only — no payment or real order is processed.</p></div>
        </>}
      </aside>
    </div>
  );
}

function AdminPortal({ products, setProducts, onBack }) {
  const [tab, setTab] = useState('products');
  const [editingId, setEditingId] = useState(null);
  const [categoryName, setCategoryName] = useState('');
  const emptyForm = { name: '', category: 'Fresh Produce', price: '', stock: '', color: '#4f9b73', shape: 'box', sku: '' };
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const categories = [...new Set(products.map((p) => p.category))];
  const totalStock = products.reduce((sum, p) => sum + Number(p.stock || 0), 0);
  const stockValue = products.reduce((sum, p) => sum + Number(p.price || 0) * Number(p.stock || 0), 0);

  const editProduct = (product) => {
    setEditingId(product.id);
    setForm({ name: product.name, category: product.category, price: String(product.price), stock: String(product.stock), color: product.color || '#4f9b73', shape: product.shape || 'box', sku: product.sku || '' });
    setShowForm(true);
  };
  const saveProduct = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.category.trim() || Number(form.price) < 0 || Number(form.stock) < 0) return;
    if (editingId) {
      setProducts((old) => old.map((p) => p.id === editingId ? { ...p, ...form, price: Number(form.price), stock: Number(form.stock) } : p));
    } else {
      setProducts((old) => [...old, { ...form, id: `new-${Date.now()}`, price: Number(form.price), stock: Number(form.stock) }]);
    }
    setForm(emptyForm); setEditingId(null); setShowForm(false);
  };
  const deleteProduct = (id) => {
    if (window.confirm('Remove this product from the demo catalogue?')) setProducts((old) => old.filter((p) => p.id !== id));
  };
  const addCategory = (e) => {
    e.preventDefault();
    const clean = categoryName.trim();
    if (!clean || categories.some((c) => c.toLowerCase() === clean.toLowerCase())) return;
    setProducts((old) => [...old, { id: `category-seed-${Date.now()}`, name: `${clean} — Sample item`, category: clean, price: 100, stock: 0, color: '#a7b9a7', shape: 'box', sku: `CAT-${Date.now().toString().slice(-4)}` }]);
    setCategoryName('');
  };

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <button className="brand admin-brand" onClick={onBack}><span className="brand-mark"><Store size={19} /></span><span>MARKET<span className="brand-accent">VERSE</span><small>CONTROL CENTRE</small></span></button>
        <div className="admin-nav-label">WORKSPACE</div>
        <button className={tab === 'products' ? 'selected' : ''} onClick={() => setTab('products')}><Package size={17} /> Products</button>
        <button className={tab === 'categories' ? 'selected' : ''} onClick={() => setTab('categories')}><Box size={17} /> Departments</button>
        <button className={tab === 'orders' ? 'selected' : ''} onClick={() => setTab('orders')}><ShoppingBag size={17} /> Orders <span className="nav-soon">DEMO</span></button>
        <button className={tab === 'layout' ? 'selected' : ''} onClick={() => setTab('layout')}><Store size={17} /> Store layout</button>
        <div className="sidebar-bottom"><div className="admin-mode"><span className="live-dot" /> LOCAL DEMO MODE</div><button className="back-store" onClick={onBack}><ArrowLeft size={15} /> Return to store</button></div>
      </aside>
      <main className="admin-main">
        <div className="admin-topline"><div><div className="eyebrow">MARKETVERSE / ADMINISTRATION</div><h1>Store control centre</h1><p>Manage your catalogue and the products displayed in the 3D supermarket.</p></div><button className="secondary-btn" onClick={onBack}><Store size={16} /> View storefront</button></div>
        <div className="admin-alert"><CircleHelp size={16} /><span><b>Prototype notice:</b> changes are saved in this browser only. Connect secure authentication and a database before using this portal for a real business.</span></div>
        <div className="stats-grid">
          <div className="stat-card"><span>CATALOGUE PRODUCTS</span><strong>{products.length}</strong><small>Products in this browser demo</small></div>
          <div className="stat-card"><span>DEPARTMENTS</span><strong>{categories.length}</strong><small>3D aisles created from categories</small></div>
          <div className="stat-card"><span>UNITS IN STOCK</span><strong>{totalStock.toLocaleString()}</strong><small>Sample inventory quantity</small></div>
          <div className="stat-card"><span>STOCK VALUE</span><strong>{money(stockValue)}</strong><small>Illustrative retail value</small></div>
        </div>
        {tab === 'products' && <section className="admin-panel">
          <div className="panel-heading"><div><h2>Product catalogue</h2><p>Add, edit or remove products. New products appear in the matching 3D aisle.</p></div><button className="primary-btn compact" onClick={() => { setEditingId(null); setForm(emptyForm); setShowForm(true); }}><Plus size={16} /> Add product</button></div>
          {showForm && <form className="product-form" onSubmit={saveProduct}>
            <div className="form-title"><b>{editingId ? 'Edit product' : 'Add a new product'}</b><button type="button" onClick={() => { setShowForm(false); setEditingId(null); }}><X size={16} /></button></div>
            <div className="form-grid">
              <label>Product name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Coconut Milk 400ml" /></label>
              <label>Department<select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>{categories.map((c) => <option key={c}>{c}</option>)}{!categories.includes(form.category) && <option>{form.category}</option>}</select></label>
              <label>Price (LKR)<input required type="number" min="0" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></label>
              <label>Stock quantity<input required type="number" min="0" step="1" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} /></label>
              <label>SKU / product code<input value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} placeholder="e.g. FD-014" /></label>
              <label>3D package style<select value={form.shape} onChange={(e) => setForm({ ...form, shape: e.target.value })}><option value="box">Box / carton</option><option value="bottle">Bottle</option><option value="can">Can / tub</option><option value="packet">Packet / bag</option><option value="fruit">Fruit / round</option><option value="jar">Jar</option><option value="bar">Bar</option></select></label>
              <label className="colour-label">Shelf package colour<input type="color" value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })} /></label>
            </div>
            <div className="form-footer"><span>Demo catalogue fields — product photos, barcodes and GLB models are part of the production version.</span><button className="primary-btn compact" type="submit"><Check size={16} /> Save product</button></div>
          </form>}
          <div className="table-wrap"><table className="products-table"><thead><tr><th>PRODUCT</th><th>SKU</th><th>DEPARTMENT</th><th>PRICE</th><th>STOCK</th><th>STATUS</th><th></th></tr></thead><tbody>
            {products.map((p) => <tr key={p.id}><td><div className="table-product"><span style={{ background: p.color }} /> <b>{p.name}</b></div></td><td>{p.sku || '—'}</td><td>{p.category}</td><td>{money(p.price)}</td><td>{p.stock}</td><td><span className={`status-pill ${p.stock > 0 ? 'in-stock' : 'out-stock'}`}>{p.stock > 0 ? 'In stock' : 'Out of stock'}</span></td><td><div className="row-actions"><button onClick={() => editProduct(p)} title="Edit">Edit</button><button className="delete-action" onClick={() => deleteProduct(p.id)} title="Delete"><Trash2 size={15} /></button></div></td></tr>)}
          </tbody></table></div>
        </section>}
        {tab === 'categories' && <section className="admin-panel"><div className="panel-heading"><div><h2>Departments & aisles</h2><p>Every department with products becomes a virtual aisle in the 3D store.</p></div></div><form className="category-add" onSubmit={addCategory}><input value={categoryName} onChange={(e) => setCategoryName(e.target.value)} placeholder="New department name" /><button className="primary-btn compact" type="submit"><Plus size={16} /> Add department</button></form><div className="department-grid">{categories.map((c, i) => <div className="department-card" key={c}><div className="department-number">AISLE {String(i + 1).padStart(2, '0')}</div><h3>{c}</h3><p>{products.filter((p) => p.category === c).length} catalogue products</p><span className="aisle-indicator">3D aisle generated</span></div>)}</div></section>}
        {tab === 'orders' && <section className="admin-panel empty-admin"><ShoppingBag size={32} /><h2>Order management comes next</h2><p>This starter has a demonstration basket only. The production build will connect checkout, payment callbacks, order statuses, delivery and customer details to the database.</p></section>}
        {tab === 'layout' && <section className="admin-panel empty-admin"><Store size={32} /><h2>3D store layout</h2><p>In this starter, aisles are generated from product departments. A production layout editor can let an admin arrange shelves, checkout counters, signage and product positions using a visual floor-plan tool.</p></section>}
        <div className="admin-footer">MARKETVERSE ADMIN · STARTER BUILD · NOT CONNECTED TO A LIVE DATABASE</div>
      </main>
    </div>
  );
}

export default function App() {
  const [products, setProducts] = useState(readProducts);
  const [view, setView] = useState('home');
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutNotice, setCheckoutNotice] = useState(false);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(products)); } catch { /* storage may be unavailable */ }
  }, [products]);

  const categories = useMemo(() => [...new Set(products.map((p) => p.category))], [products]);
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const addToCart = (product) => {
    setCart((old) => {
      const existing = old.find((item) => item.id === product.id);
      const qty = existing ? existing.qty : 0;
      if (qty >= Number(product.stock || 0)) return old;
      if (existing) return old.map((item) => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      return [...old, { id: product.id, qty: 1 }];
    });
    setSelectedProduct(null);
  };
  const changeQty = (id, qty) => {
    const product = products.find((p) => p.id === id);
    if (!product) return;
    setCart((old) => qty <= 0 ? old.filter((item) => item.id !== id) : old.map((item) => item.id === id ? { ...item, qty: Math.min(qty, Number(product.stock || 0)) } : item));
  };
  const selectProduct = (product) => { setSelectedId(product.id); setSelectedProduct(product); };
  const checkout = () => {
    setCartOpen(false);
    setCheckoutNotice(true);
  };

  if (view === 'admin') return <AdminPortal products={products} setProducts={setProducts} onBack={() => setView('home')} />;

  return (
    <div className={`app-shell ${view === 'shop' ? 'is-shop' : 'is-home'}`}>
      <div className="scene-layer"><StoreScene products={products} onSelect={selectProduct} selectedId={selectedId} activeCategory={category} active={view === 'shop'} /></div>
      <Header onHome={() => { setView('home'); setSelectedProduct(null); }} onAdmin={() => setView('admin')} onCart={() => setCartOpen(true)} cartCount={cartCount} isShop={view === 'shop'} />
      {view === 'home' ? <HomeScreen onEnter={() => setView('shop')} onAdmin={() => setView('admin')} products={products} /> : <ShopHUD products={products} categories={categories} category={category} setCategory={setCategory} query={query} setQuery={setQuery} onOpenCart={() => setCartOpen(true)} cartCount={cartCount} onBack={() => setView('home')} onSelectProduct={selectProduct} />}
      {view === 'shop' && <div className="shop-bottom-hint"><span>ⓘ</span> Product range and prices are sample data in this starter build.</div>}
      <ProductPanel product={selectedProduct} onClose={() => setSelectedProduct(null)} onAdd={addToCart} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} products={products} onChangeQty={changeQty} onCheckout={checkout} />
      {checkoutNotice && <div className="notice-backdrop"><div className="notice-card"><div className="notice-icon"><CreditCard size={22} /></div><h2>Demo checkout</h2><p>This starter demonstrates the shopping flow only. No payment has been collected and no order has been created.</p><button className="primary-btn" onClick={() => setCheckoutNotice(false)}>Understood <Check size={17} /></button></div></div>}
    </div>
  );
}
