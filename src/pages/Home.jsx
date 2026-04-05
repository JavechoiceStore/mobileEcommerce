import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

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
  }

  .h-root {
    font-family: 'Manrope', sans-serif;
    background: var(--bg);
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    position: relative;
    color: var(--text);
  }

  /* BACKGROUND */
  .h-grid-bg {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(var(--border) 1px, transparent 1px),
      linear-gradient(90deg, var(--border) 1px, transparent 1px);
    background-size: 48px 48px;
    mask-image: radial-gradient(ellipse 80% 60% at 50% 0%, black 0%, transparent 100%);
    opacity: 0.4;
    pointer-events: none;
  }

  .h-orb1 {
    position: absolute;
    top: -80px; left: 50%;
    transform: translateX(-50%);
    width: 700px; height: 400px;
    background: radial-gradient(ellipse, #9b7dff14 0%, transparent 65%);
    pointer-events: none;
  }

  .h-orb2 {
    position: absolute;
    bottom: 0; right: -100px;
    width: 500px; height: 500px;
    background: radial-gradient(ellipse, #e879b80a 0%, transparent 65%);
    pointer-events: none;
  }

  /* NAV */
  .h-nav {
    position: relative;
    z-index: 10;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 56px;
    height: 64px;
    border-bottom: 1px solid var(--border);
    background: var(--bg);
  }

  /* MAIN BODY */
  .h-body {
    flex: 1;
    display: grid;
    grid-template-columns: 1fr 420px;
    align-items: center;
    gap: 0;
    padding: 0 56px;
    position: relative;
    z-index: 1;
    max-width: 1200px;
    margin: 0 auto;
    width: 100%;
  }

  /* LEFT CONTENT */
  .h-content { padding: 80px 0; }

  .h-badge {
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
    margin-bottom: 28px;
    animation: h-rise 0.5s ease both;
  }

  .h-badge-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: var(--green);
    box-shadow: 0 0 8px var(--green);
    animation: h-pulse 2s ease-in-out infinite;
  }

  @keyframes h-pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50%       { opacity: 0.5; transform: scale(0.8); }
  }

  .h-title {
    font-family: 'Fraunces', serif;
    font-size: clamp(44px, 5.5vw, 68px);
    font-weight: 800;
    color: var(--text);
    letter-spacing: -2px;
    line-height: 1.0;
    margin-bottom: 22px;
    animation: h-rise 0.5s 0.08s ease both;
  }

  .h-title span {
    font-style: italic;
    background: linear-gradient(130deg, var(--accent) 0%, var(--pink) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .h-subtitle {
    font-size: 15px;
    line-height: 1.75;
    font-weight: 300;
    color: var(--text-dim);
    max-width: 420px;
    margin-bottom: 36px;
    animation: h-rise 0.5s 0.16s ease both;
  }

  .h-cta-row {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 40px;
    animation: h-rise 0.5s 0.24s ease both;
  }

  .h-btn-primary {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    background: linear-gradient(135deg, var(--accent), var(--pink));
    color: white;
    text-decoration: none;
    padding: 13px 24px;
    border-radius: 11px;
    font-family: 'Manrope', sans-serif;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    transition: opacity 0.2s, transform 0.15s;
    box-shadow: 0 4px 24px #9b7dff33;
    position: relative;
    overflow: hidden;
  }

  .h-btn-primary::after {
    content: '';
    position: absolute; inset: 0;
    background: white; opacity: 0;
    transition: opacity 0.2s;
  }

  .h-btn-primary:hover { transform: translateY(-1px); box-shadow: 0 8px 32px #9b7dff44; }
  .h-btn-primary:hover::after { opacity: 0.07; }
  .h-btn-primary:active { transform: translateY(0); }

  .h-btn-arrow { display: inline-block; transition: transform 0.2s; }
  .h-btn-primary:hover .h-btn-arrow { transform: translateX(3px); }

  .h-btn-secondary {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: transparent;
    border: 1px solid var(--border);
    color: var(--text-dim);
    text-decoration: none;
    padding: 12px 22px;
    border-radius: 11px;
    font-size: 13px;
    font-weight: 600;
    transition: all 0.2s;
  }

  .h-btn-secondary:hover { border-color: var(--accent-md); color: var(--text); background: var(--surface); }

  /* PILLS */
  .h-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    animation: h-rise 0.5s 0.32s ease both;
  }

  .h-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 20px;
    padding: 5px 12px;
    font-size: 11px;
    font-weight: 500;
    color: var(--muted);
  }

  .h-pill::before {
    content: '';
    width: 5px; height: 5px;
    border-radius: 50%;
    background: var(--green);
    box-shadow: 0 0 6px var(--green);
    flex-shrink: 0;
  }

  /* PHONE MOCKUP */
  .h-mockup-wrap {
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    height: 560px;
    animation: h-rise 0.6s 0.2s ease both;
  }

  .h-mockup-wrap::before {
    content: '';
    position: absolute;
    bottom: 40px; left: 50%;
    transform: translateX(-50%);
    width: 200px; height: 60px;
    background: #9b7dff33;
    border-radius: 50%;
    filter: blur(28px);
  }

  .h-phone {
    position: relative;
    width: 220px;
    animation: h-float 5s ease-in-out infinite;
  }

  @keyframes h-float {
    0%, 100% { transform: translateY(0px) rotate(-1.5deg); }
    50%       { transform: translateY(-18px) rotate(1deg); }
  }

  .h-phone-shell {
    width: 220px;
    height: 440px;
    background: linear-gradient(160deg, var(--surface2) 0%, var(--surface) 60%, var(--bg) 100%);
    border-radius: 42px;
    border: 1.5px solid var(--border-hi);
    position: relative;
    overflow: hidden;
    box-shadow:
      0 0 0 1px var(--bg),
      0 30px 80px #00000088,
      inset 0 1px 0 #3a3f5544;
  }

  .h-phone-shell::after {
    content: '';
    position: absolute;
    top: 0; left: 0; bottom: 0;
    width: 40%;
    background: linear-gradient(90deg, #ffffff05 0%, transparent 100%);
    border-radius: 42px 0 0 42px;
    pointer-events: none;
  }

  .h-phone-island {
    position: absolute;
    top: 14px; left: 50%;
    transform: translateX(-50%);
    width: 80px; height: 22px;
    background: var(--bg);
    border-radius: 20px;
    z-index: 5;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    padding-right: 8px;
  }

  .h-island-cam {
    width: 8px; height: 8px;
    border-radius: 50%;
    background: var(--surface);
    border: 1px solid var(--border);
    position: relative;
  }

  .h-island-cam::after {
    content: '';
    position: absolute;
    top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    width: 3px; height: 3px;
    border-radius: 50%;
    background: var(--bg);
  }

  .h-phone-screen {
    position: absolute;
    inset: 0;
    background: linear-gradient(160deg, var(--bg2) 0%, var(--bg) 100%);
    display: flex;
    flex-direction: column;
    padding: 52px 16px 24px;
    gap: 10px;
    overflow: hidden;
  }

  .h-phone-status {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 4px;
    margin-bottom: 4px;
  }

  .h-phone-time {
    font-family: 'Fraunces', serif;
    font-size: 11px;
    font-weight: 700;
    color: var(--text);
    letter-spacing: -0.02em;
  }

  .h-phone-icons {
    display: flex;
    gap: 4px;
    font-size: 9px;
    color: var(--text-dim);
  }

  /* Product card inside phone */
  .h-phone-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    overflow: hidden;
    flex: 1;
  }

  .h-phone-card-img {
    height: 110px;
    background: linear-gradient(135deg, var(--surface) 0%, var(--surface2) 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 44px;
    position: relative;
    overflow: hidden;
  }

  .h-phone-card-img::after {
    content: '';
    position: absolute;
    bottom: 0; left: 0; right: 0;
    height: 40px;
    background: linear-gradient(transparent, var(--surface));
  }

  .h-phone-card-body { padding: 10px 12px; }

  .h-phone-card-brand {
    font-size: 9px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: var(--accent);
    margin-bottom: 3px;
  }

  .h-phone-card-name {
    font-family: 'Fraunces', serif;
    font-size: 12px;
    font-weight: 700;
    color: var(--text);
    margin-bottom: 10px;
  }

  .h-phone-card-foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .h-phone-price {
    font-family: 'Fraunces', serif;
    font-size: 15px;
    font-weight: 800;
    background: linear-gradient(130deg, var(--accent) 0%, var(--pink) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .h-phone-add {
    width: 26px; height: 26px;
    border-radius: 8px;
    background: linear-gradient(135deg, var(--accent), var(--pink));
    display: flex; align-items: center; justify-content: center;
    font-size: 16px;
    color: white;
    font-weight: 700;
    line-height: 1;
  }

  .h-phone-mini-cards {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }

  .h-phone-mini {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 11px;
    padding: 10px 10px 8px;
  }

  .h-phone-mini-icon { font-size: 20px; margin-bottom: 5px; display: block; }

  .h-phone-mini-label {
    font-size: 9px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--muted);
    margin-bottom: 2px;
  }

  .h-phone-mini-price {
    font-family: 'Fraunces', serif;
    font-size: 11px;
    font-weight: 700;
    color: var(--text);
  }

  .h-phone-bar {
    position: absolute;
    bottom: 8px; left: 50%;
    transform: translateX(-50%);
    width: 80px; height: 4px;
    background: var(--border-hi);
    border-radius: 3px;
  }

  /* FLOATING BADGES */
  .h-float-badge {
    position: absolute;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 9px 13px;
    display: flex;
    align-items: center;
    gap: 9px;
    white-space: nowrap;
    box-shadow: 0 8px 24px #00000055;
    animation: h-float 5s ease-in-out infinite;
  }

  .h-float-badge-icon { font-size: 16px; }

  .h-float-badge-text {
    font-size: 11px;
    font-weight: 600;
    color: var(--text-dim);
    line-height: 1.3;
  }

  .h-float-badge-sub {
    font-size: 10px;
    color: var(--muted);
    font-weight: 400;
    display: block;
  }

  .h-float-badge--left  { left: -75px; top: 100px; animation-delay: -2s; animation-duration: 5.5s; }
  .h-float-badge--right { right: -65px; bottom: 130px; animation-delay: -1s; animation-duration: 6s; }

  /* FOOTER */
  .h-footer {
    position: relative;
    z-index: 1;
    padding: 20px 56px;
    border-top: 1px solid var(--border);
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .h-footer-text {
    font-size: 12px;
    color: var(--muted);
  }

  .h-footer-links { display: flex; gap: 20px; }

  .h-footer-link {
    font-size: 12px;
    color: var(--muted);
    text-decoration: none;
    background: none;
    border: none;
    cursor: pointer;
    font-family: 'Manrope', sans-serif;
    transition: color 0.2s;
    padding: 0;
  }

  .h-footer-link:hover { color: var(--text-dim); }

  /* ANIMATIONS */
  @keyframes h-rise {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* RESPONSIVE */
  @media (max-width: 900px) {
    .h-body {
      grid-template-columns: 1fr;
      padding: 0 24px;
      text-align: center;
    }
    .h-content { padding: 60px 0 32px; }
    .h-badge   { margin: 0 auto 24px; }
    .h-subtitle { margin-left: auto; margin-right: auto; }
    .h-cta-row { justify-content: center; }
    .h-pills   { justify-content: center; }
    .h-mockup-wrap { height: 380px; padding-bottom: 40px; }
    .h-float-badge--left,
    .h-float-badge--right { display: none; }
    .h-nav    { padding: 0 24px; }
    .h-footer { padding: 16px 24px; flex-direction: column; gap: 8px; text-align: center; }
  }
`;

function Home() {
  const [time, setTime] = useState(() => {
    const now = new Date();
    return now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false });
  });

  useEffect(() => {
    const id = setInterval(() => {
      const now = new Date();
      setTime(now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false }));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="h-root">
      <style>{styles}</style>

      <div className="h-grid-bg" />
      <div className="h-orb1" />
      <div className="h-orb2" />

      {/* Nav */}
      <nav className="h-nav" />

      {/* Main */}
      <div className="h-body">

        {/* Left */}
        <div className="h-content">
          <div className="h-badge">
            <div className="h-badge-dot" />
            New arrivals every week
          </div>

          <h1 className="h-title">
            The phones<br />you <span>actually</span> want.
          </h1>

          <p className="h-subtitle">
            Explore our curated collection of the latest smartphones —
            premium models, honest prices, fast shipping.
          </p>

          <div className="h-cta-row">
            <Link to="/products" className="h-btn-primary">
              Browse Products
              <span className="h-btn-arrow">→</span>
            </Link>
            <Link to="/orders" className="h-btn-secondary">
              My Orders
            </Link>
          </div>

          <div className="h-pills">
            {["Free Shipping", "Secure Checkout", "Easy Returns", "24/7 Support"].map(function(label) {
              return <span key={label} className="h-pill">{label}</span>;
            })}
          </div>
        </div>

        {/* Right: Phone Mockup */}
        <div className="h-mockup-wrap">
          <div className="h-phone">

            <div className="h-float-badge h-float-badge--left">
              <span className="h-float-badge-icon">🚀</span>
              <div className="h-float-badge-text">
                Fast Shipping
                <span className="h-float-badge-sub">1-3 business days</span>
              </div>
            </div>

            <div className="h-float-badge h-float-badge--right">
              <span className="h-float-badge-icon">⭐</span>
              <div className="h-float-badge-text">
                Top Rated
                <span className="h-float-badge-sub">4.9 / 5 stars</span>
              </div>
            </div>

            <div className="h-phone-shell">
              <div className="h-phone-island">
                <div className="h-island-cam" />
              </div>

              <div className="h-phone-screen">
                <div className="h-phone-status">
                  <span className="h-phone-time">{time}</span>
                  <div className="h-phone-icons">
                    <span>●●●●</span>
                    <span>WiFi</span>
                    <span>▮▮▮</span>
                  </div>
                </div>

                <div className="h-phone-card">
                  <div className="h-phone-card-img">📱</div>
                  <div className="h-phone-card-body">
                    <div className="h-phone-card-brand">Premium</div>
                    <div className="h-phone-card-name">Pro Max 15</div>
                    <div className="h-phone-card-foot">
                      <span className="h-phone-price">$999</span>
                      <div className="h-phone-add">+</div>
                    </div>
                  </div>
                </div>

                <div className="h-phone-mini-cards">
                  {[
                    { icon: "🟣", label: "Galaxy", price: "$849" },
                    { icon: "⬛", label: "Pixel",  price: "$699" },
                  ].map(function(item) {
                    return (
                      <div key={item.label} className="h-phone-mini">
                        <span className="h-phone-mini-icon">{item.icon}</span>
                        <div className="h-phone-mini-label">{item.label}</div>
                        <div className="h-phone-mini-price">{item.price}</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="h-phone-bar" />
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="h-footer">
        <span className="h-footer-text">© 2025 JAVEChoiceStore. All rights reserved.</span>
        <div className="h-footer-links">
          <button className="h-footer-link">Privacy</button>
          <button className="h-footer-link">Terms</button>
          <button className="h-footer-link">Contact</button>
        </div>
      </footer>
    </div>
  );
}

export default Home;