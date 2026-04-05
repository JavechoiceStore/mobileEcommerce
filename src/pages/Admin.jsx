import React, { useState, useEffect } from "react";
import { collection, addDoc, getDocs, serverTimestamp } from "firebase/firestore";
import { Navigate } from "react-router-dom";
import { db } from "../firebase";
import { useAuth } from "../contexts/AuthContext";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&family=Fraunces:ital,wght@0,700;1,700&display=swap');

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
    --green:      #5ccea0;
    --green-lo:   #5ccea018;
    --red:        #e07070;
    --red-lo:     #e0707018;
  }

  .adm-root {
    font-family: 'Manrope', sans-serif;
    background: var(--bg);
    min-height: 100vh;
    color: var(--text);
  }

  /* HEADER */
  .adm-header {
    position: relative;
    padding: 52px 56px 40px;
    border-bottom: 1px solid var(--border);
    overflow: hidden;
  }

  .adm-header-orb {
    position: absolute;
    top: -60px; right: -40px;
    width: 320px; height: 320px;
    border-radius: 50%;
    background: radial-gradient(circle, #9b7dff14 0%, transparent 70%);
    pointer-events: none;
  }

  .adm-header-grid {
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

  .adm-header-inner { position: relative; }

  .adm-badge {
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

  .adm-badge-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: var(--accent);
    box-shadow: 0 0 8px var(--accent);
    animation: adm-pulse 2s ease-in-out infinite;
  }

  @keyframes adm-pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50%       { opacity: 0.4; transform: scale(0.75); }
  }

  .adm-title {
    font-family: 'Fraunces', serif;
    font-size: 42px;
    font-weight: 700;
    line-height: 1.05;
    letter-spacing: -1.5px;
    margin-bottom: 8px;
  }

  .adm-title span {
    font-style: italic;
    background: linear-gradient(130deg, var(--accent) 0%, var(--pink) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .adm-subtitle {
    font-size: 13px;
    font-weight: 300;
    color: var(--muted);
  }

  /* MAIN */
  .adm-main {
    padding: 36px 56px 80px;
    max-width: 1100px;
    margin: 0 auto;
  }

  .adm-layout {
    display: grid;
    grid-template-columns: 1fr 300px;
    gap: 20px;
    align-items: start;
  }

  @media (max-width: 820px) {
    .adm-layout { grid-template-columns: 1fr; }
    .adm-header, .adm-main { padding-left: 24px; padding-right: 24px; }
    .adm-title { font-size: 30px; }
  }

  /* CARD */
  .adm-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 16px;
    overflow: hidden;
  }

  .adm-card-header {
    padding: 18px 24px;
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-dim);
  }

  .adm-card-icon {
    width: 28px; height: 28px;
    border-radius: 8px;
    background: var(--accent-lo);
    border: 1px solid var(--accent-md);
    display: flex; align-items: center; justify-content: center;
    font-size: 13px;
  }

  .adm-card-body { padding: 24px; }

  /* FIELDS */
  .adm-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
    margin-bottom: 16px;
  }

  .adm-field { margin-bottom: 16px; }

  .adm-label {
    display: block;
    font-size: 10px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--muted);
    margin-bottom: 7px;
  }

  .adm-input {
    width: 100%;
    background: var(--bg2);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 11px 14px;
    font-size: 13px;
    font-family: 'Manrope', sans-serif;
    color: var(--text);
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
  }

  .adm-input::placeholder { color: var(--muted); }

  .adm-input:focus {
    border-color: var(--accent-md);
    box-shadow: 0 0 0 3px var(--accent-glo);
  }

  .adm-input.err {
    border-color: var(--red);
    box-shadow: 0 0 0 3px var(--red-lo);
  }

  .adm-err {
    font-size: 11px;
    color: var(--red);
    margin-top: 5px;
    display: flex;
    align-items: center;
    gap: 4px;
  }

  /* Price prefix */
  .adm-prefix-wrap { position: relative; }
  .adm-prefix {
    position: absolute;
    left: 14px; top: 50%;
    transform: translateY(-50%);
    font-size: 13px;
    color: var(--muted);
    pointer-events: none;
  }
  .adm-prefix-wrap .adm-input { padding-left: 26px; }

  /* SUBMIT */
  .adm-submit {
    width: 100%;
    margin-top: 20px;
    padding: 13px;
    border-radius: 10px;
    border: none;
    background: linear-gradient(130deg, var(--accent) 0%, var(--pink) 100%);
    color: #fff;
    font-family: 'Manrope', sans-serif;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.05em;
    cursor: pointer;
    transition: opacity 0.2s, transform 0.15s, box-shadow 0.2s;
  }

  .adm-submit:hover:not(:disabled) {
    opacity: 0.92;
    box-shadow: 0 8px 30px #9b7dff33;
    transform: translateY(-1px);
  }

  .adm-submit:active:not(:disabled) { transform: scale(0.98); }
  .adm-submit:disabled { opacity: 0.4; cursor: not-allowed; }

  .adm-submit-inner {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }

  .adm-spinner {
    width: 13px; height: 13px;
    border: 2px solid #ffffff44;
    border-top-color: white;
    border-radius: 50%;
    animation: adm-spin 0.7s linear infinite;
  }

  @keyframes adm-spin { to { transform: rotate(360deg); } }

  /* PREVIEW */
  .adm-preview {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 16px;
    overflow: hidden;
    position: sticky;
    top: 28px;
  }

  .adm-preview-img {
    background: var(--bg2);
    height: 190px;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    border-bottom: 1px solid var(--border);
  }

  .adm-preview-img img {
    max-height: 160px;
    max-width: 100%;
    object-fit: contain;
    transition: transform 0.3s;
  }

  .adm-preview-img img:hover { transform: scale(1.05); }

  .adm-preview-placeholder {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    color: var(--muted);
    font-size: 12px;
    font-weight: 500;
  }

  .adm-preview-placeholder-icon { font-size: 30px; opacity: 0.3; }

  .adm-preview-body { padding: 20px; }

  .adm-preview-os {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--accent2);
    background: var(--accent-lo);
    border: 1px solid var(--accent-md);
    border-radius: 20px;
    padding: 2px 9px;
    margin-bottom: 10px;
  }

  .adm-preview-brand {
    font-size: 10px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--accent);
    margin-bottom: 3px;
  }

  .adm-preview-model {
    font-size: 15px;
    font-weight: 600;
    color: var(--text);
    margin-bottom: 14px;
    min-height: 20px;
  }

  .adm-preview-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 14px;
    border-top: 1px solid var(--border);
  }

  .adm-preview-price {
    font-family: 'Fraunces', serif;
    font-size: 22px;
    font-weight: 700;
    color: var(--text);
  }

  .adm-preview-price.empty { color: var(--muted); }

  .adm-stock-badge {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.06em;
    padding: 3px 9px;
    border-radius: 20px;
  }

  .adm-stock-badge.in {
    background: var(--green-lo);
    color: var(--green);
    border: 1px solid #5ccea033;
  }

  .adm-stock-badge.out {
    background: var(--red-lo);
    color: var(--red);
    border: 1px solid #e0707033;
  }

  /* TOAST */
  .adm-toast {
    position: fixed;
    bottom: 28px; right: 28px;
    background: var(--surface2);
    border: 1px solid var(--border-hi);
    border-radius: 12px;
    padding: 13px 18px;
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 13px;
    font-weight: 500;
    color: var(--text-dim);
    box-shadow: 0 8px 40px #00000055;
    z-index: 999;
    animation: adm-slideup 0.3s ease, adm-fadeout 0.4s ease 2.6s forwards;
  }

  .adm-toast-icon {
    width: 28px; height: 28px;
    border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    font-size: 14px;
  }

  .adm-toast.success { border-color: #5ccea033; }
  .adm-toast.success .adm-toast-icon { background: var(--green-lo); }
  .adm-toast.error   { border-color: #e0707033; }
  .adm-toast.error   .adm-toast-icon { background: var(--red-lo); }

  @keyframes adm-slideup {
    from { transform: translateY(16px); opacity: 0; }
    to   { transform: translateY(0);    opacity: 1; }
  }

  @keyframes adm-fadeout {
    to { opacity: 0; transform: translateY(8px); }
  }
`;

function Admin() {
  const { currentUser, isAdmin } = useAuth();
  const [brand,    setBrand]    = useState("");
  const [model,    setModel]    = useState("");
  const [category, setCategory] = useState("Android");
  const [categories, setCategories] = useState(["Android", "iOS"]);
  const [isCreatingCategory, setIsCreatingCategory] = useState(false);
  const [newCategory, setNewCategory] = useState("");
  const [price,    setPrice]    = useState("");
  const [stock,    setStock]    = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading,  setLoading]  = useState(false);
  const [errors,   setErrors]   = useState({});
  const [toast,    setToast]    = useState(null);

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const snapshot = await getDocs(collection(db, "products"));
        const unique = Array.from(
          new Set(
            snapshot.docs
              .map((doc) => (doc.data().category || "").toString().trim())
              .filter(Boolean)
              .map((cat) => cat.toLowerCase())
          )
        );
        const cleaned = unique.map((cat) =>
          cat === "ios" ? "iOS" :
          cat === "android" ? "Android" :
          cat.charAt(0).toUpperCase() + cat.slice(1)
        );
        setCategories((prev) => {
          const merged = [...prev, ...cleaned];
          const seen = new Set();
          return merged.filter((cat) => {
            const lower = cat.toLowerCase();
            if (seen.has(lower)) return false;
            seen.add(lower);
            return true;
          });
        });
      } catch (err) {
        console.error("Error loading categories:", err);
      }
    };
    fetchCategories();
  }, []);

  const validate = () => {
    const e = {};
    if (!brand.trim()) e.brand = "Brand is required";
    if (!model.trim()) e.model = "Model is required";
    const categoryValue = isCreatingCategory ? newCategory.trim() : category;
    if (!categoryValue) e.category = "Category is required";
    if (isCreatingCategory) {
      const duplicate = categories.some((cat) => cat.toLowerCase() === categoryValue.toLowerCase());
      if (duplicate) e.category = "This category already exists";
    }
    if (!price) e.price = "Price is required";
    else if (isNaN(Number(price)) || Number(price) <= 0) e.price = "Enter a valid price";
    if (!stock) e.stock = "Stock is required";
    else if (isNaN(Number(stock)) || Number(stock) < 0) e.stock = "Enter valid stock";
    if (!imageUrl.trim()) e.imageUrl = "Image URL is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    const categoryValue = isCreatingCategory ? newCategory.trim() : category;
    try {
      await addDoc(collection(db, "products"), {
        brand,
        model,
        price:     Number(price),
        quantity:  Number(stock),
        inStock:   Number(stock) > 0,
        image:     imageUrl,
        category:  categoryValue,
        createdAt: serverTimestamp(),
      });
      if (isCreatingCategory) {
        setCategories((prev) => Array.from(new Set([...prev, categoryValue])));
      }
      showToast("success", "Product added successfully!");
      setBrand(""); setModel(""); setPrice(""); setStock(""); setImageUrl("");
      setCategory(categoryValue || "Android");
      setNewCategory("");
      setIsCreatingCategory(false);
      setErrors({});
    } catch (error) {
      console.error("Error adding product:", error);
      showToast("error", "Failed to add product. Check Firestore rules.");
    } finally {
      setLoading(false);
    }
  };

  if (!currentUser || !isAdmin) return <Navigate to="/login" />;

  const inStock = Number(stock) > 0;
  const selectedCategoryLabel = isCreatingCategory && newCategory
    ? newCategory
    : category;
  const previewCategoryLabel = selectedCategoryLabel
    ? selectedCategoryLabel.toLowerCase().includes("ios")
      ? "🍎 iOS"
      : selectedCategoryLabel.toLowerCase().includes("android")
        ? "🤖 Android"
        : selectedCategoryLabel
    : "Category";

  return (
    <div className="adm-root">
      <style>{styles}</style>

      {/* Header */}
      <div className="adm-header">
        <div className="adm-header-orb" />
        <div className="adm-header-grid" />
        <div className="adm-header-inner">
          <div className="adm-badge">
            <div className="adm-badge-dot" />
            Admin Panel
          </div>
          <h1 className="adm-title">Add <span>Product</span></h1>
          <p className="adm-subtitle">Fill in the details to list a new product</p>
        </div>
      </div>

      <main className="adm-main">
        <div className="adm-layout">

          {/* FORM */}
          <div className="adm-card">
            <div className="adm-card-header">
              <div className="adm-card-icon">{"📝"}</div>
              Product Details
            </div>
            <div className="adm-card-body">
              <form onSubmit={handleSubmit} noValidate>

                <div className="adm-row">
                  <div className="adm-field">
                    <label className="adm-label">Brand</label>
                    <input
                      className={`adm-input ${errors.brand ? "err" : ""}`}
                      type="text"
                      placeholder="e.g. Apple"
                      value={brand}
                      onChange={(e) => { setBrand(e.target.value); setErrors((p) => ({ ...p, brand: "" })); }}
                    />
                    {errors.brand && <div className="adm-err">{"⚠"} {errors.brand}</div>}
                  </div>

                  <div className="adm-field">
                    <label className="adm-label">Model</label>
                    <input
                      className={`adm-input ${errors.model ? "err" : ""}`}
                      type="text"
                      placeholder="e.g. iPhone 15"
                      value={model}
                      onChange={(e) => { setModel(e.target.value); setErrors((p) => ({ ...p, model: "" })); }}
                    />
                    {errors.model && <div className="adm-err">{"⚠"} {errors.model}</div>}
                  </div>
                </div>

                <div className="adm-row">
                  <div className="adm-field">
                    <label className="adm-label">Category</label>
                    <select
                      className={`adm-input ${errors.category ? "err" : ""}`}
                      value={isCreatingCategory ? "__new" : category}
                      onChange={(e) => {
                        const value = e.target.value;
                        if (value === "__new") {
                          setIsCreatingCategory(true);
                          setNewCategory("");
                          setErrors((p) => ({ ...p, category: "" }));
                        } else {
                          setIsCreatingCategory(false);
                          setCategory(value);
                          setNewCategory("");
                          setErrors((p) => ({ ...p, category: "" }));
                        }
                      }}
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                      <option value="__new">+ Create new category</option>
                    </select>
                    {errors.category && <div className="adm-err">{"⚠"} {errors.category}</div>}
                  </div>

                  <div className="adm-field">
                    <label className="adm-label">Price (USD)</label>
                    <div className="adm-prefix-wrap">
                      <span className="adm-prefix">$</span>
                      <input
                        className={`adm-input ${errors.price ? "err" : ""}`}
                        type="number"
                        placeholder="0.00"
                        value={price}
                        min="0"
                        onChange={(e) => { setPrice(e.target.value); setErrors((p) => ({ ...p, price: "" })); }}
                      />
                    </div>
                    {errors.price && <div className="adm-err">{"⚠"} {errors.price}</div>}
                  </div>
                </div>
                {isCreatingCategory && (
                  <div className="adm-row">
                    <div className="adm-field">
                      <label className="adm-label">New category name</label>
                      <input
                        className={`adm-input ${errors.category ? "err" : ""}`}
                        type="text"
                        placeholder="e.g. Accessories"
                        value={newCategory}
                        onChange={(e) => { setNewCategory(e.target.value); setErrors((p) => ({ ...p, category: "" })); }}
                      />
                      {errors.category && <div className="adm-err">{"⚠"} {errors.category}</div>}
                    </div>
                  </div>
                )}

                <div className="adm-row">
                  <div className="adm-field">
                    <label className="adm-label">Stock</label>
                    <input
                      className={`adm-input ${errors.stock ? "err" : ""}`}
                      type="number"
                      placeholder="0"
                      value={stock}
                      min="0"
                      onChange={(e) => { setStock(e.target.value); setErrors((p) => ({ ...p, stock: "" })); }}
                    />
                    {errors.stock && <div className="adm-err">{"⚠"} {errors.stock}</div>}
                  </div>
                </div>

                <div className="adm-field">
                  <label className="adm-label">Image URL</label>
                  <input
                    className={`adm-input ${errors.imageUrl ? "err" : ""}`}
                    type="text"
                    placeholder="https://example.com/image.png"
                    value={imageUrl}
                    onChange={(e) => { setImageUrl(e.target.value); setErrors((p) => ({ ...p, imageUrl: "" })); }}
                  />
                  {errors.imageUrl && <div className="adm-err">{"⚠"} {errors.imageUrl}</div>}
                </div>

                <button type="submit" className="adm-submit" disabled={loading}>
                  <div className="adm-submit-inner">
                    {loading
                      ? <><div className="adm-spinner" /> Adding...</>
                      : <>+ Add Product</>}
                  </div>
                </button>

              </form>
            </div>
          </div>

          {/* PREVIEW */}
          <div className="adm-preview">
            <div className="adm-card-header">
              <div className="adm-card-icon">{"👁"}</div>
              Live Preview
            </div>

            <div className="adm-preview-img">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt="preview"
                  onError={(e) => { e.target.style.display = "none"; }}
                />
              ) : (
                <div className="adm-preview-placeholder">
                  <div className="adm-preview-placeholder-icon">{"🖼"}</div>
                  Paste an image URL
                </div>
              )}
            </div>

            <div className="adm-preview-body">
              <div className="adm-preview-os">
                {previewCategoryLabel}
              </div>
              <div className="adm-preview-brand">{brand || "Brand"}</div>
              <div className="adm-preview-model">{model || "Model name"}</div>

              <div className="adm-preview-footer">
                <span className={`adm-preview-price ${!price ? "empty" : ""}`}>
                  {price ? `$${Number(price).toLocaleString()}` : "$0.00"}
                </span>
                <span className={`adm-stock-badge ${stock ? (inStock ? "in" : "out") : "out"}`}>
                  {stock
                    ? inStock ? `${stock} In Stock` : "Out of Stock"
                    : "Out of Stock"}
                </span>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* Toast */}
      {toast && (
        <div className={`adm-toast ${toast.type}`}>
          <div className="adm-toast-icon">
            {toast.type === "success" ? "✅" : "❌"}
          </div>
          {toast.message}
        </div>
      )}
    </div>
  );
}

export default Admin;