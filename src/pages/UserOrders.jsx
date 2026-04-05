import React, { useEffect, useState } from "react";
import { collection, getDocs, query, where, updateDoc, doc } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../contexts/AuthContext";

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
    --pink-lo:    #e879b814;
    --green:      #4ade80;
    --green-lo:   #4ade8014;
    --yellow:     #fbbf24;
    --yellow-lo:  #fbbf2414;
    --red:        #f87171;
    --red-lo:     #f8717114;
  }

  .uo-root {
    font-family: 'Manrope', sans-serif;
    background: var(--bg);
    min-height: 100vh;
    color: var(--text);
  }

  /* HERO */
  .uo-hero {
    position: relative;
    padding: 80px 56px 60px;
    overflow: hidden;
    border-bottom: 1px solid var(--border);
  }

  .uo-hero-orb1 {
    position: absolute;
    top: -80px; right: -60px;
    width: 420px; height: 420px;
    border-radius: 50%;
    background: radial-gradient(circle, #9b7dff18 0%, transparent 70%);
    pointer-events: none;
  }

  .uo-hero-orb2 {
    position: absolute;
    bottom: -100px; left: 30%;
    width: 300px; height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, #e879b80e 0%, transparent 70%);
    pointer-events: none;
  }

  .uo-hero-grid {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(var(--border) 1px, transparent 1px),
      linear-gradient(90deg, var(--border) 1px, transparent 1px);
    background-size: 48px 48px;
    mask-image: radial-gradient(ellipse 80% 100% at 50% 0%, black 30%, transparent 100%);
    opacity: 0.4;
    pointer-events: none;
  }

  .uo-hero-inner {
    position: relative;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 24px;
  }

  .uo-badge {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    background: var(--accent-lo);
    border: 1px solid var(--accent-md);
    border-radius: 30px;
    padding: 5px 14px 5px 8px;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--accent2);
    margin-bottom: 22px;
  }

  .uo-badge-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: var(--accent);
    box-shadow: 0 0 8px var(--accent);
    animation: uo-pulse 2s ease-in-out infinite;
  }

  @keyframes uo-pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50%       { opacity: 0.5; transform: scale(0.8); }
  }

  .uo-hero-title {
    font-family: 'Fraunces', serif;
    font-size: 58px;
    font-weight: 800;
    line-height: 1.0;
    letter-spacing: -2px;
    color: var(--text);
    margin-bottom: 16px;
  }

  .uo-hero-title span {
    font-style: italic;
    background: linear-gradient(130deg, var(--accent) 0%, var(--pink) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .uo-hero-sub {
    font-size: 14px;
    font-weight: 300;
    color: var(--text-dim);
    line-height: 1.7;
    max-width: 400px;
  }

  .uo-btn-clear {
    flex-shrink: 0;
    align-self: flex-end;
    padding: 11px 22px;
    background: none;
    border: 1px solid var(--red-lo);
    border-color: #f8717144;
    border-radius: 10px;
    font-family: 'Manrope', sans-serif;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.06em;
    color: var(--red);
    cursor: pointer;
    transition: background 0.2s, border-color 0.2s;
  }

  .uo-btn-clear:hover { background: #f8717111; border-color: var(--red); }
  .uo-btn-clear:disabled { opacity: 0.4; cursor: not-allowed; }

  /* BODY */
  .uo-body {
    padding: 40px 56px 80px;
  }

  /* SKELETON */
  .uo-skel-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 16px;
  }

  .uo-skel-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 22px 20px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .uo-skel-line {
    height: 10px;
    border-radius: 5px;
    background: linear-gradient(90deg, var(--surface) 25%, var(--surface2) 50%, var(--surface) 75%);
    background-size: 200% 100%;
    animation: uo-shim 1.5s infinite;
  }

  .uo-skel-line.short  { width: 30%; }
  .uo-skel-line.medium { width: 55%; }
  .uo-skel-line.long   { width: 80%; }

  @keyframes uo-shim {
    0%   { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }

  /* EMPTY */
  .uo-empty {
    padding: 100px 20px;
    text-align: center;
  }

  .uo-empty-icon {
    font-size: 48px;
    margin-bottom: 20px;
    opacity: 0.3;
    display: block;
  }

  .uo-empty-title {
    font-family: 'Fraunces', serif;
    font-size: 22px;
    font-weight: 700;
    color: var(--text-dim);
    margin-bottom: 8px;
  }

  .uo-empty-sub {
    font-size: 13px;
    color: var(--muted);
    font-weight: 300;
  }

  /* GRID */
  .uo-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
    gap: 16px;
  }

  /* CARD */
  .uo-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    transition: border-color 0.2s, transform 0.2s, box-shadow 0.2s;
    animation: uo-rise 0.38s ease both;
  }

  .uo-card:hover {
    border-color: var(--accent-md);
    transform: translateY(-3px);
    box-shadow: 0 12px 40px #9b7dff18;
  }

  @keyframes uo-rise {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* CARD HEADER */
  .uo-card-head {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    padding: 18px 20px 14px;
    gap: 10px;
  }

  .uo-order-id {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.1em;
    color: var(--accent2);
    background: var(--accent-lo);
    border: 1px solid var(--accent-md);
    border-radius: 6px;
    padding: 3px 9px;
    display: inline-block;
    margin-bottom: 6px;
  }

  .uo-order-date {
    font-size: 11px;
    color: var(--muted);
    font-weight: 400;
  }

  /* STATUS BADGES */
  .uo-status {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    padding: 4px 10px;
    border-radius: 20px;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    white-space: nowrap;
    flex-shrink: 0;
  }

  .uo-status::before {
    content: '';
    width: 5px; height: 5px;
    border-radius: 50%;
    background: currentColor;
  }

  .uo-status.approved { background: var(--green-lo);  color: var(--green);  border: 1px solid #4ade8044; }
  .uo-status.denied   { background: var(--red-lo);    color: var(--red);    border: 1px solid #f8717144; }
  .uo-status.pending  { background: var(--yellow-lo); color: var(--yellow); border: 1px solid #fbbf2444; }

  /* DIVIDER */
  .uo-divider {
    height: 1px;
    background: var(--border);
    margin: 0 20px;
  }

  /* ITEMS */
  .uo-items {
    padding: 14px 20px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    flex: 1;
  }

  .uo-item-row {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .uo-item-icon {
    width: 36px; height: 36px;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 9px;
    display: flex; align-items: center; justify-content: center;
    font-size: 15px;
    flex-shrink: 0;
  }

  .uo-item-info { flex: 1; min-width: 0; }

  .uo-item-name {
    display: block;
    font-size: 12px;
    font-weight: 600;
    color: var(--text);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    margin-bottom: 3px;
  }

  .uo-item-qty {
    display: block;
    font-size: 11px;
    color: var(--muted);
  }

  .uo-item-price {
    font-size: 13px;
    font-weight: 700;
    color: var(--text-dim);
  }

  .uo-no-items {
    font-size: 12px;
    color: var(--muted);
    font-style: italic;
  }

  /* CARD FOOTER */
  .uo-card-foot {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 14px 20px;
    border-top: 1px solid var(--border);
    background: var(--bg2);
    margin-top: auto;
  }

  .uo-foot-label {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--muted);
  }

  .uo-foot-total {
    font-family: 'Fraunces', serif;
    font-size: 20px;
    font-weight: 800;
    background: linear-gradient(130deg, var(--accent) 0%, var(--pink) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  /* TOAST */
  .uo-toast {
    position: fixed;
    bottom: 28px;
    right: 28px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 13px 18px;
    font-size: 12px;
    font-weight: 600;
    color: var(--text-dim);
    box-shadow: 0 8px 32px #00000066;
    z-index: 999;
    animation: uo-rise 0.25s ease;
  }

  .uo-toast.success { border-color: #4ade8044; }
  .uo-toast.error   { border-color: #f8717144; color: var(--red); }

  @media (max-width: 700px) {
    .uo-hero  { padding: 52px 24px 44px; }
    .uo-hero-title { font-size: 38px; }
    .uo-body  { padding: 28px 20px 60px; }
    .uo-grid  { grid-template-columns: 1fr; }
  }
`;

function UserOrders() {
  const { currentUser } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [clearing, setClearing] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "", type: "" });

  const showToast = (message, type) => {
    setToast({ show: true, message, type: type || "success" });
    setTimeout(() => setToast({ show: false, message: "", type: "" }), 3000);
  };

  useEffect(() => {
    if (!currentUser) return;
    const fetchOrders = async () => {
      try {
        const q = query(
          collection(db, "orders"),
          where("userId", "==", currentUser.uid)
        );
        const snapshot = await getDocs(q);
        setOrders(snapshot.docs.map(d => ({
          id: d.id,
          ...d.data(),
          items: d.data().items || [],
        })));
      } catch (error) {
        console.error(error);
        showToast("Failed to load orders.", "error");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [currentUser]);

  const clearHistory = async () => {
    if (!window.confirm("Clear all order history? This cannot be undone.")) return;
    setClearing(true);
    try {
      await Promise.all(
        orders
          .filter(o => !o.hidden)
          .map(o => updateDoc(doc(db, "orders", o.id), { hidden: true }))
      );
      setOrders(prev => prev.map(o => ({ ...o, hidden: true })));
      showToast("Order history cleared.", "success");
    } catch (error) {
      console.error(error);
      showToast("Failed to clear history.", "error");
    } finally {
      setClearing(false);
    }
  };

  const statusMap = {
    approved: "approved",
    denied:   "denied",
    pending:  "pending",
  };

  const statusLabel = {
    approved: "Approved",
    denied:   "Denied",
    pending:  "Pending",
  };

  const visibleOrders = orders.filter(o => !o.hidden);

  /* Not logged in */
  if (!currentUser) {
    return (
      <div className="uo-root">
        <style>{styles}</style>
        <section className="uo-hero">
          <div className="uo-hero-orb1" /><div className="uo-hero-orb2" /><div className="uo-hero-grid" />
          <div className="uo-hero-inner">
            <div>
              <div className="uo-badge"><div className="uo-badge-dot" />Order History</div>
              <h1 className="uo-hero-title">My<br /><span>Orders</span></h1>
            </div>
          </div>
        </section>
        <div className="uo-body">
          <div className="uo-empty">
            <span className="uo-empty-icon">🔒</span>
            <div className="uo-empty-title">Sign in to view orders</div>
            <p className="uo-empty-sub">Your order history will appear here once you are logged in.</p>
          </div>
        </div>
      </div>
    );
  }

  /* Loading */
  if (loading) {
    return (
      <div className="uo-root">
        <style>{styles}</style>
        <section className="uo-hero">
          <div className="uo-hero-orb1" /><div className="uo-hero-orb2" /><div className="uo-hero-grid" />
          <div className="uo-hero-inner">
            <div>
              <div className="uo-badge"><div className="uo-badge-dot" />Order History</div>
              <h1 className="uo-hero-title">My<br /><span>Orders</span></h1>
            </div>
          </div>
        </section>
        <div className="uo-body">
          <div className="uo-skel-grid">
            {[1,2,3,4].map(i => (
              <div key={i} className="uo-skel-card">
                <div className="uo-skel-line short" />
                <div className="uo-skel-line medium" />
                <div className="uo-skel-line long" />
                <div className="uo-skel-line medium" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="uo-root">
      <style>{styles}</style>

      <section className="uo-hero">
        <div className="uo-hero-orb1" />
        <div className="uo-hero-orb2" />
        <div className="uo-hero-grid" />
        <div className="uo-hero-inner">
          <div>
            <div className="uo-badge"><div className="uo-badge-dot" />Order History</div>
            <h1 className="uo-hero-title">My<br /><span>Orders</span></h1>
            <p className="uo-hero-sub">
              {visibleOrders.length === 0
                ? "No orders placed yet."
                : visibleOrders.length + " order" + (visibleOrders.length !== 1 ? "s" : "") + " found."}
            </p>
          </div>
          {visibleOrders.length > 0 && (
            <button
              className="uo-btn-clear"
              onClick={clearHistory}
              disabled={clearing}
            >
              {clearing ? "Clearing..." : "Clear History"}
            </button>
          )}
        </div>
      </section>

      <div className="uo-body">
        {visibleOrders.length === 0 ? (
          <div className="uo-empty">
            <span className="uo-empty-icon">🗒️</span>
            <div className="uo-empty-title">No orders yet</div>
            <p className="uo-empty-sub">Your past orders will show up here once you place one.</p>
          </div>
        ) : (
          <div className="uo-grid">
            {visibleOrders.map(function(order, i) {
              const status = statusMap[order.status] || "pending";
              return (
                <div
                  key={order.id}
                  className="uo-card"
                  style={{ animationDelay: (i * 35) + "ms" }}
                >
                  <div className="uo-card-head">
                    <div>
                      <span className="uo-order-id">{"#" + order.id.slice(0, 8).toUpperCase()}</span>
                      {order.createdAt && order.createdAt.toDate && (
                        <div className="uo-order-date">
                          {order.createdAt.toDate().toLocaleDateString("en-US", {
                            month: "short", day: "numeric", year: "numeric"
                          })}
                        </div>
                      )}
                    </div>
                    <span className={"uo-status " + status}>
                      {statusLabel[status]}
                    </span>
                  </div>

                  <div className="uo-divider" />

                  <div className="uo-items">
                    {order.items.length > 0 ? (
                      order.items.map(function(item, idx) {
                        return (
                          <div key={item.id || idx} className="uo-item-row">
                            <div className="uo-item-icon">📱</div>
                            <div className="uo-item-info">
                              <span className="uo-item-name">
                                {item.brand || "Unknown"} {item.model || ""}
                              </span>
                              <span className="uo-item-qty">Qty: {item.quantity || 1}</span>
                            </div>
                            {item.price && (
                              <span className="uo-item-price">
                                {"$" + (item.price * (item.quantity || 1)).toFixed(2)}
                              </span>
                            )}
                          </div>
                        );
                      })
                    ) : (
                      <p className="uo-no-items">No item details available.</p>
                    )}
                  </div>

                  <div className="uo-card-foot">
                    <span className="uo-foot-label">Order Total</span>
                    <span className="uo-foot-total">{"$" + Number(order.total || 0).toFixed(2)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {toast.show && (
        <div className={"uo-toast " + toast.type}>
          {toast.message}
        </div>
      )}
    </div>
  );
}

export default UserOrders;