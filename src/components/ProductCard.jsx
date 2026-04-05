import { useState } from "react";
import { useCart } from "../contexts/CartContext";

function ProductCard({ phone }) {
  const { cartItems, addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // ✅ Use quantity from Firebase
  const quantity = phone.quantity ?? (phone.inStock ? 1 : 0);
  const isInStock = quantity > 0;
  const existingCartItem = cartItems.find((item) => item.id === phone.id);
  const currentCartQuantity = existingCartItem?.quantity ?? 0;
  const canAddMore = currentCartQuantity < quantity;

  const handleAddToCart = () => {
    if (!isInStock) {
      setErrorMessage("⚠️ This product is out of stock!");
      setTimeout(() => setErrorMessage(""), 2500);
      return;
    }

    if (!canAddMore) {
      setErrorMessage(`⚠️ Only ${quantity} item${quantity === 1 ? "" : "s"} available in stock.`);
      setTimeout(() => setErrorMessage(""), 2500);
      return;
    }

    const result = addToCart(phone);
    if (!result.success) {
      setErrorMessage(result.message);
      setTimeout(() => setErrorMessage(""), 2500);
      return;
    }

    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="group relative bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

      {/* Image Area */}
      <div className="relative bg-slate-50 px-6 pt-6 pb-4 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#f1f5f9_0%,_#e2e8f0_100%)]" />

        <img
          src={phone.image}
          alt={phone.model}
          className="relative w-full h-44 object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-500"
        />

        {/* ✅ DYNAMIC STOCK / QUANTITY BADGE */}
        <span
          className={`absolute top-3 right-3 text-[10px] font-semibold tracking-widest uppercase px-2 py-0.5 rounded-full shadow-sm border
            ${isInStock
              ? "bg-white text-slate-500 border-slate-200"
              : "bg-red-100 text-red-600 border-red-200"
            }`}
        >
          {isInStock ? `${quantity} in stock` : "Out of Stock"}
        </span>
      </div>

      {/* Content */}
      <div className="px-5 py-4 flex flex-col gap-3">

        <div>
          <p className="text-[11px] font-semibold tracking-widest uppercase text-amber-500 mb-0.5">
            {phone.brand}
          </p>
          <h2 className="font-display font-semibold text-slate-800 text-base leading-tight tracking-tight">
            {phone.model}
          </h2>
        </div>

        <p className="font-mono font-medium text-slate-900 text-lg tracking-tight">
          ${phone.price}
        </p>

        <div className="h-px bg-slate-100" />

        {/* ✅ BUTTON WITH STOCK CONTROL */}
        <button
          onClick={handleAddToCart}
          disabled={!isInStock || !canAddMore}
          className={`relative w-full py-2.5 rounded-xl text-sm font-semibold tracking-wide transition-all duration-300 overflow-hidden
            ${!isInStock || !canAddMore
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : added
              ? "bg-emerald-500 text-white scale-[1.02]"
              : "bg-slate-900 text-white hover:bg-amber-400 hover:text-slate-900"
            }`}
        >
          <span className="flex items-center justify-center gap-2">
            {added ? (
              <>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                Added to Cart
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 6h11" />
                </svg>
                {isInStock ? "Add to Cart" : "Out of Stock"}
              </>
            )}
          </span>
        </button>

        {/* Confirmation */}
        {added && (
          <p className="text-center text-emerald-600 text-xs font-medium tracking-wide animate-pulse">
            ✔ Successfully added to your cart
          </p>
        )}

        {errorMessage && (
          <p className="text-center text-red-600 text-xs font-medium tracking-wide mt-1">
            {errorMessage}
          </p>
        )}
      </div>
    </div>
  );
}

export default ProductCard;