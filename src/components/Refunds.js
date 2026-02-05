import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Menu } from "lucide-react";
import AdminHeader from "./AdminHeader";

export default function RefundManagement() {
  const navigate = useNavigate();

  const TOTAL_REFUNDS = 1000;
  const REFUNDS_PER_PAGE = 100;

  // Generate fake refund data
  const refunds = Array.from({ length: TOTAL_REFUNDS }, (_, i) => ({
    refundId: 50001 + i,
    orderId: 10001 + i,
    customerName: `Customer ${i + 1}`,
    amount: `₹${Math.floor(Math.random() * 5000 + 500)}`,
    status: ["Pending", "Completed", "Failed"][i % 3],
    date: `2026-01-${(i % 30) + 1}`,
  }));

  const [currentPage, setCurrentPage] = useState(1);
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("All");

  // Filter refunds based on selected menu
  const filteredRefunds = refunds.filter((r) => {
    if (filter === "All") return true;
    return r.status === filter;
  });

  const startIndex = (currentPage - 1) * REFUNDS_PER_PAGE;
  const currentRefunds = filteredRefunds.slice(
    startIndex,
    startIndex + REFUNDS_PER_PAGE
  );
  const totalPages = Math.ceil(filteredRefunds.length / REFUNDS_PER_PAGE);

  // Stats
  const totalCount = refunds.length;
  const pendingCount = refunds.filter((r) => r.status === "Pending").length;
  const completedCount = refunds.filter((r) => r.status === "Completed").length;
  const failedCount = refunds.filter((r) => r.status === "Failed").length;

  return (
    <>
    <AdminHeader/>
      <style>{`
        body { 
  background: #e5e8eb; 
  font-family: "Segoe UI", sans-serif;
  padding-top:80px; 
}

.header {
  height: 64px;
  background: #ACC8E5;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  box-shadow: 0 4px 20px rgba(0,31,91,0.18);
  position: sticky;
  top: 0;
  z-index: 100;
}

.left-section { display: flex; align-items: center; gap: 12px; }
.title { color: #001F5B; margin: 0; }

.menu-box {
  position: absolute;
  top: 64px;
  right: 24px;
  width: 220px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  background: #FFFFFF;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0,31,91,0.15);
  z-index: 200;
}

.menu-box button {
  background: #ACC8E5;
  border: none;
  padding: 10px;
  border-radius: 12px;
  cursor: pointer;
  color: #001F5B;
  font-weight: 600;
  text-align: left;
  transition: 0.2s;
}
.menu-box button:hover { 
  background: #001F5B; 
  color: #FFFFFF; 
}

.container { padding: 30px; }

.table-box {
  background: #FFFFFF;
  border-radius: 14px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.08);
  max-height: 520px;
  overflow-y: auto;
}

table { width: 100%; border-collapse: collapse; }
thead { position: sticky; top: 0; background: #001F5B; z-index: 10; }
th, td { padding: 14px; font-size: 14px; text-align: center; }
th { color: #ACC8E5; font-weight: 600; }
tbody tr:hover { background: #ACC8E5; }

.status { 
  padding: 6px 14px; 
  border-radius: 20px; 
  font-size: 12px; 
  font-weight: 600; 
}
.Pending { background: #ACC8E5; color: #001F5B; }
.Completed { background: #FFFFFF; color: #001F5B; }
.Failed { background: #A9A9A9; color: #001F5B; }

.view-btn { 
  background: linear-gradient(135deg,  #001F5B); 
  color: #FFFFFF; 
  border: none; 
  padding: 6px 12px; 
  border-radius: 8px; 
  cursor: pointer; 
  font-size: 13px; 
}

.pagination { margin-top: 20px; display: flex; gap: 8px; flex-wrap: wrap; }
.pagination button { 
  padding: 8px 14px; 
  border-radius: 8px; 
  border: 1px solid #A9A9A9; 
  background: #FFFFFF; 
  cursor: pointer; 
}
.pagination button.active { 
  background: #001F5B; 
  color: #FFFFFF; 
  border-color: #001F5B; 
}

      `}</style>

      {/* HEADER */}
      <div className="header">
        <div className="left-section">
          <h2 className="title">Refund Management</h2>
        </div>

        <div className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
          <Menu size={20} color="#5b21b6" />
        </div>

        {menuOpen && (
          <div className="menu-box">
            <button onClick={() => { setFilter("All"); setCurrentPage(1); }}>Total Refunds: {totalCount}</button>
            <button onClick={() => { setFilter("Pending"); setCurrentPage(1); }}>Pending: {pendingCount}</button>
            <button onClick={() => { setFilter("Completed"); setCurrentPage(1); }}>Completed: {completedCount}</button>
            <button onClick={() => { setFilter("Failed"); setCurrentPage(1); }}>Failed: {failedCount}</button>
          </div>
        )}
      </div>

      {/* TABLE */}
      <div className="container">
        <div className="table-box">
          <table>
            <thead>
              <tr>
                <th>Refund ID</th>
                <th>Order ID</th>
                <th>Customer Name</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {currentRefunds.map((r, i) => (
                <tr key={i}>
                  <td>{r.refundId}</td>
                  <td>{r.orderId}</td>
                  <td>{r.customerName}</td>
                  <td>{r.amount}</td>
                  <td><span className={`status ${r.status}`}>{r.status}</span></td>
                  <td>{r.date}</td>
                  <td><button className="view-btn">View</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div className="pagination">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              className={currentPage === i + 1 ? "active" : ""}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}