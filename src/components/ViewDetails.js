import React, { useState } from "react";
import AdminHeader from "./AdminHeader"; // ✅ Admin header

function ViewDetails() {
  const customers = [
    {
      id: 1,
      type: "STL",
      name: "Rahul Kumar",
      phone: "9876543210",
      address: "12-45",
      village: "Madhapur",
      state: "Telangana",
      pincode: "500081",
      files: [
        { name: "Gear_Model.stl", qualityCheck: "Passed", qualityStatus: "Pending", process: "Queued" },
        { name: "Engine_Part.stl", qualityCheck: "Paused", qualityStatus: "Pending", process: "Printing" },
      ],
    },
    {
      id: 2,
      type: "PRODUCT",
      name: "Anita Sharma",
      phone: "9123456789",
      address: "45-A",
      village: "Indiranagar",
      state: "Karnataka",
      pincode: "560038",
      products: [
        { productName: "3D Printer Nozzle", qty: 2, status: "Pending" },
        { productName: "PLA Filament", qty: 1, status: "Delivered" },
      ],
    },
  ];

  const [selectedCustomer, setSelectedCustomer] = useState(customers[0]);

  const updateFile = (index, field, value) => {
    if (selectedCustomer.type !== "STL") return;

    const updatedFiles = selectedCustomer.files.map((f, i) =>
      i === index ? { ...f, [field]: value } : f
    );

    setSelectedCustomer({ ...selectedCustomer, files: updatedFiles });
  };

  const copyAddress = () => {
    const c = selectedCustomer;
    navigator.clipboard.writeText(
      `${c.name}\n${c.address}, ${c.village}\n${c.state} - ${c.pincode}\nPhone: ${c.phone}`
    );
    alert("Address copied");
  };

  return (
    <>
      {/* 🔹 Admin Header */}
      <AdminHeader />

      {/* Spacer for fixed header */}
      <div style={{ height: "72px" }}></div>

      <style>{`
        body {
          background: #faf9f7;
          font-family: "Segoe UI", sans-serif;
          color: #2e2e2e;
        }
        .container {
          max-width: 1100px;
          margin: auto;
          padding: 30px;
          min-height: 100vh;
        }
        h1 {
          font-size: 28px;
          margin-bottom: 20px;
          color: #60a5fa;
        }
        .select {
          padding: 10px;
          border-radius: 10px;
          background: #eeeeec;
          color: #2e2e2e;
          border: none;
          margin-bottom: 20px;
          width: 100%;
        }
        .card {
          background: #eeeeec;
          padding: 24px;
          border-radius: 16px;
          margin-bottom: 24px;
          box-shadow: 0 14px 35px rgba(0,0,0,0.15);
          color: #2e2e2e;
        }
        .row {
          display: grid;
          grid-template-columns: repeat(auto-fit,minmax(220px,1fr));
          gap: 16px;
          margin-top: 12px;
        }
        label {
          font-size: 13px;
          color: #2e2e2e;
          display: block;
          margin-bottom: 6px;
          font-weight: 600;
        }
        select {
          width: 100%;
          padding: 10px;
          border-radius: 10px;
          background: #f6f5f2;
          color: #2e2e2e;
          border: 1px solid #cfcfcf;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 12px;
        }
        th, td {
          padding: 14px;
          text-align: left;
          border-bottom: 1px solid #d1d5db;
        }
        th {
          background: #60a5fa;
          color: white;
        }
        tr:nth-child(even) {
          background: #f6f5f2;
        }
        .download {
          background: #60a5fa;
          border: none;
          padding: 6px 14px;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          color: white;
          margin-top: 8px;
        }
        .copy-btn {
          margin-top: 12px;
          padding: 8px 16px;
          border-radius: 10px;
          border: none;
          background: #60a5fa;
          font-weight: 600;
          cursor: pointer;
          color: white;
        }
      `}</style>

      <div className="container">
        <h1>Order View Details</h1>

        <select
          className="select"
          value={selectedCustomer.id}
          onChange={(e) =>
            setSelectedCustomer(customers.find(c => c.id === Number(e.target.value)))
          }
        >
          {customers.map(c => (
            <option key={c.id} value={c.id}>
              {c.name} ({c.type})
            </option>
          ))}
        </select>

        <div className="card">
          <h3>Customer Information</h3>
          <p><strong>Name:</strong> {selectedCustomer.name}</p>
          <p><strong>Phone:</strong> {selectedCustomer.phone}</p>
        </div>

        {selectedCustomer.type === "STL" && (
          <div className="card">
            <h3>STL Files ({selectedCustomer.files.length})</h3>
            {selectedCustomer.files.map((f, i) => (
              <div key={i} className="card">
                <strong>{f.name}</strong>
                <button className="download">Download</button>
                <div className="row">
                  <div>
                    <label>Quality Check</label>
                    <select
                      value={f.qualityCheck}
                      onChange={(e) => updateFile(i, "qualityCheck", e.target.value)}
                    >
                      <option>Passed</option>
                      <option>Failed</option>
                      <option>Paused</option>
                    </select>
                  </div>
                  <div>
                    <label>Quality Status</label>
                    <select
                      value={f.qualityStatus}
                      onChange={(e) => updateFile(i, "qualityStatus", e.target.value)}
                    >
                      <option>Delivered</option>
                      <option>Returned</option>
                      <option>Pending</option>
                    </select>
                  </div>
                  <div>
                    <label>Monitor Process</label>
                    <select
                      value={f.process}
                      onChange={(e) => updateFile(i, "process", e.target.value)}
                    >
                      <option>Queued</option>
                      <option>Printing</option>
                      <option>Failed</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {selectedCustomer.type === "PRODUCT" && (
          <div className="card">
            <h3>Product Orders</h3>
            <table>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Qty</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {selectedCustomer.products.map((p, i) => (
                  <tr key={i}>
                    <td>{p.productName}</td>
                    <td>{p.qty}</td>
                    <td>{p.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="card">
          <h3>Delivery Address</h3>
          <p>
            {selectedCustomer.address}, {selectedCustomer.village}<br/>
            {selectedCustomer.state} - {selectedCustomer.pincode}<br/>
            Phone: {selectedCustomer.phone}
          </p>
          <button className="copy-btn" onClick={copyAddress}>Copy Address</button>
        </div>
      </div>
    </>
  );
}

export default ViewDetails;