import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import StoreHeader from "./StoreHeader";

export default function OnlineStore() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [products, setProducts] = useState({});
  const [categories, setCategories] = useState(["All"]);
  const [cartCount, setCartCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:2026/get-products")
      .then(res => {
        const fetchedProducts = res.data.products || [];
        const grouped = {};
        fetchedProducts.forEach(p => {
          const cat = p.category || "Others";
          if (!grouped[cat]) grouped[cat] = [];
          grouped[cat].push(p);
        });
        setProducts(grouped);
        setCategories(["All", ...Object.keys(grouped)]);
      });

    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartCount(savedCart.length);
  }, []);

 const addToCart = (product) => {
  const isLoggedIn = localStorage.getItem("user3d");

  if (!isLoggedIn) {
    localStorage.setItem("pendingCartItem", JSON.stringify(product));
    navigate("/userlogin");
    return;
  }

  const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
  savedCart.push(product);
  localStorage.setItem("cart", JSON.stringify(savedCart));
  setCartCount(savedCart.length);
  alert(`${product.name} added to cart!`);
};


  const orderedCategories = activeCategory === "All"
    ? Object.keys(products)
    : [activeCategory, ...Object.keys(products).filter(c => c !== activeCategory)];

  return (
    <>
      <StoreHeader cartCount={cartCount} />

      <div className="store-container" style={{ padding: "20px 40px" }}>
        <div className="category-bar" style={{ display: "flex", gap: 12, marginBottom: 30 }}>
          {categories.map(cat => (
            <button
              key={cat}
              className={`category-btn ${activeCategory === cat ? "active" : ""}`}
              style={{
                padding: "8px 18px",
                borderRadius: 20,
                border: "1px solid #A9A9A9",
                background: activeCategory === cat ? "#001F5B" : "#fff",
                color: activeCategory === cat ? "#fff" : "#001F5B",
                cursor: "pointer",
                fontWeight: 500
              }}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {orderedCategories.map(section => (
          <div className="section" key={section} style={{ marginBottom: 45 }}>
            <div className="section-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <div className="section-title" style={{ fontSize: 20, fontWeight: 700, color: "#001F5B" }}>{section}</div>
              <button
                className="view-more"
                style={{ background: "#001F5B", color: "#fff", border: "none", padding: "6px 14px", borderRadius: 8, cursor: "pointer", fontSize: 13 }}
                onClick={() => navigate(`/category/${encodeURIComponent(section)}`)}
              >
                View more
              </button>
            </div>

            <div className="product-row" style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 20 }}>
              {products[section]?.slice(0, 5).map(product => (
               <div
  className="product-card"
  key={product._id}
  onClick={() => navigate(`/productdetails/${product._id}`, { state: product })}
  style={{
    background: "#fff",
    borderRadius: 16,
    boxShadow: "0 6px 16px #ACC8E5",
    padding: 14,
    textAlign: "center",
    cursor: "pointer"
  }}
>

                  <img src={product.image} alt={product.name} className="product-image" style={{ width: "100%", height: 100, objectFit: "cover", borderRadius: 12 }} />
                  <div className="product-name" style={{ marginTop: 10, fontWeight: 600, color: "#001F5B" }}>{product.name}</div>
                  <div className="product-price" style={{ marginTop: 4, fontWeight: 700, color: "#001F5B" }}>₹{product.price}</div>
                  <button
                  
  onClick={(e) => {
    e.stopPropagation();
    addToCart(product);
  }}

                    style={{ padding: "6px 12px", marginTop: 8, borderRadius: 8, background: "#001F5B", color: "#fff", cursor: "pointer", fontSize: 13 }}
                  >
                    🛒
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
