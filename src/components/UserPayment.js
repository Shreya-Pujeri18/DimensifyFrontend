import React, { useState } from "react";

export default function UserPayment() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = Math.round(total * 0.1);
  const final = total - discount;

  const [method, setMethod] = useState("cod");

  return (
    <>
      <style>{`
        body {
          background: #f1f3f6;
          font-family: Arial, sans-serif;
        }

        .payment-wrapper {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
        }

        .payment-card {
          background: #fff;
          width: 100%;
          max-width: 520px;
          padding: 24px;
          border-radius: 6px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }

        .payment-card h2 {
          font-size: 20px;
          margin-bottom: 16px;
          border-bottom: 1px solid #eee;
          padding-bottom: 10px;
        }

        .payment-option {
          display: flex;
          align-items: center;
          padding: 12px;
          border: 1px solid #ddd;
          border-radius: 4px;
          margin-bottom: 12px;
          cursor: pointer;
        }

        .payment-option input {
          margin-right: 10px;
        }

        .payment-option.active {
          border-color: #2874f0;
          background: #f5faff;
        }

        .offers {
          margin-top: 20px;
          padding: 12px;
          background: #f1f8e9;
          border-radius: 4px;
          color: #2e7d32;
          font-size: 14px;
        }

        .summary {
          margin-top: 20px;
          border-top: 1px dashed #ddd;
          padding-top: 16px;
        }

        .summary-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 8px;
          font-size: 15px;
        }

        .summary-row.total {
          font-weight: bold;
          font-size: 18px;
        }

        .place-order {
          width: 100%;
          margin-top: 20px;
          padding: 14px;
          background: #fb641b;
          color: #fff;
          border: none;
          border-radius: 4px;
          font-size: 16px;
          font-weight: bold;
          cursor: pointer;
        }

        .place-order:hover {
          background: #e55b17;
        }
      `}</style>

      <div className="payment-wrapper">
        <div className="payment-card">
          <h2>Payment Options</h2>

          <div
            className={`payment-option ${method === "cod" ? "active" : ""}`}
            onClick={() => setMethod("cod")}
          >
            <input type="radio" checked={method === "cod"} readOnly />
            Cash on Delivery
          </div>

          <div
            className={`payment-option ${method === "upi" ? "active" : ""}`}
            onClick={() => setMethod("upi")}
          >
            <input type="radio" checked={method === "upi"} readOnly />
            UPI / Card / Net Banking
          </div>

          <div className="offers">
            🎉 10% instant discount applied on this order
          </div>

          <div className="summary">
            <div className="summary-row">
              <span>Total Price</span>
              <span>₹{total}</span>
            </div>

            <div className="summary-row">
              <span>Discount</span>
              <span style={{ color: "green" }}>− ₹{discount}</span>
            </div>

            <div className="summary-row total">
              <span>Total Amount</span>
              <span>₹{final}</span>
            </div>
          </div>

          <button
            className="place-order"
            onClick={() => alert("Order Placed Successfully")}
          >
            PLACE ORDER
          </button>
        </div>
      </div>
    </>
  );
}
