import React, { useState, useEffect, useMemo } from "react";
import { useCart } from "../contexts/CartContext";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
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
  }

  .ct-root {
    font-family: 'Manrope', sans-serif;
    background: var(--bg);
    min-height: 100vh;
    color: var(--text);
  }

  .ct-hero {
    position: relative;
    padding: 80px 56px 60px;
    overflow: hidden;
    border-bottom: 1px solid var(--border);
  }

  .ct-hero-orb1 {
    position: absolute;
    top: -80px; right: -60px;
    width: 420px; height: 420px;
    border-radius: 50%;
    background: radial-gradient(circle, #9b7dff18 0%, transparent 70%);
    pointer-events: none;
  }

  .ct-hero-orb2 {
    position: absolute;
    bottom: -100px; left: 30%;
    width: 300px; height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, #e879b80e 0%, transparent 70%);
    pointer-events: none;
  }

  .ct-hero-grid {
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

  .ct-hero-inner { position: relative; }

  .ct-badge {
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

  .ct-badge-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: var(--accent);
    box-shadow: 0 0 8px var(--accent);
    animation: ct-pulse 2s ease-in-out infinite;
  }

  @keyframes ct-pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50%       { opacity: 0.5; transform: scale(0.8); }
  }

  .ct-hero-title {
    font-family: 'Fraunces', serif;
    font-size: 58px;
    font-weight: 800;
    line-height: 1.0;
    letter-spacing: -2px;
    color: var(--text);
    margin-bottom: 16px;
  }

  .ct-hero-title span {
    font-style: italic;
    background: linear-gradient(130deg, var(--accent) 0%, var(--pink) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .ct-hero-sub {
    font-size: 14px;
    font-weight: 300;
    color: var(--text-dim);
    line-height: 1.7;
    max-width: 440px;
  }

  .ct-body {
    padding: 40px 56px 80px;
    max-width: 860px;
  }

  .ct-empty {
    padding: 100px 20px;
    text-align: center;
  }

  .ct-empty-icon {
    font-size: 48px;
    margin-bottom: 20px;
    opacity: 0.3;
    display: block;
  }

  .ct-empty-title {
    font-family: 'Fraunces', serif;
    font-size: 22px;
    font-weight: 700;
    color: var(--text-dim);
    margin-bottom: 8px;
  }

  .ct-empty-sub {
    font-size: 13px;
    color: var(--muted);
    font-weight: 300;
  }

  .ct-items {
    display: flex;
    flex-direction: column;
    gap: 0;
    margin-bottom: 8px;
  }

  .ct-item {
    display: flex;
    align-items: center;
    gap: 18px;
    padding: 20px 0;
    border-bottom: 1px solid var(--border);
    animation: ct-rise 0.3s ease both;
  }

  @keyframes ct-rise {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .ct-item-icon {
    width: 42px; height: 42px;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    font-size: 18px;
    flex-shrink: 0;
  }

  .ct-item-meta { flex: 1; min-width: 0; }

  .ct-item-name {
    font-size: 13px;
    font-weight: 600;
    color: var(--text);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    margin-bottom: 4px;
  }

  .ct-item-unit {
    font-size: 11px;
    color: var(--muted);
    font-weight: 400;
  }

  .ct-item-unit span { color: var(--accent2); font-weight: 600; }

  .ct-item-qty {
    display: flex;
    align-items: center;
    gap: 10px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 6px 12px;
  }

  .ct-qty-btn {
    background: none;
    border: none;
    color: var(--muted);
    font-size: 16px;
    cursor: pointer;
    padding: 0;
    line-height: 1;
    transition: color 0.15s;
    display: flex; align-items: center;
  }

  .ct-qty-btn:hover { color: var(--accent2); }

  .ct-qty-val {
    font-size: 13px;
    font-weight: 700;
    color: var(--text);
    min-width: 18px;
    text-align: center;
  }

  .ct-item-total {
    font-size: 14px;
    font-weight: 700;
    color: var(--text);
    min-width: 80px;
    text-align: right;
  }

  .ct-discount {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px 0;
    border-bottom: 1px solid var(--border);
  }

  .ct-discount label {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--muted);
  }

  .ct-discount select {
    font-family: 'Manrope', sans-serif;
    font-size: 12px;
    font-weight: 600;
    color: var(--text-dim);
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 7px 28px 7px 12px;
    cursor: pointer;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
    appearance: none;
    -webkit-appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%234a4568'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 10px center;
  }

  .ct-discount select:focus {
    border-color: var(--accent-md);
    box-shadow: 0 0 0 3px var(--accent-glo);
  }

  .ct-summary {
    margin-top: 20px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 22px 24px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 20px;
  }

  .ct-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 12px;
    color: var(--muted);
    font-weight: 500;
  }

  .ct-row.discount-row { color: var(--green); }

  .ct-row.total-row {
    font-size: 14px;
    font-weight: 700;
    color: var(--text);
    padding-top: 14px;
    margin-top: 4px;
    border-top: 1px solid var(--border);
  }

  .ct-total-amt {
    font-family: 'Fraunces', serif;
    font-size: 22px;
    font-weight: 800;
    background: linear-gradient(130deg, var(--accent) 0%, var(--pink) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .ct-actions {
    display: flex;
    gap: 10px;
  }

  .ct-btn-place {
    flex: 1;
    padding: 13px 20px;
    background: linear-gradient(135deg, var(--accent), var(--pink));
    color: #fff;
    border: none;
    border-radius: 10px;
    font-family: 'Manrope', sans-serif;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    cursor: pointer;
    transition: opacity 0.2s, transform 0.15s;
    position: relative;
    overflow: hidden;
  }

  .ct-btn-place::after {
    content: '';
    position: absolute;
    inset: 0;
    background: white;
    opacity: 0;
    transition: opacity 0.2s;
  }

  .ct-btn-place:hover:not(:disabled)::after { opacity: 0.08; }
  .ct-btn-place:active:not(:disabled) { transform: scale(0.98); }
  .ct-btn-place:disabled { opacity: 0.4; cursor: not-allowed; }

  .ct-btn-clear {
    padding: 13px 20px;
    background: none;
    border: 1px solid var(--border);
    border-radius: 10px;
    font-family: 'Manrope', sans-serif;
    font-size: 12px;
    font-weight: 600;
    color: var(--muted);
    cursor: pointer;
    transition: border-color 0.2s, color 0.2s;
  }

  .ct-btn-clear:hover {
    border-color: #f8717144;
    color: #f87171;
  }

  .ct-toast {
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
    animation: ct-rise 0.25s ease;
  }

  .ct-toast.success { border-color: #4ade8044; }
  .ct-toast.error   { border-color: #f8717144; color: #f87171; }

  @media (max-width: 700px) {
    .ct-hero       { padding: 52px 24px 44px; }
    .ct-hero-title { font-size: 38px; }
    .ct-body       { padding: 28px 20px 60px; }
  }
`;

function Cart() {
  const { cartItems, addToCart, removeFromCart, clearCart, totalPrice } = useCart();
  const { currentUser } = useAuth();

  const [loading, setLoading] = useState(false);
  const [selectedDiscount, setSelectedDiscount] = useState(0);
  const [discountWarning, setDiscountWarning] = useState("");
  const [toast, setToast] = useState({ show: false, message: "", type: "" });

  const showToast = (message, type) => {
    setToast({ show: true, message, type: type || "success" });
    setTimeout(() => setToast({ show: false, message: "", type: "" }), 3000);
  };

  const handleOrder = async () => {
    if (!currentUser) {
      showToast("Please log in to place an order", "error");
      return;
    }

    const invalidItem = cartItems.find((item) => item.quantity > (item.stock ?? item.quantity));
    if (invalidItem) {
      showToast(
        `Cannot place order. Only ${invalidItem.stock ?? 0} of ${invalidItem.brand} ${invalidItem.model} are available.`,
        "error"
      );
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, "orders"), {
        userId: currentUser.uid,
        items: cartItems,
        total: finalTotal,
        originalTotal: totalPrice,
        discount: selectedDiscount,
        discountAmount: discountAmount,
        status: "pending",
        createdAt: serverTimestamp(),
      });
      showToast("Order placed successfully!", "success");
      clearCart();
      setSelectedDiscount(0);
      setDiscountWarning("");
    } catch (err) {
      console.error(err);
      showToast("Failed to place order. Try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const discountOptions = useMemo(() => [
    { value: 0, label: "No discount", available: true, condition: "No discount" },
    { value: 10, label: "10% off - 2+ items", available: totalItems >= 2, condition: "Buy 2 or more items" },
    { value: 15, label: "15% off - subtotal ≥ $500", available: totalPrice >= 500, condition: "Spend $500 or more" },
    { value: 20, label: "20% off - 2+ items + subtotal ≥ $500", available: totalItems >= 2 && totalPrice >= 500, condition: "Buy 2+ items and spend $500+" },
  ], [totalItems, totalPrice]);

  useEffect(() => {
    const currentOption = discountOptions.find((option) => option.value === selectedDiscount);
    if (currentOption && !currentOption.available) {
      setSelectedDiscount(0);
      setDiscountWarning("Selected discount no longer applies to your cart.");
    } else {
      setDiscountWarning("");
    }
  }, [selectedDiscount, discountOptions]);

  const discountAmount = totalPrice * (selectedDiscount / 100);
  const finalTotal = totalPrice - discountAmount;

  return (
    <div>
      <style>{styles}</style>

      <div className="ct-root">

        <section className="ct-hero">
          <div className="ct-hero-orb1" />
          <div className="ct-hero-orb2" />
          <div className="ct-hero-grid" />
          <div className="ct-hero-inner">
            <div className="ct-badge">
              <div className="ct-badge-dot" />
              Your Order
            </div>
            <h1 className="ct-hero-title">
              Shopping<br /><span>Cart</span>
            </h1>
            <p className="ct-hero-sub">
              Review your selected items and place your order below.
            </p>
          </div>
        </section>

        <div className="ct-body">
          {cartItems.length === 0 ? (
            <div className="ct-empty">
              <span className="ct-empty-icon">🛒</span>
              <div className="ct-empty-title">Your cart is empty</div>
              <p className="ct-empty-sub">Add some products to get started</p>
            </div>
          ) : (
            <div>
              <div className="ct-items">
                {cartItems.map(function(item, i) {
                  return (
                    <div
                      key={item.id}
                      className="ct-item"
                      style={{ animationDelay: (i * 35) + "ms" }}
                    >
                      <div className="ct-item-icon">📱</div>

                      <div className="ct-item-meta">
                        <p className="ct-item-name">{item.brand} {item.model}</p>
                        <p className="ct-item-unit">
                          <span>${item.price}</span> per unit
                        </p>
                      </div>

                      <div className="ct-item-qty">
                        <button
                          className="ct-qty-btn"
                          onClick={() => removeFromCart(item.id)}
                          aria-label="Decrease quantity"
                        >-</button>
                        <span className="ct-qty-val">{item.quantity}</span>
                        <button
                          className="ct-qty-btn"
                          onClick={() => {
                            const result = addToCart(item);
                            if (!result.success) {
                              showToast(result.message, "error");
                            }
                          }}
                          aria-label="Increase quantity"
                          disabled={item.quantity >= (item.stock ?? item.quantity)}
                          style={{ opacity: item.quantity >= (item.stock ?? item.quantity) ? 0.45 : 1 }}
                        >+</button>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                        <div className="ct-item-total">
                          ${(item.price * item.quantity).toLocaleString()}
                        </div>
                        <div style={{ fontSize: '10px', color: '#a1a1aa', marginTop: '4px' }}>
                          {item.stock != null ? `${item.stock - item.quantity} left in stock` : ""}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="ct-discount">
                <label htmlFor="discount-select">Choose Discount</label>
                <select
                  id="discount-select"
                  value={selectedDiscount}
                  onChange={(e) => {
                    const value = Number(e.target.value);
                    const option = discountOptions.find((item) => item.value === value);
                    if (option?.available) {
                      setSelectedDiscount(value);
                      setDiscountWarning("");
                    } else {
                      setSelectedDiscount(0);
                      setDiscountWarning("You must meet the discount conditions before applying this option.");
                    }
                  }}
                >
                  {discountOptions.map((option) => (
                    <option key={option.value} value={option.value} disabled={!option.available}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <div style={{ fontSize: '12px', color: 'var(--text-dim)', marginTop: '8px' }}>
                  {selectedDiscount > 0
                    ? `${selectedDiscount}% off — ${discountOptions.find((opt) => opt.value === selectedDiscount)?.condition}`
                    : 'Select a discount based on cart quantity or subtotal.'}
                </div>
                {discountWarning && (
                  <div style={{ color: '#fca5a5', fontSize: '12px', marginTop: '6px' }}>
                    {discountWarning}
                  </div>
                )}
              </div>

              <div className="ct-summary">
                <div className="ct-row">
                  <span>Subtotal ({totalItems} item{totalItems !== 1 ? "s" : ""})</span>
                  <span>${totalPrice.toLocaleString()}</span>
                </div>

                {selectedDiscount > 0 && (
                  <div className="ct-row discount-row">
                    <span>Discount ({selectedDiscount}%)</span>
                    <span>-${discountAmount.toLocaleString()}</span>
                  </div>
                )}

                <div className="ct-row">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>

                <div className="ct-row total-row">
                  <span>Total</span>
                  <span className="ct-total-amt">${finalTotal.toLocaleString()}</span>
                </div>
              </div>

              <div className="ct-actions">
                <button
                  className="ct-btn-place"
                  onClick={handleOrder}
                  disabled={loading}
                >
                  {loading ? "Placing Order..." : "Place Order"}
                </button>
                <button className="ct-btn-clear" onClick={clearCart}>
                  Clear Cart
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {toast.show && (
        <div className={"ct-toast " + toast.type}>
          {toast.message}
        </div>
      )}
    </div>
  );
}

export default Cart;