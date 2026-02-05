import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import AdminHeader from "./AdminHeader";

export default function Order() {
  const navigate = useNavigate();

  const TOTAL_USERS = 1000;
  const USERS_PER_PAGE = 100;

  const orders = Array.from({ length: TOTAL_USERS }, (_, i) => ({
    orderId: 10001 + i,
    customerName: `Customer ${i + 1}`,
    amount: `₹${Math.floor(Math.random() * 5000 + 500)}`,
    stlFiles: Math.floor(Math.random() * 5) + 1,
  }));

  const [currentPage, setCurrentPage] = useState(1);

  const startIndex = (currentPage - 1) * USERS_PER_PAGE;
  const currentOrders = orders.slice(startIndex, startIndex + USERS_PER_PAGE);
  const totalPages = Math.ceil(TOTAL_USERS / USERS_PER_PAGE);

  return (
    <>
    <AdminHeader/>
      {/* ================= CSS ================= */}
      <style>{`
        body {
  background: #e0e3e7;
  font-family: "Segoe UI", sans-serif;
  padding-top: 80px;
}

.header {
  height: 64px;
  background: #ACC8E5;
  border-radius:8px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 24px;
  box-shadow: 0 4px 20px rgba(0,31,91,0.18);
  position: sticky;
  top: 0;
  z-index: 100;
}

.title {
  color: #001F5B;
  margin: 5px;
}

.order-container {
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

.view-btn {
  background: linear-gradient(135deg,  #001F5B);
  color: #FFFFFF;
  border: none;
  padding: 8px 14px;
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

.view-btn:hover {
  background: #001F5B;
}

      `}</style>

      {/* ================= HEADER WITH BACK ================= */}
      <div className="header">
        <h2 className="title">Order Management</h2>
      </div>

      {/* ================= CONTENT ================= */}
      <div className="order-container">
        <div className="table-box">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer Name</th>
                <th>Amount</th>
                <th>No. of STL Files</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {currentOrders.map((order, index) => (
                <tr key={index}>
                  <td>{order.orderId}</td>
                  <td>{order.customerName}</td>
                  <td>{order.amount}</td>
                  <td>{order.stlFiles}</td>
                  <td>
                    <button className="view-btn">View Details</button>
                  </td>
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