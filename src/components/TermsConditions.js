import React from "react";

import Footers from "./Footers";

export default function TermsConditions() {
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

        .terms-box {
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

        .note {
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
        <h1>Terms & Conditions</h1>

        <div className="terms-box">
          <div className="section">
            <h2>Introduction</h2>
            <p>
              Welcome to Dimensify3D. By accessing or using our website and
              services, you agree to comply with and be bound by these Terms and
              Conditions. Please read them carefully before placing an order.
            </p>
          </div>

          <div className="section">
            <h2>Services</h2>
            <p>
              Dimensify3D provides custom 3D printing and manufacturing services
              based on user-uploaded designs and selected configurations. All
              products are manufactured on-demand.
            </p>
          </div>

          <div className="section">
            <h2>User Responsibilities</h2>
            <p>
              You are responsible for ensuring that uploaded designs do not
              violate any intellectual property rights or applicable laws.
              Dimensify3D is not liable for content submitted by users.
            </p>
          </div>

          <div className="section">
            <h2>Pricing & Payments</h2>
            <p>
              All prices are displayed in INR and are subject to change without
              prior notice. Orders are processed only after successful payment
              confirmation.
            </p>
          </div>

          <div className="section">
            <h2>Order Cancellation</h2>
            <p>
              Orders cannot be canceled once production has started, as all
              items are custom manufactured according to customer specifications.
            </p>
          </div>

          <div className="section">
            <h2>Limitation of Liability</h2>
            <p>
              Dimensify3D shall not be liable for any indirect, incidental, or
              consequential damages arising from the use of our services or
              products.
            </p>
          </div>

          <div className="section">
            <h2>Changes to Terms</h2>
            <p>
              We reserve the right to update or modify these Terms and
              Conditions at any time. Continued use of our services constitutes
              acceptance of the updated terms.
            </p>
          </div>

          <div className="note">
            By using Dimensify3D, you acknowledge that you have read, understood,
            and agreed to these Terms and Conditions.
          </div>
        </div>

        <div className="contact">
          <p>
            For questions regarding these terms, contact us at{" "}
            <span>support@dimensify3d.com</span>
          </p>
        </div>
      </main>

      <Footers />
    </div>
  );
}
