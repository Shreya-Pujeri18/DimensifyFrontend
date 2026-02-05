import React from "react";
import { ShoppingCart, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function StoreHeader({ cartCount = 0 }) {
  const navigate = useNavigate();

  return (
    <>
      <style>{`
        .store-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 18px 30px;
          margin-bottom: 30px;
          background: linear-gradient(135deg, #001F5B, #003F88);
          border-radius: 14px;
          color: #fff;
          box-shadow: 0 10px 30px rgba(0,0,0,0.25);
        }

        .store-logo {
          font-size: 28px;
          font-weight: 800;
          cursor: pointer;
          letter-spacing: 0.5px;
        }

        .store-actions {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .search-box {
          background: #fff;
          padding: 8px 14px;
          border-radius: 30px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .search-box input {
          border: none;
          outline: none;
          font-size: 14px;
        }

        .cart-icon {
          position: relative;
          background: #fff;
          color: #001F5B;
          padding: 10px;
          border-radius: 50%;
          cursor: pointer;
        }

        .cart-badge {
          position: absolute;
          top: -6px;
          right: -6px;
          background: red;
          color: #fff;
          font-size: 11px;
          font-weight: bold;
          padding: 3px 6px;
          border-radius: 50%;
        }
      `}</style>

      <div className="store-header">
        <div className="store-logo" onClick={() => navigate("/")}>
          Dimensify3D
        </div>

        <div className="store-actions">
          <div className="search-box">
            <Search size={18} />
            <input type="text" placeholder="Search products..." />
          </div>

          <div className="cart-icon" onClick={() => navigate("/cart")}>
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <div className="cart-badge">{cartCount}</div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
