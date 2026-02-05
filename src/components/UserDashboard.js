import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { FaDownload, FaCube, FaLayerGroup } from "react-icons/fa";
import Header from "./Headers";
import Footers from "./Footers";

export default function UserDashboard() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [qty, setQty] = useState(1);
  const [text, setText] = useState("");
  const fileInputRef = useRef(null);
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Check login status
    const user = localStorage.getItem("user3d");
    if (user) setIsLoggedIn(true);

    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:2026/get-products");
      const data = await res.json();
      if (data.success) {
        setProducts(data.products);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ ONLY 6 PRODUCTS
  const featuredSix = products.slice(0, 6);

  // ✅ REPEAT FOR MARQUEE
  const marqueeProducts = [...featuredSix, ...featuredSix];

  return (
    <div className="page">
      <Header isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />

      <style>{`
* {
  box-sizing: border-box;
  font-family: "Segoe UI", sans-serif;
}
body { margin:0; }
.page { min-height: 100vh; background: linear-gradient(135deg, #FFFFFF); }
h1{ font-size:40px; font-weight:bold; color: #001F5B; text-align:center; }
h2{ font-size:22px; font-weight:bold; color:#001F5B; text-align:center; }
h3{ font-size:18px; font-weight:bold; color:#001F5B; text-align:center; }
.container { max-width:1200px; margin:auto; padding:40px 20px; }
.text{ margin-bottom:24px; background-color:#abbde2; width:100%; border-radius:18px; padding:28px; }
.card { text-align:center; margin-bottom:24px; background:#FFFFFF; border-radius:18px; padding:22px; box-shadow:0 15px 35px rgba(0,31,91,0.25); cursor:pointer; }
.product-image { width:100%; height:180px; object-fit:cover; border-radius:14px; margin-bottom:10px; }
.price { font-size:22px; font-weight:bold; color:#001F5B; }
.download { background: linear-gradient(135deg,#001F5B); color:#FFFFFF; border:none; padding:14px 20px; border-radius:12px; cursor:pointer; display:inline-flex; align-items:center; gap:10px; margin:25px 0; }
.card-title { font-size:18px; font-weight:bold; color:#001F5B; display:flex; align-items:center; gap:10px; margin-bottom:15px; }
.dimensions { display:flex; gap:15px; }
.dim-box { flex:1; background:#ACC8E5; padding:15px; border-radius:12px; text-align:center; }
.dim-box span { display:block; font-size:18px; color:#001F5B; }
.config { display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:18px; }
label { text-align:left; font-weight:600; color:#001F5B; margin:10px 0 6px; display:block; }
select { width:100%; padding:10px; border-radius:10px; border:1px solid #A9A9A9; }
.radio { display:flex; gap:25px; margin:10px 0 20px; }
.color { width:40px; height:40px; background:#001F5B; border-radius:50%; margin-bottom:20px; }
.qty { display:flex; align-items:center; gap:15px; margin-bottom:20px; }
.qty button { width:38px; height:38px; border-radius:10px; border:none; background:#001F5B; color:#FFFFFF; font-size:20px; }
textarea { width:100%; min-height:100px; padding:12px; border-radius:12px; border:1px solid #A9A9A9; }
.count { text-align:right; font-size:13px; color:#A9A9A9; }
.marquee { width:100%; overflow:hidden; position:relative; }
.marquee-track { display:flex; gap:20px; width:max-content; animation:marquee 18s linear infinite; }
@keyframes marquee { 0% { transform:translateX(0); } 100% { transform:translateX(-50%); } }
      `}</style>

      <main className="container">
        <div className="text">
          <h1>Professional 3D Printing</h1>
          <h3>
            Transform your ideas into reality with cutting-edge 3D printing
            technology. From prototypes to production, we deliver precision and quality.
          </h3>
        </div>

        <h2>Our 3D Printing Services</h2>

        <div className="marquee">
          <div className="products marquee-track">
           {marqueeProducts.map((p, index) => (
  <div
    key={`${p.id}-${index}`}
    className="card"
    onClick={() => navigate(`/productdetails/:id`, { state: p })}
  >
    <img src={p.image} className="product-image" alt={p.name} />
    <h3>{p.name}</h3>
    <p className="price">₹{p.price}</p>
    {p.offer > 0 && (
      <p style={{ color: "green", fontWeight: "bold" }}>
        {p.offer}% OFF
      </p>
    )}
  </div>
))}

            
          </div>
        </div>

        <button className="download">
          <FaDownload /> Download STL File
        </button>

        <div className="cards">
          <div className="card-title">
            <FaCube /> Maximum Print Dimensions
          </div>
          <div className="dimensions">
            <div className="dim-box">Max Height <span>220mm</span></div>
            <div className="dim-box">Max Width <span>220mm</span></div>
            <div className="dim-box">Max Depth <span>250mm</span></div>
          </div>
        </div>

        <div className="card">
          <div className="card-title">
            <FaLayerGroup /> Print Configuration
          </div>

          <div className="config">
            <div>
              <label>Layer Height</label>
              <select><option>Normal (0.15mm)</option></select>
            </div>
            <div>
              <label>Infill Density</label>
              <select><option>20% Fill</option></select>
            </div>
            <div>
              <label>Infill Pattern</label>
              <select><option>Grid Pattern</option></select>
            </div>
            <div>
              <label>Material Type</label>
              <select><option>PLA Filament</option></select>
            </div>
          </div>

          <label>Support Structure</label>
          <div className="radio">
            <label><input type="radio" name="s" /> Not Required</label>
            <label><input type="radio" name="s" /> Required</label>
          </div>

          <label>Material Color</label>
          <div className="color"></div>

          <label>Order Configuration</label>
          <div className="qty">
            <button onClick={() => qty > 1 && setQty(qty - 1)}>-</button>
            <b>{qty}</b>
            <button onClick={() => setQty(qty + 1)}>+</button>
            <span>Minimum Order: 1 piece</span>
          </div>

          <label>Special Instructions</label>
          <textarea
            maxLength={500}
            value={text}
            onChange={e => setText(e.target.value)}
          />
          <div className="count">
            {500 - text.length} / 500 characters remaining
          </div>
        </div>
      </main>

      <Footers />
    </div>
  );
}
