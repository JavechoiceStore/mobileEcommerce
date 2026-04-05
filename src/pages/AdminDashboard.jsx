import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { db } from "../firebase";
import { collection, getDocs, doc, updateDoc } from "firebase/firestore";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&family=Fraunces:ital,wght@0,700;0,800;1,700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg:         #08070f;
    --bg2:        #0e0c1a;
    --surface:    #120f1f;
    --surface2:   #1a1630;
    --border:     #1e1a32;
    --border-hi:  #2d2850;
    --text:       #ede9ff;
    --text-dim:   #9b96b8;
    --muted:      #4a4568;
    --accent:     #9b7dff;
    --accent2:    #c4a8ff;
    --accent-lo:  #9b7dff14;
    --accent-md:  #9b7dff44;
    --accent-glo: #9b7dff22;
    --pink:       #e879b8;
    --green:      #5ccea0;
    --green-lo:   #5ccea018;
    --red:        #e07070;
    --red-lo:     #e0707018;
  }

  .dash-root {
    font-family: 'Manrope', sans-serif;
    background: var(--bg);
    min-height: 100vh;
    color: var(--text);
  }

  /* ── HEADER ── */
  .dash-header {
    position: relative;
    padding: 52px 56px 40px;
    border-bottom: 1px solid var(--border);
    overflow: hidden;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 20px;
  }

  .dash-header-orb {
    position: absolute;
    top: -60px; right: -40px;
    width: 320px; height: 320px;
    border-radius: 50%;
    background: radial-gradient(circle, #9b7dff14 0%, transparent 70%);
    pointer-events: none;
  }

  .dash-header-grid {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(var(--border) 1px, transparent 1px),
      linear-gradient(90deg, var(--border) 1px, transparent 1px);
    background-size: 48px 48px;
    mask-image: radial-gradient(ellipse 80% 100% at 90% 0%, black 20%, transparent 80%);
    opacity: 0.35;
    pointer-events: none;
  }

  .dash-header-inner { position: relative; }

  .dash-badge {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    background: var(--accent-lo);
    border: 1px solid var(--accent-md);
    border-radius: 30px;
    padding: 4px 12px 4px 8px;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--accent2);
    margin-bottom: 16px;
  }

  .dash-badge-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: var(--green);
    box-shadow: 0 0 8px var(--green);
    animation: dash-pulse 2s ease-in-out infinite;
  }

  @keyframes dash-pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50%       { opacity: 0.4; transform: scale(0.75); }
  }

  .dash-title {
    font-family: 'Fraunces', serif;
    font-size: 42px;
    font-weight: 800;
    line-height: 1.05;
    letter-spacing: -1.5px;
    margin-bottom: 8px;
  }

  .dash-title span {
    font-style: italic;
    background: linear-gradient(130deg, var(--accent) 0%, var(--pink) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .dash-subtitle {
    font-size: 13px;
    font-weight: 300;
    color: var(--muted);
  }

  /* ── MAIN ── */
  .dash-main {
    padding: 40px 56px 80px;
    max-width: 1200px;
    margin: 0 auto;
  }

  /* ── STATS ── */
  .dash-stats {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 14px;
    margin-bottom: 48px;
  }

  @media (max-width: 1100px) { .dash-stats { grid-template-columns: repeat(3, 1fr); } }
  @media (max-width: 700px)  { .dash-stats { grid-template-columns: repeat(2, 1fr); } }

  .dash-stat {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 20px 18px;
    position: relative;
    overflow: hidden;
    transition: border-color 0.2s, transform 0.2s;
    animation: dash-rise 0.4s ease both;
  }

  .dash-stat::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    background: var(--stat-accent);
    opacity: 0.8;
  }

  .dash-stat:hover {
    border-color: var(--accent-md);
    transform: translateY(-2px);
  }

  .dash-stat-icon {
    width: 34px; height: 34px;
    border-radius: 9px;
    display: flex; align-items: center; justify-content: center;
    font-size: 15px;
    margin-bottom: 14px;
    background: var(--stat-icon-bg);
  }

  .dash-stat-label {
    font-size: 10px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--muted);
    margin-bottom: 6px;
  }

  .dash-stat-value {
    font-family: 'Fraunces', serif;
    font-size: 26px;
    font-weight: 800;
    color: var(--text);
  }

  /* ── SECTION ── */
  .dash-section-header {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 24px;
    padding-bottom: 16px;
    border-bottom: 1px solid var(--border);
  }

  .dash-section-title {
    font-family: 'Fraunces', serif;
    font-size: 20px;
    font-weight: 700;
    color: var(--text);
  }

  .dash-section-count {
    font-size: 11px;
    font-weight: 700;
    color: var(--accent2);
    background: var(--accent-lo);
    border: 1px solid var(--accent-md);
    border-radius: 20px;
    padding: 2px 10px;
  }

  /* ── PRODUCT GRID ── */
  .dash-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
    gap: 16px;
  }

  .dash-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    overflow: hidden;
    transition: border-color 0.2s, transform 0.2s, box-shadow 0.2s;
    animation: dash-rise 0.38s ease both;
  }

  .dash-card:hover {
    border-color: var(--accent-md);
    transform: translateY(-3px);
    box-shadow: 0 12px 40px #9b7dff18;
  }

  @keyframes dash-rise {
    from { opacity: 0; transform: translateY(14px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .dash-card-img {
    background: var(--bg2);
    height: 140px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    border-bottom: 1px solid var(--border);
  }

  .dash-card-img img {
    max-height: 100px;
    object-fit: contain;
    transition: transform 0.3s;
  }

  .dash-card:hover .dash-card-img img { transform: scale(1.06); }

  .dash-card-body { padding: 16px; }

  .dash-card-brand {
    font-size: 10px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--accent);
    margin-bottom: 3px;
  }

  .dash-card-model {
    font-size: 14px;
    font-weight: 600;
    color: var(--text);
    margin-bottom: 12px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .dash-card-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 14px;
  }

  .dash-card-price {
    font-family: 'Fraunces', serif;
    font-size: 18px;
    font-weight: 700;
    color: var(--text);
  }

  .dash-stock-badge {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.06em;
    padding: 3px 9px;
    border-radius: 20px;
  }

  .dash-stock-badge.in {
    background: var(--green-lo);
    color: var(--green);
    border: 1px solid #5ccea033;
  }

  .dash-stock-badge.out {
    background: var(--red-lo);
    color: var(--red);
    border: 1px solid #e0707033;
  }

  .dash-toggle {
    width: 100%;
    padding: 9px;
    border-radius: 9px;
    border: 1px solid transparent;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.05em;
    font-family: 'Manrope', sans-serif;
    cursor: pointer;
    transition: all 0.2s;
    background: transparent;
  }

  .dash-toggle.mark-out {
    border-color: #e0707044;
    color: var(--red);
  }
  .dash-toggle.mark-out:hover { background: var(--red-lo); }

  .dash-toggle.mark-in {
    border-color: #5ccea044;
    color: var(--green);
  }
  .dash-toggle.mark-in:hover { background: var(--green-lo); }

  /* ── LOADING ── */
  .dash-loading {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100vh;
    background: var(--bg);
    gap: 8px;
  }

  .dash-dot {
    width: 8px; height: 8px;
    border-radius: 50%;
    background: var(--accent);
    animation: dash-bounce 1.2s infinite ease-in-out;
  }

  .dash-dot:nth-child(2) { animation-delay: 0.15s; }
  .dash-dot:nth-child(3) { animation-delay: 0.30s; }

  @keyframes dash-bounce {
    0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
    40%            { transform: scale(1);   opacity: 1; }
  }

  /* ── RESPONSIVE ── */
  @media (max-width: 700px) {
    .dash-header { padding: 40px 24px 32px; }
    .dash-title  { font-size: 30px; }
    .dash-main   { padding: 28px 24px 60px; }
  }
`;

function AdminDashboard() {
  const { currentUser, isAdmin } = useAuth();
  const [stats,    setStats]    = useState({ revenue: 0, users: 0, products: 0, pending: 0, completed: 0 });
  const [products, setProducts] = useState([]);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const ordersSnapshot   = await getDocs(collection(db, "orders"));
        const productsSnapshot = await getDocs(collection(db, "products"));
        const usersSnapshot    = await getDocs(collection(db, "users"));

        let totalRevenue = 0, pendingOrders = 0, completedOrders = 0;

        ordersSnapshot.forEach((doc) => {
          const data = doc.data();
          totalRevenue += data.total || 0;
          if (data.status === "pending")   pendingOrders++;
          if (data.status === "completed") completedOrders++;
        });

        const productsData = [];
        productsSnapshot.forEach((docItem) => {
          productsData.push({ id: docItem.id, ...docItem.data() });
        });

        setProducts(productsData);
        setStats({
          revenue:   totalRevenue,
          users:     usersSnapshot.size,
          products:  productsSnapshot.size,
          pending:   pendingOrders,
          completed: completedOrders,
        });
      } catch (error) {
        console.error("Error fetching stats:", error);
      }
      setLoading(false);
    };
    fetchStats();
  }, []);

  const toggleStock = async (id, currentStatus) => {
    try {
      await updateDoc(doc(db, "products", id), { inStock: !currentStatus });
      setProducts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, inStock: !currentStatus } : p))
      );
    } catch (error) {
      console.error("Error updating stock:", error);
    }
  };

  if (!currentUser || !isAdmin) return <Navigate to="/login" />;

  if (loading) return (
    <div className="dash-loading">
      <style>{styles}</style>
      <div className="dash-dot" />
      <div className="dash-dot" />
      <div className="dash-dot" />
    </div>
  );

  const statCards = [
    { label: "Total Revenue", value: `$${stats.revenue.toLocaleString()}`, icon: "💰", accent: "#5ccea0", iconBg: "#5ccea018" },
    { label: "Total Users",   value: stats.users,     icon: "👤", accent: "#9b7dff", iconBg: "#9b7dff18" },
    { label: "Completed",     value: stats.completed, icon: "✅", accent: "#38bdf8", iconBg: "#38bdf818" },
    { label: "Pending",       value: stats.pending,   icon: "⏳", accent: "#fbbf24", iconBg: "#fbbf2418" },
    { label: "Products",      value: stats.products,  icon: "📦", accent: "#e879b8", iconBg: "#e879b818" },
  ];

  return (
    <div className="dash-root">
      <style>{styles}</style>

      {/* Header */}
      <div className="dash-header">
        <div className="dash-header-orb" />
        <div className="dash-header-grid" />
        <div className="dash-header-inner">
          <div className="dash-badge">
            <div className="dash-badge-dot" />
            Live
          </div>
          <h1 className="dash-title">Admin <span>Dashboard</span></h1>
          <p className="dash-subtitle">Welcome back — here's what's happening</p>
        </div>
      </div>

      <main className="dash-main">

        {/* Stats */}
        <div className="dash-stats">
          {statCards.map((s, i) => (
            <div
              key={i}
              className="dash-stat"
              style={{
                "--stat-accent":  s.accent,
                "--stat-icon-bg": s.iconBg,
                animationDelay: `${i * 60}ms`,
              }}
            >
              <div className="dash-stat-icon">{s.icon}</div>
              <div className="dash-stat-label">{s.label}</div>
              <div className="dash-stat-value">{s.value}</div>
            </div>
          ))}
        </div>

        {/* Product Management */}
        <div className="dash-section-header">
          <span className="dash-section-title">Manage Products</span>
          <span className="dash-section-count">{products.length}</span>
        </div>

        <div className="dash-grid">
          {products.map((product, i) => (
            <div
              key={product.id}
              className="dash-card"
              style={{ animationDelay: `${i * 45}ms` }}
            >
              <div className="dash-card-img">
                <img src={product.image} alt={product.model} />
              </div>
              <div className="dash-card-body">
                <div className="dash-card-brand">{product.brand}</div>
                <div className="dash-card-model">{product.model}</div>
                <div className="dash-card-footer">
                  <span className="dash-card-price">${product.price}</span>
                  <span className={`dash-stock-badge ${product.inStock ? "in" : "out"}`}>
                    {product.inStock ? "In Stock" : "Out of Stock"}
                  </span>
                </div>
                <button
                  onClick={() => toggleStock(product.id, product.inStock)}
                  className={`dash-toggle ${product.inStock ? "mark-out" : "mark-in"}`}
                >
                  {product.inStock ? "Mark as Out of Stock" : "Mark as In Stock"}
                </button>
              </div>
            </div>
          ))}
        </div>

      </main>
    </div>
  );
}

export default AdminDashboard;