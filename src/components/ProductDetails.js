import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import StoreHeader from "./StoreHeader";


export default function ProductDetails() {
  const { state: product } = useLocation();
  const navigate = useNavigate();
  const [qty, setQty] = useState(1);
  const [showPopup, setShowPopup] = useState(false);

  // 🔹 Prevent early return (so popup works even if product undefined)
  useEffect(() => {
    if (!product) console.warn("ProductDetails: product is undefined");
  }, [product]);

  const isLoggedIn = !!localStorage.getItem("user3d");

  const addToCart = () => {
    if (!isLoggedIn) {
      localStorage.setItem(
        "pendingCartItem",
        JSON.stringify({ ...product, qty })
      );
      navigate("/userlogin");
      return;
    }

    // 🔹 Get cart from localStorage
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // 🔹 Ensure product has unique id
    const idKey = product._id || product.id || Math.random().toString();
    const existing = cart.find((i) => (i._id || i.id) === idKey);

    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ ...product, qty, _id: idKey });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    // 🔹 Show popup
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 8000);
  };

  const buyNow = () => {
    if (!isLoggedIn) {
      localStorage.setItem(
        "pendingBuyItem",
        JSON.stringify({ ...product, qty })
      );
      navigate("/userlogin");
      return;
    }
   navigate("/checkout", { state: { product: { ...product, qty } } });
  };

  return (
    <div className="page">
      <StoreHeader />

      {/* ===== CSS START ===== */}
      <style>{`
        * { box-sizing: border-box; font-family: "Segoe UI", sans-serif; }
        .page { min-height: 100vh; background: linear-gradient(135deg, #ffffff, #f3f6fc); }
        .container { max-width: 1100px; margin: auto; padding: 50px 20px; display: grid; grid-template-columns: 1fr 1fr; gap: 50px; align-items: center; }
        .product-image { width: 100%; max-height: 420px; object-fit: contain; border-radius: 20px; background: #ffffff; padding: 25px; box-shadow: 0 18px 40px rgba(0, 31, 91, 0.25); }
        .details h1 { font-size: 36px; color: #001F5B; margin-bottom: 15px; }
        .details h2 { font-size: 30px; color: #001F5B; margin-bottom: 15px; }
        .details p { font-size: 16px; line-height: 1.7; color: #444; margin-bottom: 25px; }
        .qty { display: flex; align-items: center; gap: 18px; margin-bottom: 30px; }
        .qty button { width: 44px; height: 44px; border-radius: 12px; border: none; background: #001F5B; color: #ffffff; font-size: 22px; cursor: pointer; transition: 0.3s; }
        .qty button:hover { background: #003080; }
        .qty b { font-size: 20px; color: #001F5B; width: 30px; text-align: center; }
        .action-btn { width: 100%; padding: 16px; border-radius: 14px; border: none; font-size: 17px; font-weight: bold; cursor: pointer; margin-bottom: 15px; transition: 0.3s; }
        .cart-btn { background: #ACC8E5; color: #001F5B; }
        .cart-btn:hover { background: #001F5B; color: #ffffff; }
        .buy-btn { background: linear-gradient(135deg, #001F5B, #003b99); color: #ffffff; }
        .buy-btn:hover { transform: scale(1.03); box-shadow: 0 12px 30px rgba(0, 31, 91, 0.35); }

        /* Popup CSS */
        .cart-popup { position: fixed; bottom: 30px; right: 30px; background: #001F5B; color: #fff; padding: 16px 20px; border-radius: 14px; box-shadow: 0 12px 30px rgba(0, 31, 91, 0.4); z-index: 2000; animation: slideUp 0.4s ease; }
        .cart-popup p { margin: 0 0 10px; font-weight: 600; }
        .cart-popup button { background: #ACC8E5; border: none; padding: 6px 14px; border-radius: 8px; font-weight: 700; cursor: pointer; color: #001F5B; }
        @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }

        @media (max-width: 900px) { .container { grid-template-columns: 1fr; text-align: center; } .qty { justify-content: center; } }
      `}</style>
      {/* ===== CSS END ===== */}

      {!product && (
        <h2 style={{ textAlign: "center", marginTop: "50px" }}>Product not found</h2>
      )}

      {product && (
        <div className="container">
          <img src={product.image} className="product-image" alt={product.name} />

          <div className="details">
            <h1>{product.name}</h1>
            <h2>₹{product.price}</h2>
            <p>{product.description}</p>

            <div className="qty">
              <button onClick={() => qty > 1 && setQty(qty - 1)}>-</button>
              <b>{qty}</b>
              <button onClick={() => setQty(qty + 1)}>+</button>
            </div>

            <button className="action-btn cart-btn" onClick={addToCart}>
              Add to Cart
            </button>

            <button className="action-btn buy-btn" onClick={buyNow}>
              Buy Now
            </button>
          </div>
        </div>
      )}

      {/* ✅ POPUP */}
      {showPopup && (
        <div className="cart-popup">
          <p>✅ Added to cart</p>
          <button onClick={() => navigate("/cart")}>Go to Cart</button>
        </div>
      )}

      
    </div>
  );
}
