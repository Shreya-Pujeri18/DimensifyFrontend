import React from "react";

import Footers from "./Footers";

export default function ShippingPolicy() {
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
          margin-bottom: 30px;
        }

        .policy-box {
          background: #FFFFFF;
          border-radius: 20px;
          padding: 40px;
          box-shadow: 0 15px 35px rgba(0, 31, 91, 0.2);
        }

        .section {
          margin-bottom: 30px;
        }

        .section h2 {
          font-size: 22px;
          color: #001F5B;
          margin-bottom: 12px;
          border-left: 6px solid #ACC8E5;
          padding-left: 12px;
        }

        .section p {
          font-size: 16px;
          color: #001F5B;
          line-height: 1.8;
        }

        .highlight {
          background: #ACC8E5;
          padding: 20px;
          border-radius: 14px;
          margin-top: 20px;
          color: #001F5B;
          font-weight: 600;
        }

        .contact {
          margin-top: 40px;
          text-align: center;
          background: #001F5B;
          color: #FFFFFF;
          padding: 25px;
          border-radius: 18px;
        }

        .contact p {
          margin: 8px 0;
          font-size: 16px;
        }

        .contact span {
          font-weight: bold;
        }
      `}</style>

      <main className="container">
        <h1>Shipping Policy</h1>

        <div className="policy-box">
          <div className="section">
            <h2>Order Processing</h2>
            <p>
              All orders at Dimensify3D are processed after successful payment
              confirmation. Since our products are custom 3D printed, production
              begins only after the order is placed.
            </p>
          </div>

          <div className="section">
            <h2>Production & Dispatch Time</h2>
            <p>
              Production time depends on model complexity, selected material,
              print configuration, and quantity ordered. Typical production time
              ranges between 2–7 business days.
            </p>
          </div>

          <div className="section">
            <h2>Shipping & Delivery</h2>
            <p>
              We ship orders across India using trusted courier partners. Once
              dispatched, delivery usually takes 3–7 business days depending on
              the destination.
            </p>
          </div>

          <div className="section">
            <h2>Shipping Charges</h2>
            <p>
              Shipping charges are calculated during checkout based on package
              size, weight, and delivery location. All charges are shown before
              order confirmation.
            </p>
          </div>

          <div className="section">
            <h2>Order Tracking</h2>
            <p>
              Tracking details will be shared via email or through your
              Dimensify3D account dashboard once the order is shipped.
            </p>
          </div>

          <div className="section">
            <h2>Damaged or Missing Items</h2>
            <p>
              If your order arrives damaged or incomplete, please contact us
              within 48 hours of delivery along with clear images of the issue.
            </p>
          </div>

          <div className="highlight">
            Please ensure your shipping address is accurate. Dimensify3D is not
            responsible for delivery delays caused by incorrect address details.
          </div>
        </div>

        <div className="contact">
          <p>Need help with shipping?</p>
          <p>
            Contact us at <span>support@dimensify3d.com</span>
          </p>
        </div>
      </main>

      <Footers />
    </div>
  );
}
