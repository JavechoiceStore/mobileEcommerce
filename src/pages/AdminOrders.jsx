import React, { useEffect, useState } from "react";
import { collection, getDocs, updateDoc, doc, deleteDoc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../contexts/AuthContext";
import { Navigate } from "react-router-dom";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Manrope:wght@300;400;500;600;700;800&family=Fraunces:ital,wght@0,700;0,800;1,700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg:        #08070f;
    --bg2:       #0e0c1a;
    --surface:   #120f1f;
    --surface2:  #1a1630;
    --border:    #1e1a32;
    --border-hi: #2d2850;
    --text:      #ede9ff;
    --text-dim:  #9b96b8;
    --muted:     #4a4568;
    --accent:    #9b7dff;
    --accent2:   #c4a8ff;
    --accent-lo: #9b7dff14;
    --accent-md: #9b7dff44;
    --pink:      #e879b8;
    --pink-lo:   #e879b814;
    --green:     #4ade80;
    --green-lo:  #4ade8018;
    --green-md:  #4ade8044;
    --red:       #f87171;
    --red-lo:    #f8717118;
    --red-md:    #f8717140;
    --amber:     #fbbf24;
    --amber-lo:  #fbbf2418;
    --amber-md:  #fbbf2440;
  }

  .ao-root {
    font-family: 'Manrope', sans-serif;
    background: var(--bg);
    min-height: 100vh;
    color: var(--text);
  }

  /* ── SIDEBAR STRIPE ── */
  .ao-layout {
    display: flex;
    min-height: 100vh;
  }

  .ao-stripe {
    width: 4px;
    background: linear-gradient(180deg, var(--accent) 0%, var(--pink) 40%, transparent 100%);
    flex-shrink: 0;
    opacity: 0.7;
  }

  .ao-main {
    flex: 1;
    padding: 48px 52px;
    max-width: 1180px;
  }

  /* ── TOP BAR ── */
  .ao-topbar {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    margin-bottom: 44px;
    padding-bottom: 28px;
    border-bottom: 1px solid var(--border);
    position: relative;
  }

  .ao-topbar::after {
    content: '';
    position: absolute;
    bottom: -1px; left: 0;
    width: 80px; height: 1px;
    background: var(--accent);
  }

  .ao-label {
    font-family: 'IBM Plex Mono', monospace;
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--accent2);
    margin-bottom: 8px;
  }

  .ao-title {
    font-size: 32px;
    font-weight: 800;
    color: var(--text);
    letter-spacing: -1px;
    line-height: 1;
  }

  .ao-meta {
    font-size: 13px;
    color: var(--muted);
    margin-top: 6px;
    font-weight: 400;
  }

  .ao-clear-btn {
    display: flex;
    align-items: center;
    gap: 8px;
    background: var(--red-lo);
    border: 1px solid var(--red-md);
    color: var(--red);
    padding: 10px 20px;
    border-radius: 10px;
    font-family: 'Manrope', sans-serif;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
    letter-spacing: 0.02em;
  }

  .ao-clear-btn:hover {
    background: var(--red-md);
    border-color: var(--red);
    transform: translateY(-1px);
  }

  .ao-clear-btn svg { width: 14px; height: 14px; }

  /* ── STATS ROW ── */
  .ao-stats {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
    margin-bottom: 32px;
  }

  .ao-stat {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 18px 20px;
    position: relative;
    overflow: hidden;
    transition: border-color 0.2s;
  }

  .ao-stat::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
  }

  .ao-stat.all::before    { background: var(--border-hi); }
  .ao-stat.pending::before { background: var(--amber); }
  .ao-stat.approved::before { background: var(--green); }
  .ao-stat.denied::before   { background: var(--red); }

  .ao-stat:hover { border-color: var(--border-hi); }

  .ao-stat-num {
    font-size: 28px;
    font-weight: 800;
    letter-spacing: -1px;
    line-height: 1;
    margin-bottom: 4px;
  }

  .ao-stat.all .ao-stat-num    { color: var(--text); }
  .ao-stat.pending .ao-stat-num { color: var(--amber); }
  .ao-stat.approved .ao-stat-num { color: var(--green); }
  .ao-stat.denied .ao-stat-num   { color: var(--red); }

  .ao-stat-label {
    font-size: 11px;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: var(--muted);
  }

  /* ── FILTER TABS ── */
  .ao-tabs {
    display: flex;
    gap: 4px;
    margin-bottom: 24px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 5px;
  }

  .ao-tab {
    flex: 1;
    padding: 9px 16px;
    border-radius: 8px;
    font-family: 'Manrope', sans-serif;
    font-size: 13px;
    font-weight: 600;
    color: var(--muted);
    cursor: pointer;
    border: none;
    background: transparent;
    transition: all 0.18s;
    letter-spacing: 0.02em;
  }

  .ao-tab:hover { color: var(--text-dim); background: var(--surface2); }

  .ao-tab.active {
    background: var(--bg);
    color: var(--accent2);
    border: 1px solid var(--accent-md);
    box-shadow: 0 2px 8px #00000033;
  }

  .ao-tab-count {
    display: inline-block;
    font-family: 'IBM Plex Mono', monospace;
    font-size: 10px;
    margin-left: 6px;
    opacity: 0.7;
  }

  /* ── ORDERS LIST ── */
  .ao-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .ao-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 20px 24px;
    display: grid;
    grid-template-columns: 160px 1fr auto auto auto;
    align-items: center;
    gap: 24px;
    transition: all 0.18s;
    animation: ao-slide 0.35s ease both;
    position: relative;
    overflow: hidden;
  }

  .ao-card::before {
    content: '';
    position: absolute;
    left: 0; top: 0; bottom: 0;
    width: 3px;
    border-radius: 14px 0 0 14px;
  }

  .ao-card.pending::before  { background: var(--amber); }
  .ao-card.approved::before { background: var(--green); }
  .ao-card.denied::before   { background: var(--red); }

  @keyframes ao-slide {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .ao-card:hover {
    border-color: var(--border-hi);
    background: var(--surface2);
  }

  /* Order ID col */
  .ao-order-id {
    font-family: 'IBM Plex Mono', monospace;
    font-size: 13px;
    font-weight: 600;
    color: var(--accent);
    letter-spacing: 0.06em;
  }

  .ao-order-user {
    font-family: 'IBM Plex Mono', monospace;
    font-size: 10px;
    color: var(--muted);
    margin-top: 5px;
    letter-spacing: 0.04em;
  }

  /* Items col */
  .ao-items {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  .ao-item {
    font-size: 13px;
    color: var(--text-dim);
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .ao-item-qty {
    font-family: 'IBM Plex Mono', monospace;
    font-size: 10px;
    color: var(--muted);
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 4px;
    padding: 1px 5px;
  }

  /* Total col */
  .ao-total {
    font-size: 16px;
    font-weight: 700;
    color: var(--text);
    letter-spacing: -0.5px;
    white-space: nowrap;
  }

  .ao-total-label {
    font-size: 10px;
    color: var(--muted);
    font-weight: 400;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    margin-bottom: 2px;
  }

  /* Status col */
  .ao-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 11px;
    font-weight: 600;
    padding: 5px 12px;
    border-radius: 20px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    white-space: nowrap;
  }

  .ao-badge-dot {
    width: 5px; height: 5px;
    border-radius: 50%;
    background: currentColor;
    flex-shrink: 0;
  }

  .ao-badge.pending  { background: var(--amber-lo);  color: var(--amber); border: 1px solid var(--amber-md); }
  .ao-badge.approved { background: var(--green-lo);  color: var(--green); border: 1px solid var(--green-md); }
  .ao-badge.denied   { background: var(--red-lo);    color: var(--red);   border: 1px solid var(--red-md); }

  /* Action col */
  .ao-actions {
    display: flex;
    gap: 8px;
  }

  .ao-btn-approve, .ao-btn-deny {
    padding: 8px 16px;
    border-radius: 9px;
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.18s;
    font-family: 'Manrope', sans-serif;
    letter-spacing: 0.04em;
    white-space: nowrap;
  }

  .ao-btn-approve {
    background: var(--green-lo);
    border: 1px solid var(--green-md);
    color: var(--green);
  }
  .ao-btn-approve:hover {
    background: var(--green-md);
    transform: translateY(-1px);
  }

  .ao-btn-deny {
    background: var(--red-lo);
    border: 1px solid var(--red-md);
    color: var(--red);
  }
  .ao-btn-deny:hover {
    background: var(--red-md);
    transform: translateY(-1px);
  }

  .ao-resolved {
    font-family: 'IBM Plex Mono', monospace;
    font-size: 11px;
    color: var(--muted);
    letter-spacing: 0.06em;
  }

  /* ── EMPTY STATE ── */
  .ao-empty {
    text-align: center;
    padding: 72px 24px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
  }

  .ao-empty-icon {
    font-size: 36px;
    margin-bottom: 16px;
    opacity: 0.5;
  }

  .ao-empty-title {
    font-size: 15px;
    font-weight: 600;
    color: var(--text-dim);
    margin-bottom: 6px;
  }

  .ao-empty-sub {
    font-size: 13px;
    color: var(--muted);
  }

  /* ── LOADING ── */
  .ao-loading {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100vh;
    background: var(--bg);
    gap: 20px;
  }

  .ao-loading-label {
    font-family: 'IBM Plex Mono', monospace;
    font-size: 11px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--muted);
  }

  .ao-loading-bar {
    width: 160px;
    height: 2px;
    background: var(--surface2);
    border-radius: 2px;
    overflow: hidden;
    position: relative;
  }

  .ao-loading-bar::after {
    content: '';
    position: absolute;
    top: 0; left: -60%;
    width: 60%; height: 100%;
    background: linear-gradient(90deg, transparent, var(--accent), transparent);
    animation: ao-scan 1.2s ease-in-out infinite;
  }

  @keyframes ao-scan {
    from { left: -60%; }
    to   { left: 100%; }
  }

  /* ── MODAL ── */
  .ao-overlay {
    position: fixed; inset: 0;
    background: #00000066;
    backdrop-filter: blur(6px);
    display: flex; align-items: center; justify-content: center;
    z-index: 300;
    animation: ao-fade 0.2s ease;
  }

  @keyframes ao-fade {
    from { opacity: 0; }
    to   { opacity: 1; }
  }

  .ao-modal {
    background: var(--surface);
    border: 1px solid var(--border-hi);
    border-radius: 18px;
    padding: 36px;
    width: 400px;
    animation: ao-pop 0.22s ease;
    box-shadow: 0 24px 80px #00000077;
  }

  @keyframes ao-pop {
    from { transform: scale(0.94) translateY(10px); opacity: 0; }
    to   { transform: scale(1) translateY(0); opacity: 1; }
  }

  .ao-modal-eyebrow {
    font-family: 'IBM Plex Mono', monospace;
    font-size: 10px;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--red);
    margin-bottom: 12px;
  }

  .ao-modal-title {
    font-size: 20px;
    font-weight: 700;
    color: var(--text);
    margin-bottom: 12px;
    letter-spacing: -0.5px;
  }

  .ao-modal-desc {
    font-size: 13px;
    color: var(--text-dim);
    line-height: 1.7;
    margin-bottom: 28px;
  }

  .ao-modal-desc strong { color: var(--text); font-weight: 600; }

  .ao-modal-actions {
    display: flex;
    gap: 10px;
    justify-content: flex-end;
  }

  .ao-modal-cancel {
    background: transparent;
    border: 1px solid var(--border-hi);
    color: var(--text-dim);
    padding: 10px 20px;
    border-radius: 10px;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    font-family: 'Manrope', sans-serif;
    transition: all 0.2s;
  }
  .ao-modal-cancel:hover { border-color: var(--text-dim); color: var(--text); }

  .ao-modal-confirm {
    background: var(--red-lo);
    border: 1px solid var(--red-md);
    color: var(--red);
    padding: 10px 20px;
    border-radius: 10px;
    font-size: 13px;
    font-weight: 700;
    cursor: pointer;
    font-family: 'Manrope', sans-serif;
    transition: all 0.2s;
  }
  .ao-modal-confirm:hover { background: var(--red-md); }

  /* ── RESPONSIVE ── */
  @media (max-width: 900px) {
    .ao-main { padding: 28px 20px; }
    .ao-stats { grid-template-columns: repeat(2, 1fr); }
    .ao-card {
      grid-template-columns: 1fr 1fr;
      grid-template-rows: auto auto auto;
    }
    .ao-topbar { flex-direction: column; align-items: flex-start; gap: 16px; }
  }
