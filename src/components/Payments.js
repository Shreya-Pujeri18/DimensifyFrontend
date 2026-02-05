import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Menu } from "lucide-react";
import AdminHeader from "./AdminHeader";

export default function PaymentManagement() {
  const navigate = useNavigate();

  const TOTAL_PAYMENTS = 1000;
  const PAYMENTS_PER_PAGE = 100;

  // Generate fake payment data
  const payments = Array.from({ length: TOTAL_PAYMENTS }, (_, i) => ({
    txnId: 90001 + i,
    orderId: 10001 + i,
    customerName: `Customer ${i + 1}`,
    amount: `₹${Math.floor(Math.random() * 5000 + 500)}`,
    method: ["Credit Card", "UPI", "Wallet"][i % 3],
    status: ["Success", "Pending", "Failed"][i % 3],
    date: `2026-01-${(i % 30) + 1}`,
    refunded: i % 10 === 0 ? true : false, // 10% refunded
  }));

  const [currentPage, setCurrentPage] = useState(1);
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("All"); // Filter for table

  // Filter payments dynamically
  const filteredPayments = payments.filter((p) => {
    if (filter === "All") return true;
    if (filter === "Pending") return p.status === "Pending";
    if (filter === "Failed") return p.status === "Failed";
    if (filter === "Refunded") return p.refunded;
    return true;
  });

  const startIndex = (currentPage - 1) * PAYMENTS_PER_PAGE;
  const currentPayments = filteredPayments.slice(
    startIndex,
    startIndex + PAYMENTS_PER_PAGE
  );
  const totalPages = Math.ceil(filteredPayments.length / PAYMENTS_PER_PAGE);

  // Stats
  const totalCount = payments.length;
  const pendingCount = payments.filter((p) => p.status === "Pending").length;
  const failedCount = payments.filter((p) => p.status === "Failed").length;
  const refundedCount = payments.filter((p) => p.refunded).length;

  return (
    <>
    <AdminHeader/>
      <style>{`
       body { 
  background: #e5e8ec; 
  font-family: "Segoe UI", sans-serif; 
}

.header {
  height: 64px;
  background: #ACC8E5;
  border-radius:8px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  // box-shadow: 0 4px 20px #ACC8E5;
  position: sticky;
  top: 0;
  z-index: 100;
  padding-top:85px;
}

.left-section { 
  display: flex; 
  align-items: center; 
  gap: 12px; 
}

.title { 

  color: #001F5B; 
  margin: 2px; 
}

.menu-box {
  position: absolute;
  top: 130px;
  right: 24px;
  width: 200px;
  background: #e0e4e8;
  border-radius: 12px;
  box-shadow: 0 10px 30px #ACC8E5;
  display: flex;
  flex-direction: column;
  padding: 12px;
  gap: 10px;
  z-index: 200;
}

.menu-box button {
  background: #001F5B;
  border: none;
  padding: 10px;
  border-radius: 12px;
  cursor: pointer;
  color: #ACC8E5;
  font-weight: 600;
  transition: 0.2s;
  text-align: left;
}

.menu-box button:hover { 
  background: #001F5B; 
  color: #FFFFFF; 
}

.container { 
  padding: 30px; 
}

.table-box { 
  background: #FFFFFF; 
  border-radius: 14px; 
  box-shadow: 0 10px 30px rgba(0,0,0,0.08); 
  max-height: 520px; 
  overflow-y: auto; 
}

table { 
  width: 100%; 
  border-collapse: collapse; 
}

thead { 
  position: sticky; 
  top: 0; 
  background: #001F5B; 
  z-index: 10; 
}

th, td { 
  padding: 14px; 
  font-size: 14px; 
  text-align: center; 
}

th { 
  color: #ACC8E5; 
  font-weight: 600; 
}

tbody tr:hover { 
  background: #ACC8E5; 
}

.status { 
  padding: 6px 14px; 
  border-radius: 20px; 
  font-size: 12px; 
  font-weight: 600; 
}

.Pending { background: #ACC8E5; color: #001F5B; }
.Completed { background: #FFFFFF; color: #001F5B; }
.Failed { background: #A9A9A9; color: #001F5B; }

.Refunded { 
  background: #001F5B; 
  color: #ACC8E5; 
}

.view-btn { 
  background: linear-gradient(135deg, #001F5B); 
  color: #FFFFFF; 
  border: none; 
  padding: 6px 12px; 
  border-radius: 8px; 
  cursor: pointer; 
  font-size: 13px; 
}

.pagination { 
  margin-top: 20px; 
  display: flex; 
  gap: 8px; 
  flex-wrap: wrap; 
}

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
          <h2 className="title">Payment Management</h2>
        </div>

        <div className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
          <Menu size={20} color="#001F5B" />
        </div>

        {menuOpen && (
          <div className="menu-box">
            <button onClick={() => { setFilter("All"); setCurrentPage(1); }}>Total Payments: {totalCount}</button>
            <button onClick={() => { setFilter("Pending"); setCurrentPage(1); }}>Pending: {pendingCount}</button>
            <button onClick={() => { setFilter("Failed"); setCurrentPage(1); }}>Failed: {failedCount}</button>
            <button onClick={() => { setFilter("Refunded"); setCurrentPage(1); }}>Refunded: {refundedCount}</button>
          </div>
        )}
      </div>

      {/* TABLE */}
      <div className="container">
        <div className="table-box">
          <table>
            <thead>
              <tr>
                <th>Txn ID</th>
                <th>Order ID</th>
                <th>Customer Name</th>
                <th>Amount</th>
                <th>Payment Method</th>
                <th>Status</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {currentPayments.map((p, i) => (
                <tr key={i}>
                  <td>{p.txnId}</td>
                  <td>{p.orderId}</td>
                  <td>{p.customerName}</td>
                  <td>{p.amount}</td>
                  <td>{p.method}</td>
                  <td><span className={`status ${p.refunded ? "Refunded" : p.status}`}>{p.refunded ? "Refunded" : p.status}</span></td>
                  <td>{p.date}</td>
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