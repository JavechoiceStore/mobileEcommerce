import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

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
  }

  .pp-root {
    font-family: 'Manrope', sans-serif;
    background: var(--bg);
    min-height: 100vh;
    color: var(--text);
  }

  /* ── HERO ── */
  .pp-hero {
    position: relative;
    padding: 80px 56px 60px;
    overflow: hidden;
    border-bottom: 1px solid var(--border);
  }

  .pp-hero-orb1 {
    position: absolute;
    top: -80px; right: -60px;
    width: 420px; height: 420px;
    border-radius: 50%;
    background: radial-gradient(circle, #9b7dff18 0%, transparent 70%);
    pointer-events: none;
  }

  .pp-hero-orb2 {
    position: absolute;
    bottom: -100px; left: 30%;
    width: 300px; height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, #e879b80e 0%, transparent 70%);
    pointer-events: none;
  }

  .pp-hero-grid {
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

  .pp-hero-inner { position: relative; }

  .pp-badge {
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

  .pp-badge-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: var(--accent);
    box-shadow: 0 0 8px var(--accent);
    animation: pp-pulse 2s ease-in-out infinite;
  }

  @keyframes pp-pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50%       { opacity: 0.5; transform: scale(0.8); }
  }

  .pp-hero-title {
    font-family: 'Fraunces', serif;
    font-size: 58px;
    font-weight: 800;
    line-height: 1.0;
    letter-spacing: -2px;
    color: var(--text);
    margin-bottom: 16px;
  }

  .pp-hero-title span {
    font-style: italic;
    background: linear-gradient(130deg, var(--accent) 0%, var(--pink) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .pp-hero-sub {
    font-size: 14px;
    font-weight: 300;
    color: var(--text-dim);
    line-height: 1.7;
    max-width: 440px;
  }

  /* ── TOOLBAR ── */
  .pp-toolbar {
    padding: 0 56px;
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: stretch;
    justify-content: space-between;
    flex-wrap: wrap;
    background: var(--bg2);
  }

  .pp-filter-row {
    display: flex;
    align-items: stretch;
  }

  .pp-divider-v {
    width: 1px;
    background: var(--border);
    margin: 10px 0;
  }

  .pp-chip {
    background: none;
    border: none;
    padding: 0 18px;
    height: 52px;
    font-size: 12px;
    font-weight: 600;
    font-family: 'Manrope', sans-serif;
    color: var(--muted);
    cursor: pointer;
    transition: color 0.18s, background 0.18s;
    letter-spacing: 0.03em;
    white-space: nowrap;
    position: relative;
  }

  .pp-chip::after {
    content: '';
    position: absolute;
    bottom: 0; left: 50%; right: 50%;
    height: 2px;
    background: linear-gradient(90deg, var(--accent), var(--pink));
    border-radius: 2px 2px 0 0;
    transition: left 0.2s, right 0.2s;
  }

  .pp-chip:hover  { color: var(--text-dim); }
  .pp-chip.active { color: var(--accent2); }
  .pp-chip.active::after { left: 16px; right: 16px; }

  .pp-controls {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 0 10px 20px;
    border-left: 1px solid var(--border);
  }

  .pp-search-wrap { position: relative; }

  .pp-search-icon {
    position: absolute;
    left: 11px; top: 50%;
    transform: translateY(-50%);
    font-size: 13px;
    color: var(--muted);
    pointer-events: none;
  }

  .pp-search {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 8px 14px 8px 32px;
    font-size: 12px;
    font-family: 'Manrope', sans-serif;
    color: var(--text);
    width: 210px;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
  }

  .pp-search::placeholder { color: var(--muted); }
  .pp-search:focus {
    border-color: var(--accent-md);
    box-shadow: 0 0 0 3px var(--accent-glo);
  }

  .pp-sort {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 8px 12px;
    font-size: 12px;
    font-family: 'Manrope', sans-serif;
    color: var(--text-dim);
    outline: none;
    cursor: pointer;
    transition: border-color 0.2s;
  }

  .pp-sort:focus { border-color: var(--accent-md); }

  /* ── META ── */
  .pp-meta {
    padding: 11px 56px;
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: var(--bg2);
  }

  .pp-meta-text {
    font-size: 11px;
    color: var(--muted);
    letter-spacing: 0.04em;
  }

  .pp-meta-text strong { color: var(--text-dim); font-weight: 600; }

  .pp-meta-pill {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: var(--accent2);
    background: var(--accent-lo);
    border: 1px solid var(--accent-md);
    border-radius: 20px;
    padding: 3px 10px;
  }

  /* ── GRID ── */
  .pp-grid-wrap { padding: 36px 56px 80px; }

  .pp-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 16px;
  }

  .pp-cell {
    border-radius: 14px;
    border: 1px solid var(--border);
    background: var(--surface);
    overflow: hidden;
    transition: border-color 0.2s, transform 0.2s, box-shadow 0.2s;
    animation: pp-rise 0.38s ease both;
  }

  .pp-cell:hover {
    border-color: var(--accent-md);
    transform: translateY(-3px);
    box-shadow: 0 12px 40px #9b7dff18;
  }

  @keyframes pp-rise {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* ── SKELETON ── */
  .pp-skel-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 16px;
  }

  .pp-skel-cell {
    border-radius: 14px;
    border: 1px solid var(--border);
    background: var(--surface);
    overflow: hidden;
    padding: 0 0 16px;
  }

  .pp-skel-img {
    height: 175px;
    background: linear-gradient(90deg, var(--surface) 25%, var(--surface2) 50%, var(--surface) 75%);
    background-size: 200% 100%;
    animation: pp-shim 1.5s infinite;
    margin-bottom: 14px;
  }

  .pp-skel-line {
    height: 9px;
    border-radius: 5px;
    background: linear-gradient(90deg, var(--surface) 25%, var(--surface2) 50%, var(--surface) 75%);
    background-size: 200% 100%;
    animation: pp-shim 1.5s infinite;
    margin: 0 16px 9px;
  }

  .pp-skel-line.w55 { width: calc(55% - 32px); }
  .pp-skel-line.w75 { width: calc(75% - 32px); }
  .pp-skel-line.w40 { width: calc(40% - 32px); height: 13px; margin-top: 10px; }

  @keyframes pp-shim {
    0%   { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }

  /* ── EMPTY ── */
  .pp-empty {
    padding: 100px 20px;
    text-align: center;
  }

  .pp-empty-icon {
    font-size: 48px;
    margin-bottom: 20px;
    opacity: 0.3;
  }

  .pp-empty-title {
    font-family: 'Fraunces', serif;
    font-size: 22px;
    font-weight: 700;
    color: var(--text-dim);
    margin-bottom: 8px;
  }

  .pp-empty-sub {
    font-size: 13px;
    color: var(--muted);
    font-weight: 300;
  }

  /* ── RESPONSIVE ── */
  @media (max-width: 700px) {
    .pp-hero       { padding: 52px 24px 44px; }
    .pp-hero-title { font-size: 38px; }
    .pp-toolbar, .pp-meta, .pp-grid-wrap { padding-left: 20px; padding-right: 20px; }
    .pp-search     { width: 140px; }
    .pp-chip       { padding: 0 12px; }
  }
`;

const FILTERS    = ["All", "In Stock", "Out of Stock"];
const SORTS = [
  { label: "Default",     value: "default"    },
  { label: "Price: Low",  value: "price_asc"  },
  { label: "Price: High", value: "price_desc" },
  { label: "Name: A–Z",   value: "name_asc"   },
];

function SkeletonGrid() {
  return (
    <div className="pp-skel-grid">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="pp-skel-cell">
          <div className="pp-skel-img" />
          <div className="pp-skel-line w55" />
          <div className="pp-skel-line w75" />
          <div className="pp-skel-line w40" />
        </div>
      ))}
    </div>
  );
}

function Products() {
  const [phones,   setPhones]   = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [search,   setSearch]   = useState("");
  const [filter,   setFilter]   = useState("All");
  const [category, setCategory] = useState("All");
  const [sort,     setSort]     = useState("default");

  const categoryOptions = [
    "All",
    ...Array.from(new Set(phones.map((phone) => (phone.category || "android").toLowerCase())))
      .map((cat) => cat === "ios" ? "iOS" : cat.charAt(0).toUpperCase() + cat.slice(1)),
  ];

  useEffect(() => {
    const fetchPhones = async () => {
      try {
        const snapshot = await getDocs(collection(db, "products"));
        setPhones(
          snapshot.docs.map((doc) => {
            const data = doc.data();
            return {
              id: doc.id,
              ...data,
              category: data.category || "android", // fallback in case old data
              quantity: data.quantity ?? (data.inStock ? 1 : 0),
            };
          })
        );
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPhones();
  }, []);

  const filtered = phones
    .filter((p) => {
      const q = search.toLowerCase();
      const matchSearch   = !q || p.brand?.toLowerCase().includes(q) || p.model?.toLowerCase().includes(q);
      const matchFilter   =
        filter === "All"          ? true :
        filter === "In Stock"     ? (p.quantity ?? 0) > 0 :
        filter === "Out of Stock" ? (p.quantity ?? 0) === 0 : true;
      const normalizedCategory = category.toLowerCase();
      const matchCategory =
        category === "All" ? true :
        (p.category || "android").toLowerCase() === normalizedCategory;
      return matchSearch && matchFilter && matchCategory;
    })
    .sort((a, b) => {
      if (sort === "price_asc")  return (a.price ?? 0) - (b.price ?? 0);
      if (sort === "price_desc") return (b.price ?? 0) - (a.price ?? 0);
      if (sort === "name_asc")   return `${a.brand} ${a.model}`.localeCompare(`${b.brand} ${b.model}`);
      return 0;
    });

  return (
    <div className="pp-root">
      <style>{styles}</style>

      {/* Hero */}
      <section className="pp-hero">
        <div className="pp-hero-orb1" />
        <div className="pp-hero-orb2" />
        <div className="pp-hero-grid" />
        <div className="pp-hero-inner">
          <div className="pp-badge">
            <div className="pp-badge-dot" />
            New Collection
          </div>
          <h1 className="pp-hero-title">
            Latest<br /><span>Smartphones</span>
          </h1>
          <p className="pp-hero-sub">
            Browse our curated selection of flagship and mid-range devices.
          </p>
        </div>
      </section>

      {/* Toolbar */}
      <div className="pp-toolbar">
        <div className="pp-filter-row">
          {/* Stock */}
          {FILTERS.map((f) => (
            <button
              key={f}
              className={`pp-chip ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}

          <div className="pp-divider-v" />

          {/* Category */}
          {categoryOptions.map((c) => (
            <button
              key={c}
              className={`pp-chip ${category === c ? "active" : ""}`}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="pp-controls">
          <div className="pp-search-wrap">
            <span className="pp-search-icon">⌕</span>
            <input
              className="pp-search"
              placeholder="Search brand or model…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            className="pp-sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Meta */}
      {!loading && (
        <div className="pp-meta">
          <span className="pp-meta-text">
            Showing <strong>{filtered.length}</strong> of <strong>{phones.length}</strong> products
            {search && <> for "{search}"</>}
          </span>
          {search && <span className="pp-meta-pill">{search}</span>}
        </div>
      )}

      {/* Content */}
      <div className="pp-grid-wrap">
        {loading ? (
          <SkeletonGrid />
        ) : filtered.length === 0 ? (
          <div className="pp-empty">
            <div className="pp-empty-icon">{phones.length === 0 ? "📦" : "◎"}</div>
            <div className="pp-empty-title">
              {phones.length === 0 ? "No products yet" : "No results found"}
            </div>
            <p className="pp-empty-sub">
              {phones.length === 0
                ? "Products will appear here once added."
                : "Try adjusting your search or filters."}
            </p>
          </div>
        ) : (
          <div className="pp-grid">
            {filtered.map((phone, i) => (
              <div
                key={phone.id}
                className="pp-cell"
                style={{ animationDelay: `${i * 35}ms` }}
              >
                <ProductCard phone={phone} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Products;