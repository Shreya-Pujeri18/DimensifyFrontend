import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  ClipboardList,
  Package,
  CreditCard,
  RotateCcw,
  PlusSquare,
  Layers,
  Eye,
  Bell,
  LogOut,
} from "lucide-react";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [showAllNotify, setShowAllNotify] = useState(false);
  const [newConsultancies, setNewConsultancies] = useState(0);
  const [newHelpRequests, setNewHelpRequests] = useState(0);

  const newOrders = 5; // static for now

  const totalNotifications =
    newOrders + newConsultancies + newHelpRequests;


  const handleLogout = () => {
    localStorage.removeItem("adminLoggedIn");
    navigate("/");
  };

 
  /* ===============================
     FETCH NOTIFICATIONS (MERGED)
  =============================== */
  const fetchNotifications = async () => {
    try {
      // ✅ HELP REQUEST COUNT (from second code)
      const helpRes = await fetch("http://localhost:2026/help");
      if (helpRes.ok) {
        const helpData = await helpRes.json();
        setNewHelpRequests(helpData.length);
      }

      // ✅ CONSULTANCY COUNT (optional / safe)
      const consultancyRes = await fetch("http://localhost:2026/api/consultancy/count");
      if (consultancyRes.ok) {
        const consultancyData = await consultancyRes.json();
        setNewConsultancies(consultancyData.count || 0);
      }
    } catch (err) {
      console.error("Failed to fetch notifications", err);
    }
  };

  // LOAD ON START + AUTO REFRESH
  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, []);



  const dashboardCards = [
    {
      title: "Order Details",
      desc: "View the latest customer orders",
      icon: <ClipboardList size={36} />,
      action: () => navigate("/orderdetails"),
    },
    {
      title: "Order Management",
      desc: "View and manage customer orders",
      icon: <ShoppingCart size={36} />,
      action: () => navigate("/orders"),
    },
    {
      title: "Product Management",
      desc: "Add, update and delete products",
      icon: <Package size={36} />,
      action: () => navigate("/products"),
    },
    {
      title: "Payment Management",
      desc: "Track transactions and payments",
      icon: <CreditCard size={36} />,
      action: () => navigate("/payments"),
    },
    {
      title: "Refund Management",
      desc: "Handle customer refunds",
      icon: <RotateCcw size={36} />,
      action: () => navigate("/refunds"),
    },
    {
      title: "Add New Product",
      desc: "Create and publish new products",
      icon: <PlusSquare size={36} />,
      action: () => navigate("/addproducts"),
    },
    {
      title: "Add Category",
      desc: "Create and manage product categories",
      icon: <Layers size={36} />,
      action: () => navigate("/addcategories"),
    },
    {
      title: "View Products",
      desc: "Edit and update existing products",
      icon: <Eye size={36} />,
      action: () => navigate("/viewproducts"),
    },
  ];

  return (
    <div className="admin-root">
      <style>{`
       body {
  margin: 0;
  font-family: "Inter", sans-serif;
  background: #f8f7ff; /* changed from #f8f7ff */
}

.admin-root {
  min-height: 100vh;
}

.header {
  height: 90px;
  background: linear-gradient(135deg,  #001F5B); /* gradient with your palette */
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 28px;
  box-shadow: 0 4px 14px rgba(0,31,91,0.18); /* adapted shadow to dark blue */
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
  color: #001F5B;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  font-size: 14px;
}

.company {
  font-size: 25px;
  font-weight: 700;
  color:  #ACC8E5;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
  position: relative;
}

.icon-btn {
  background: #FFFFFF;
  border-radius: 10px;
  padding: 8px;
  cursor: pointer;
  position: relative;
}

.right-section {
  display: flex;
  align-items: center;
  gap: 18px;
  position: relative;
}

.notify {
  cursor: pointer;
  position: relative;
  font-size: 22px;
  color: #001F5B;
}

.notify-badge {
  position: absolute;
  top: -6px;
  right: -8px;
  background: #db2727; /* replaced red with gray */
  color: #FFFFFF;
  font-size: 11px;
  padding: 3px 7px;
  border-radius: 999px;
  font-weight: 700;
}

.notify-box {
  position: absolute;
  top: 46px;
  right: 0;
  background: #FFFFFF;
  padding: 16px;
  border-radius: 16px;
  width: 280px;
  box-shadow: 0 18px 35px rgba(0,31,91,0.2);
  z-index: 100;
}

.notify-item {
  margin-top: 10px;
  padding: 12px;
  border-radius: 12px;
  background: #ACC8E5;
  display: flex;
  justify-content: space-between;
  cursor: pointer;
  font-weight: 600;
}

.item-badge {
  background: #df2c2c;
  color: #FFFFFF;
  font-size: 11px;
  padding: 10px 9px;
  border-radius: 999px;
}

.dashboard-content {
  padding: 60px 90px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 36px;
}

.dashboard-card {
  height: 200px;
  background: #FFFFFF;
  border-radius: 26px;
  padding: 34px;
  box-shadow: 0 18px 45px rgba(0,31,91,0.25);
  transition: all 0.35s ease;
  cursor: pointer;
}

.dashboard-card:hover {
  transform: translateY(-10px);
}

.card-icon {
  width: 70px;
  height: 70px;
  background: #001F5B;
  border-radius: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ACC8E5;
  margin-bottom: 18px;
}

.card-title {
  font-size: 20px;
  font-weight: 700;
  color: #001F5B;
}

.card-desc {
  font-size: 14px;
  padding: 8px;
  text-align: left;
  color: #001F5B;
}

      `}</style>

      {/* HEADER */}
      <div className="header">
        <div className="logo">
    <div className="logo-box">
  <img src="/logo.png" alt="Logo" />
</div>

          <div className="company">Dimensify3D</div>
        </div>

         <div className="right-section">
          <div
            className="notify"
            onClick={() => {
              fetchNotifications();
              setShowAllNotify(!showAllNotify);
            }}
          >
            🔔
            {totalNotifications > 0 && (
              <span className="notify-badge">{totalNotifications}</span>
            )}

            {showAllNotify && (
              <div className="notify-box">
                <div
                  className="notify-item"
                  onClick={() => navigate("/viewdetails")}
                >
                  <span>📦 Orders</span>
                  {newOrders > 0 && <span className="item-badge">{newOrders}</span>}
                </div>

                <div
                  className="notify-item"
                  onClick={() => navigate("/adminconsultancy")}
                >
                  <span>💬 Consultancy</span>
                  {newConsultancies > 0 && (
                    <span className="item-badge">{newConsultancies}</span>
                  )}
                </div>

                <div
                  className="notify-item"
                  onClick={() => navigate("/adminhelp")}
                >
                  <span>🆘 Help Requests</span>
                  {newHelpRequests > 0 && (
                    <span className="item-badge">{newHelpRequests}</span>
                  )}
                </div>
              </div>
            )}
          </div>

        

          <div className="icon-btn" onClick={handleLogout} title="Logout">
            <LogOut size={18} />
          </div>
        </div>
      </div>

      {/* DASHBOARD */}
      <div className="dashboard-content">
        {dashboardCards.map((card, i) => (
          <div key={i} className="dashboard-card" onClick={card.action}>
            <div className="card-icon">{card.icon}</div>
            <div className="card-title">{card.title}</div>
            <div className="card-desc">{card.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}