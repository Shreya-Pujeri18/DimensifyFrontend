import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import AdminHeader from "./AdminHeader";

export default function ProductManagement() {
  const navigate = useNavigate();

  const TOTAL_PRODUCTS = 1000;
  const PRODUCTS_PER_PAGE = 100;

  const products = Array.from({ length: TOTAL_PRODUCTS }, (_, i) => ({
    productId: 5001 + i,
    productName: `Product ${i + 1}`,
    price: `₹${Math.floor(Math.random() * 5000 + 500)}`,
    status: ["Active", "Inactive", "Out of Stock"][i % 3],
  }));

  const [currentPage, setCurrentPage] = useState(1);

  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const currentProducts = products.slice(
    startIndex,
    startIndex + PRODUCTS_PER_PAGE
  );
  const totalPages = Math.ceil(TOTAL_PRODUCTS / PRODUCTS_PER_PAGE);

  return (
    <>
    <AdminHeader/>
      {/* ================= CSS (SAME AS ORDERS) ================= */}
      <style>{`
       body {
  background: #e9ecef;
  font-family: "Segoe UI", sans-serif;
  padding-top:80px;
}

.header {
  height: 64px;
  background: #ACC8E5;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 24px;
  // box-shadow: 0 4px 20px  #ACC8E5;
  position: sticky;
  top: 0;
  z-index: 100;
}

.title {
  color: #001F5B;
  margin: 0;
}

.container {
  padding: 30px;
}

.table-box {
  background: #FFFFFF;
  border-radius: 14px;
  // box-shadow: 0 10px 30px #ACC8E5;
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

/* 🔒 RED / GREEN / ORANGE — NOT TOUCHED */
.active {
  background: #ecfdf5;
  color: #047857;
}

.inactive {
  background: #fff7ed;
  color: #c2410c;
}

.out {
  background: #fef2f2;
  color: #b91c1c;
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

      `}</style>

      {/* ================= HEADER WITH BACK ================= */}
      <div className="header">
        <h2 className="title">Product Management</h2>
      </div>

      {/* ================= CONTENT ================= */}
      <div className="container">
        <div className="table-box">
          <table>
            <thead>
              <tr>
                <th>Product ID</th>
                <th>Product Name</th>
                <th>Price</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {currentProducts.map((product, index) => (
                <tr key={index}>
                  <td>{product.productId}</td>
                  <td>{product.productName}</td>
                  <td>{product.price}</td>
                  <td>
                    <span
                      className={`status ${
                        product.status === "Active"
                          ? "active"
                          : product.status === "Inactive"
                          ? "inactive"
                          : "out"
                      }`}
                    >
                      {product.status}
                    </span>
                  </td>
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