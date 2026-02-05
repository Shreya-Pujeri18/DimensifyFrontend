import React from "react";

import Footers from "./Footers";

export default function CancelPolicy() {
  return (
    <div className="page">
 
      <style>{`
        * {
          box-sizing: border-box;
          font-family: "Segoe UI", sans-serif;
        }

        body {
          margin: 0;
        }

        .page {
          min-height: 100vh;
          background: #e2e6ea;
        }

        .container {
          max-width: 1100px;
          margin: auto;
          padding: 60px 20px;
        }

        h1 {
          text-align: center;
          font-size: 40px;
          color: #001F5B;
          margin-bottom: 35px;
        }

        .policy-box {
          background: #FFFFFF;
          border-radius: 22px;
          padding: 45px;
          box-shadow: 0 15px 35px rgba(0, 31, 91, 0.22);
        }

        .section {
          margin-bottom: 32px;
        }

        .section h2 {
          font-size: 22px;
          color: #001F5B;
          margin-bottom: 10px;
          padding-left: 14px;
          border-left: 6px solid #ACC8E5;
        }

        .section p {
          font-size: 16px;
          color: #001F5B;
          line-height: 1.8;
        }

        .highlight {
          background: #ACC8E5;
          padding: 22px;
          border-radius: 14px;
          color: #001F5B;
          font-weight: 600;
          margin-top: 30px;
        }

        .contact {
          margin-top: 40px;
          background: #001F5B;
          color: #FFFFFF;
          text-align: center;
          padding: 28px;
          border-radius: 18px;
        }

        .contact span {
          font-weight: bold;
        }
      `}</style>

      <main className="container">
        <h1>Cancellation Policy</h1>

        <div className="policy-box">
          <div className="section">
            <h2>Order Cancellation</h2>
            <p>
              At Dimensify3D, you may request cancellation of your order before
              production begins. Once production has started, the order cannot
              be canceled, as all items are custom 3D printed to your
              specifications.
            </p>
          </div>

          <div className="section">
            <h2>How to Cancel</h2>
            <p>
              To cancel an order, please contact our support team immediately
              at <span>support@dimensify3d.com</span> with your order number
              and cancellation request.
            </p>
          </div>

          <div className="section">
            <h2>Refunds</h2>
            <p>
              If the order is successfully canceled before production, a full
              refund will be processed within 5–7 business days. Refunds will
              be credited back to the original payment method.
            </p>
          </div>

          <div className="section">
            <h2>Non-Cancellable Orders</h2>
            <p>
              Orders that have entered the production stage or have already been
              shipped cannot be canceled. In such cases, please refer to our
              Return & Refund Policy for guidance.
            </p>
          </div>

          <div className="section">
            <h2>Changes to Orders</h2>
            <p>
              Changes to order specifications (material, color, quantity) can
              only be accommodated before production starts. Contact our support
              team immediately if you need modifications.
            </p>
          </div>

          <div className="highlight">
            Always double-check your order details before confirming your purchase. Dimensify3D is not responsible for incorrect order submissions after production begins.
          </div>
        </div>

        <div className="contact">
          <p>
            For cancellation requests or questions, contact us at{" "}
            <span>support@dimensify3d.com</span>
          </p>
        </div>
      </main>

      <Footers />
    </div>
  );
}
