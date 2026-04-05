import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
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
    --red:        #f87171;
    --red-lo:     #f8717114;
    --green:      #4ade80;
  }

  .nb {
    font-family: 'Manrope', sans-serif;
    position: sticky;
    top: 0;
    z-index: 50;
    transition: background 0.3s, box-shadow 0.3s;
  }

  .nb.top {
    background: var(--bg);
    border-bottom: 1px solid var(--border);
  }

  .nb.scrolled {
    background: #08070fcc;
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    border-bottom: 1px solid var(--border);
    box-shadow: 0 4px 32px #00000055;
  }

  .nb-inner {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 56px;
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
  }

  /* LOGO */
  .nb-logo {
    display: flex;
    align-items: center;
    gap: 10px;
    text-decoration: none;
    flex-shrink: 0;
  }

  .nb-logo-mark {
    width: 33px; height: 33px;
    background: linear-gradient(135deg, var(--accent), var(--pink));
    border-radius: 9px;
    display: flex; align-items: center; justify-content: center;
    font-family: 'Fraunces', serif;
    font-size: 15px;
    font-weight: 800;
    font-style: italic;
    color: white;
    flex-shrink: 0;
    transition: transform 0.2s, box-shadow 0.2s;
  }

  .nb-logo:hover .nb-logo-mark {
    transform: scale(1.08);
    box-shadow: 0 4px 16px #9b7dff44;
  }

  .nb-logo-text {
    font-family: 'Fraunces', serif;
    font-size: 16px;
    font-weight: 800;
    color: var(--text);
    letter-spacing: -0.03em;
    white-space: nowrap;
  }

  .nb-logo-text span {
    font-style: italic;
    background: linear-gradient(130deg, var(--accent) 0%, var(--pink) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  /* DESKTOP LINKS */
  .nb-desktop {
    display: flex;
    align-items: center;
    gap: 2px;
  }

  @media (max-width: 768px) { .nb-desktop { display: none; } }

  .nb-link {
    position: relative;
    padding: 6px 13px;
    font-size: 13px;
    font-weight: 500;
    color: var(--muted);
    text-decoration: none;
    border-radius: 8px;
    transition: color 0.2s, background 0.2s;
    white-space: nowrap;
  }

  .nb-link::after {
    content: '';
    position: absolute;
    bottom: 2px; left: 13px; right: 13px;
    height: 2px;
    border-radius: 2px;
    background: linear-gradient(90deg, var(--accent), var(--pink));
    transform: scaleX(0);
    transition: transform 0.2s ease;
    transform-origin: center;
  }

  .nb-link:hover { color: var(--text-dim); background: var(--surface); }
  .nb-link:hover::after { transform: scaleX(1); }
  .nb-link.active { color: var(--accent2); }
  .nb-link.active::after { transform: scaleX(1); }

  /* Divider */
  .nb-divider {
    width: 1px;
    height: 18px;
    background: var(--border);
    margin: 0 6px;
    flex-shrink: 0;
  }

  /* Admin badge */
  .nb-link-admin {
    padding: 5px 11px;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    border-radius: 8px;
    text-decoration: none;
    border: 1px solid var(--border);
    color: var(--muted);
    transition: all 0.2s;
    white-space: nowrap;
  }

  .nb-link-admin:hover {
    border-color: var(--accent-md);
    color: var(--accent2);
    background: var(--accent-lo);
  }

  .nb-link-admin.active {
    background: var(--accent-lo);
    border-color: var(--accent-md);
    color: var(--accent2);
  }

  /* Logout */
  .nb-btn-logout {
    padding: 6px 14px;
    font-size: 12px;
    font-weight: 600;
    border-radius: 8px;
    border: 1px solid #f8717133;
    color: var(--red);
    background: transparent;
    cursor: pointer;
    font-family: 'Manrope', sans-serif;
    transition: all 0.2s;
    white-space: nowrap;
  }

  .nb-btn-logout:hover { background: #f8717111; border-color: var(--red); }

  /* Sign Up */
  .nb-btn-signup {
    padding: 7px 16px;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    border-radius: 8px;
    background: linear-gradient(135deg, var(--accent), var(--pink));
    color: white;
    text-decoration: none;
    transition: opacity 0.2s, transform 0.15s;
    white-space: nowrap;
    font-family: 'Manrope', sans-serif;
    box-shadow: 0 2px 12px #9b7dff33;
    position: relative;
    overflow: hidden;
  }

  .nb-btn-signup::after {
    content: '';
    position: absolute; inset: 0;
    background: white; opacity: 0;
    transition: opacity 0.2s;
  }

  .nb-btn-signup:hover { transform: translateY(-1px); box-shadow: 0 4px 18px #9b7dff44; }
  .nb-btn-signup:hover::after { opacity: 0.07; }

  /* HAMBURGER */
  .nb-hamburger {
    display: none;
    flex-direction: column;
    gap: 5px;
    padding: 8px;
    background: none;
    border: none;
    cursor: pointer;
    border-radius: 8px;
    transition: background 0.2s;
  }

  .nb-hamburger:hover { background: var(--surface); }
  @media (max-width: 768px) { .nb-hamburger { display: flex; } }

  .nb-ham-bar {
    width: 20px; height: 2px;
    background: var(--text-dim);
    border-radius: 2px;
    transition: transform 0.25s ease, opacity 0.2s ease;
    transform-origin: center;
  }

  .nb-ham-bar.o1 { transform: rotate(45deg) translate(5px, 5px); }
  .nb-ham-bar.o2 { opacity: 0; transform: scaleX(0); }
  .nb-ham-bar.o3 { transform: rotate(-45deg) translate(5px, -5px); }

  /* MOBILE MENU */
  .nb-mobile {
    display: none;
    background: #08070fee;
    backdrop-filter: blur(18px);
    border-top: 1px solid var(--border);
    animation: nb-slide 0.22s ease both;
  }

  @keyframes nb-slide {
    from { opacity: 0; transform: translateY(-8px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  @media (max-width: 768px) { .nb-mobile.open { display: block; } }
  @media (min-width: 769px) { .nb-mobile { display: none !important; } }

  .nb-mobile-inner {
    padding: 20px 24px 28px;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .nb-mobile-label {
    font-size: 10px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: var(--muted);
    padding: 14px 12px 5px;
  }

  .nb-mobile-divider {
    height: 1px;
    background: var(--border);
    margin: 8px 0;
  }

  .nb-link-mobile {
    display: block;
    padding: 10px 14px;
    font-size: 13px;
    font-weight: 500;
    color: var(--text-dim);
    text-decoration: none;
    border-radius: 10px;
    transition: all 0.15s;
  }

  .nb-link-mobile:hover { background: var(--surface); color: var(--text); }
  .nb-link-mobile.active { background: var(--accent-lo); color: var(--accent2); }

  .nb-logout-mobile {
    display: block;
    width: 100%;
    text-align: left;
    padding: 10px 14px;
    font-size: 13px;
    font-weight: 500;
    color: var(--red);
    background: none;
    border: none;
    border-radius: 10px;
    cursor: pointer;
    font-family: 'Manrope', sans-serif;
    transition: background 0.15s;
  }

  .nb-logout-mobile:hover { background: #f8717111; }

  .nb-signup-mobile {
    display: block;
    margin-top: 10px;
    padding: 12px 14px;
    text-align: center;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    font-family: 'Manrope', sans-serif;
    background: linear-gradient(135deg, var(--accent), var(--pink));
    color: white;
    border-radius: 10px;
    text-decoration: none;
    box-shadow: 0 2px 12px #9b7dff33;
  }

  @media (max-width: 768px) {
    .nb-inner { padding: 0 24px; }
  }
`;

function Navbar() {
  const { currentUser, logout, isAdmin } = useAuth();
  const [open,     setOpen]     = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = async () => {
    try { await logout(); } catch (err) { console.error("Logout failed:", err); }
    setOpen(false);
  };

  const close = () => setOpen(false);

  const linkCls   = ({ isActive }) => "nb-link"        + (isActive ? " active" : "");
  const adminCls  = ({ isActive }) => "nb-link-admin"  + (isActive ? " active" : "");
  const mobileCls = ({ isActive }) => "nb-link-mobile" + (isActive ? " active" : "");

  return (
    <div>
      <style>{styles}</style>

      <nav className={"nb " + (scrolled ? "scrolled" : "top")}>
        <div className="nb-inner">

          {/* Logo */}
          <NavLink to="/" onClick={close} className="nb-logo">
            <div className="nb-logo-mark">J</div>
            <span className="nb-logo-text">
              JAVEChoice<span>Store</span>
            </span>
          </NavLink>

          {/* Desktop */}
          <div className="nb-desktop">
            <NavLink to="/"         onClick={close} className={linkCls}>Home</NavLink>
            <NavLink to="/products" onClick={close} className={linkCls}>Products</NavLink>

            {!isAdmin && (
              <NavLink to="/cart" onClick={close} className={linkCls}>Cart</NavLink>
            )}

            {isAdmin && (
              <div style={{ display: "flex", alignItems: "center", gap: "2px" }}>
                <div className="nb-divider" />
                <NavLink to="/admin/dashboard"   onClick={close} className={adminCls}>Dashboard</NavLink>
                <NavLink to="/admin/add-product" onClick={close} className={linkCls}>Add Product</NavLink>
                <NavLink to="/admin/orders"      onClick={close} className={linkCls}>Orders</NavLink>
              </div>
            )}

            <div className="nb-divider" />

            {currentUser ? (
              <div style={{ display: "flex", alignItems: "center", gap: "2px" }}>
                {!isAdmin && (
                  <NavLink to="/orders" onClick={close} className={linkCls}>My Orders</NavLink>
                )}
                <button className="nb-btn-logout" onClick={handleLogout}>Logout</button>
              </div>
            ) : (
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <NavLink to="/login" onClick={close} className={linkCls}>Login</NavLink>
                <NavLink
                  to="/signup"
                  onClick={close}
                  className={function(p) { return "nb-btn-signup" + (p.isActive ? " active" : ""); }}
                >
                  Sign Up
                </NavLink>
              </div>
            )}
          </div>

          {/* Hamburger */}
          <button
            className="nb-hamburger"
            onClick={() => setOpen(function(v) { return !v; })}
            aria-label="Toggle menu"
          >
            <span className={"nb-ham-bar" + (open ? " o1" : "")} />
            <span className={"nb-ham-bar" + (open ? " o2" : "")} />
            <span className={"nb-ham-bar" + (open ? " o3" : "")} />
          </button>
        </div>

        {/* Mobile menu */}
        <div className={"nb-mobile" + (open ? " open" : "")}>
          <div className="nb-mobile-inner">

            <div className="nb-mobile-label">Navigation</div>
            <NavLink to="/"         onClick={close} className={mobileCls}>Home</NavLink>
            <NavLink to="/products" onClick={close} className={mobileCls}>Products</NavLink>
            {!isAdmin && (
              <NavLink to="/cart" onClick={close} className={mobileCls}>Cart</NavLink>
            )}

            {isAdmin && (
              <div>
                <div className="nb-mobile-divider" />
                <div className="nb-mobile-label">Admin</div>
                <NavLink to="/admin/dashboard"   onClick={close} className={mobileCls}>Dashboard</NavLink>
                <NavLink to="/admin/add-product" onClick={close} className={mobileCls}>Add Product</NavLink>
                <NavLink to="/admin/orders"      onClick={close} className={mobileCls}>Manage Orders</NavLink>
              </div>
            )}

            <div className="nb-mobile-divider" />
            <div className="nb-mobile-label">Account</div>

            {currentUser ? (
              <div>
                {!isAdmin && (
                  <NavLink to="/orders" onClick={close} className={mobileCls}>My Orders</NavLink>
                )}
                <button className="nb-logout-mobile" onClick={handleLogout}>Logout</button>
              </div>
            ) : (
              <div>
                <NavLink to="/login"  onClick={close} className={mobileCls}>Login</NavLink>
                <NavLink to="/signup" onClick={close} className="nb-signup-mobile">Sign Up</NavLink>
              </div>
            )}

          </div>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;