`;

const TABS = ["all", "pending", "approved", "denied"];

function AdminOrders() {
  const { currentUser } = useAuth();
  const [orders, setOrders]       = useState([]);
  const [loading, setLoading]     = useState(true);
  const [activeTab, setActiveTab] = useState("all");
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (!currentUser) return;
    const fetchOrders = async () => {
      try {
        const snapshot = await getDocs(collection(db, "orders"));
        setOrders(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
      } catch (err) {
        console.error("Error fetching orders:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [currentUser]);

  const updateOrderStatus = async (id, status) => {
    try {
      // If approving an order, decrement product quantities
      if (status === "approved") {
        const orderDoc = await getDoc(doc(db, "orders", id));
        if (orderDoc.exists()) {
          const orderData = orderDoc.data();
          const items = orderData.items || [];

          // Update each product's quantity
          for (const item of items) {
            const productRef = doc(db, "products", item.id);
            const productDoc = await getDoc(productRef);
            if (productDoc.exists()) {
              const currentQuantity = productDoc.data().quantity || 0;
              const newQuantity = Math.max(0, currentQuantity - item.quantity);
              await updateDoc(productRef, {
                quantity: newQuantity,
                inStock: newQuantity > 0
              });
            }
          }
        }
      }

      await updateDoc(doc(db, "orders", id), { status });
      setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    } catch (err) {
      console.error("Error updating order:", err);
    }
  };

  const clearHistory = async () => {
    try {
      const snapshot = await getDocs(collection(db, "orders"));
      const toDelete = snapshot.docs.filter((d) => {
        const s = d.data().status;
        return s === "approved" || s === "denied";
      });
      await Promise.all(toDelete.map((d) => deleteDoc(doc(db, "orders", d.id))));
      setOrders((prev) => prev.filter((o) => o.status !== "approved" && o.status !== "denied"));
      setShowModal(false);
    } catch (err) {
      console.error("Error clearing history:", err);
    }
  };

  if (!currentUser) return <Navigate to="/login" />;

  if (loading) return (
    <div className="ao-loading">
      <style>{styles}</style>
      <div className="ao-loading-label">Fetching orders</div>
      <div className="ao-loading-bar" />
    </div>
  );

  const countOf = (tab) =>
    tab === "all" ? orders.length : orders.filter((o) => (o.status || "pending") === tab).length;

  const filtered = activeTab === "all"
    ? orders
    : orders.filter((o) => (o.status || "pending") === activeTab);

  const shortId = (id) => id.slice(0, 8).toUpperCase();

  return (
    <div className="ao-root">
      <style>{styles}</style>

      <div className="ao-layout">
        <div className="ao-stripe" />

        <main className="ao-main">

          {/* Top bar */}
          <div className="ao-topbar">
            <div>
              <div className="ao-label">Admin Panel</div>
              <div className="ao-title">Orders</div>
              <div className="ao-meta">{orders.length} total orders across all statuses</div>
            </div>
            <button className="ao-clear-btn" onClick={() => setShowModal(true)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/>
              </svg>
              Clear History
            </button>
          </div>

          {/* Stats */}
          <div className="ao-stats">
            {TABS.map((tab) => (
              <div key={tab} className={`ao-stat ${tab}`} onClick={() => setActiveTab(tab)} style={{ cursor: "pointer" }}>
                <div className="ao-stat-num">{countOf(tab)}</div>
                <div className="ao-stat-label">{tab === "all" ? "Total" : tab}</div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="ao-tabs">
            {TABS.map((tab) => (
              <button
                key={tab}
                className={`ao-tab ${activeTab === tab ? "active" : ""}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                <span className="ao-tab-count">{countOf(tab)}</span>
              </button>
            ))}
          </div>

          {/* Orders */}
          {filtered.length === 0 ? (
            <div className="ao-empty">
              <div className="ao-empty-icon">📭</div>
              <div className="ao-empty-title">No orders here</div>
              <div className="ao-empty-sub">Orders in this category will appear here.</div>
            </div>
          ) : (
            <div className="ao-list">
              {filtered.map((order, i) => {
                const status = order.status || "pending";
                return (
                  <div
                    key={order.id}
                    className={`ao-card ${status}`}
                    style={{ animationDelay: `${i * 40}ms` }}
                  >
                    {/* ID */}
                    <div>
                      <div className="ao-order-id">#{shortId(order.id)}</div>
                      <div className="ao-order-user">{order.userId?.slice(0, 14) || "unknown"}…</div>
                    </div>

                    {/* Items */}
                    <div className="ao-items">
                      {order.items?.length > 0
                        ? order.items.map((item, idx) => (
                            <div key={item.id || idx} className="ao-item">
                              {item.brand || "—"} {item.model || ""}
                              <span className="ao-item-qty">×{item.quantity ?? 1}</span>
                            </div>
                          ))
                        : <div className="ao-item">No items</div>
                      }
                    </div>

                    {/* Total */}
                    <div>
                      <div className="ao-total-label">Total</div>
                      <div className="ao-total">${order.total ?? 0}</div>
                    </div>

                    {/* Status */}
                    <div>
                      <span className={`ao-badge ${status}`}>
                        <span className="ao-badge-dot" />
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="ao-actions">
                      {status === "pending" ? (
                        <>
                          <button className="ao-btn-approve" onClick={() => updateOrderStatus(order.id, "approved")}>
                            ✓ Approve
                          </button>
                          <button className="ao-btn-deny" onClick={() => updateOrderStatus(order.id, "denied")}>
                            ✕ Deny
                          </button>
                        </>
                      ) : (
                        <span className="ao-resolved">resolved</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>

      {/* Confirm Modal */}
      {showModal && (
        <div className="ao-overlay" onClick={() => setShowModal(false)}>
          <div className="ao-modal" onClick={(e) => e.stopPropagation()}>
            <div className="ao-modal-eyebrow">⚠ Destructive Action</div>
            <div className="ao-modal-title">Clear Order History</div>
            <div className="ao-modal-desc">
              This will permanently delete all <strong>approved</strong> and{" "}
              <strong>denied</strong> orders. Pending orders will not be affected.
              This action cannot be undone.
            </div>
            <div className="ao-modal-actions">
              <button className="ao-modal-cancel" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="ao-modal-confirm" onClick={clearHistory}>Yes, Clear History</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminOrders;