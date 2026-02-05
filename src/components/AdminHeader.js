import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ClipboardList,
  ShoppingCart,
  Package,
  CreditCard,
  RotateCcw,
  PlusSquare,
  Layers,
  Eye,
  LogOut,
} from "lucide-react";

export default function AdminHeader() {
  const navigate = useNavigate();

  const icons = [
    { name: "Order Details", icon: <ClipboardList />, path: "/orderdetails" },
    { name: "Orders", icon: <ShoppingCart />, path: "/orders" },
    { name: "Products", icon: <Package />, path: "/products" },
    { name: "Payments", icon: <CreditCard />, path: "/payments" },
    { name: "Refunds", icon: <RotateCcw />, path: "/refunds" },
    { name: "Add Product", icon: <PlusSquare />, path: "/addproducts" },
    { name: "Categories", icon: <Layers />, path: "/addcategories" },
    { name: "View Products", icon: <Eye />, path: "/viewproducts" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("adminLoggedIn");
    navigate("/");
  };

  return (
    <div className="admin-header">
      <style>{`
        .admin-header {
  height: 70px;
  background: linear-gradient(135deg,  #001F5B);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 28px;
  box-shadow: 0 4px 14px rgba(0,31,91,0.18);
  position: fixed;
  top: 0;
  left: 0;
  width: 98%;
  z-index: 1000;
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-box {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #ACC8E5);
  color:  #001F5B;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
}

.company {
  font-size:25px;
  font-weight: 700;
  color:  #ACC8E5;
}

.icon-group {
  display: flex;
  align-items: center;
  gap: 14px;
}

.icon-btn {
  background: #FFFFFF;
  padding: 9px;
  border-radius: 10px;
  cursor: pointer;
  position: relative;
  color: #001F5B;
}

.icon-btn:hover {
  background: #ACC8E5;
}

/* Tooltip */
.icon-btn span {
  position: absolute;
  bottom: -34px;
  left: 50%;
  transform: translateX(-50%);
  background: #001F5B;
  color: #FFFFFF;
  font-size: 12px;
  padding: 4px 8px;
  border-radius: 6px;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: 0.3s;
}

.icon-btn:hover span {
  opacity: 1;
}

      `}</style>

      {/* LOGO */}
      <div className="logo">
        <div className="logo-box">D3</div>
        <div className="company">Dimensify3D</div>
      </div>

      {/* ICONS */}
      <div className="icon-group">
        {icons.map((item, i) => (
          <div
            key={i}
            className="icon-btn"
            onClick={() => navigate(item.path)}
          >
            {item.icon}
            <span>{item.name}</span>
          </div>
        ))}

        {/* LOGOUT */}
        <div className="icon-btn" onClick={handleLogout}>
          <LogOut />
          <span>Logout</span>
        </div>
      </div>
    </div>
  );
}