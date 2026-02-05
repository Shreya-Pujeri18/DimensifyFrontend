import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function CategoryProducts() {
  const { category } = useParams();
  const decodedCategory = decodeURIComponent(category);
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");

  // Load products and cart
  useEffect(() => {
    axios
      .get("http://localhost:2026/get-products")
      .then((res) => {
        const allProducts = res.data.products || [];
        const filteredProducts = allProducts.filter(
          (p) => p.category === decodedCategory
        );
        setProducts(filteredProducts);
      })
      .catch((err) => console.error(err));

    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, [decodedCategory]);

  // Add product to cart
  const addToCart = (product) => {
    const isExist = cart.find((p) => p.id === product.id);
    let newCart = [];
    if (!isExist) {
      newCart = [...cart, { ...product, quantity: 1 }];
    } else {
      newCart = cart.map((p) =>
        p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
      );
    }
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
    alert(`${product.name} added to cart!`);
  };

  // Filter products by search
  const displayedProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <style>{`
        body {
          margin: 0;
          font-family: "Segoe UI", sans-serif;
          background: #FFFFFF;
        }

        .store-container {
          padding: 20px 40px;
        }

        .store-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          background-color: #ACC8E5;
          height: 80px;
          border-radius: 8px;
          padding: 0 20px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }

        .store-title {
          font-size: 28px;
          font-weight: 700;
          color: #001F5B;
        }

        .search-cart {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .search-cart input {
          padding: 10px 14px;
          border-radius: 20px;
          border: 1px solid #A9A9A9;
          outline: none;
        }

        .cart-btn {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: #001F5B;
          color: #fff;
          border: none;
          cursor: pointer;
          font-size: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .cart-count {
          position: absolute;
          top: -5px;
          right: -5px;
          background: red;
          color: #fff;
          font-size: 10px;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .section-title {
          font-size: 24px;
          font-weight: 600;
          color: #001F5B;
          margin-bottom: 20px;
        }

        .product-row {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 20px;
        }

        .product-card {
          background: #FFFFFF;
          border-radius: 16px;
          box-shadow: 0 6px 14px #ACC8E5;
          padding: 12px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          text-align: center;
          transition: transform 0.2s;
        }

        .product-card:hover {
          transform: translateY(-5px);
        }

        .product-image {
          width: 100%;
          height: 120px;
          object-fit: cover;
          border-radius: 12px;
        }

        .product-name {
          margin-top: 8px;
          font-weight: 600;
          color: #001F5B;
          font-size: 14px;
        }

        .product-price {
          margin-top: 4px;
          font-weight: 700;
          color: #001F5B;
          font-size: 13px;
        }

        .add-cart-btn {
          padding: 6px 12px;
          margin-top: 6px;
          border-radius: 8px;
          background: #001F5B;
          color: #fff;
          cursor: pointer;
          font-size: 13px;
        }

        @media (max-width: 900px) {
          .product-row {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>

      <div className="store-container">
        <div className="store-header">
          <div className="store-title">Dimensify3D – {decodedCategory}</div>
          <div className="search-cart">
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className="cart-btn" onClick={() => navigate("/cart")}>
              🛒
              {cart.length > 0 && (
                <span className="cart-count">{cart.length}</span>
              )}
            </button>
          </div>
        </div>

        <div className="section-title">{decodedCategory} Products</div>

        <div className="product-row">
          {displayedProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <img
                src={product.image}
                alt={product.name}
                className="product-image"
              />
              <div className="product-name">{product.name}</div>
              <div className="product-price">₹{product.price}</div>
              <button
                className="add-cart-btn"
                onClick={() => addToCart(product)}
              >
                🛒
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
