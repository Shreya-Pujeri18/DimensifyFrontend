import React from "react";

import Footers from "./Footers";

export default function PrivacyPolicy() {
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
        <h1>Privacy Policy</h1>

        <div className="policy-box">
          <div className="section">
            <h2>Introduction</h2>
            <p>
              Dimensify3D values your privacy and is committed to protecting
              your personal information. This Privacy Policy explains how we
              collect, use, and safeguard your data when you use our website
              and services.
            </p>
          </div>

          <div className="section">
            <h2>Information We Collect</h2>
            <p>
              We may collect personal information including your name, email
              address, phone number, shipping address, payment details, and
              order history. We also collect non-personal data such as
              browsing behavior, device information, and cookies for analytics.
            </p>
          </div>

          <div className="section">
            <h2>How We Use Your Information</h2>
            <p>
              The information you provide is used to process orders, improve
              our services, communicate with you regarding your orders, and
              enhance your user experience.
            </p>
          </div>

          <div className="section">
            <h2>Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures
              to safeguard your personal data against unauthorized access,
              alteration, disclosure, or destruction.
            </p>
          </div>

          <div className="section">
            <h2>Sharing Information</h2>
            <p>
              We do not sell or share your personal information with third
              parties except to trusted service providers for order
              fulfillment, payment processing, or as required by law.
            </p>
          </div>

          <div className="section">
            <h2>Cookies</h2>
            <p>
              Our website uses cookies to improve functionality, track usage,
              and enhance your browsing experience. You can manage cookie
              preferences in your browser settings.
            </p>
          </div>

          <div className="highlight">
            By using Dimensify3D, you agree to the practices outlined in this
            Privacy Policy.
          </div>
        </div>

        <div className="contact">
          <p>
            For privacy-related questions, contact us at{" "}
            <span>support@dimensify3d.com</span>
          </p>
        </div>
      </main>

      <Footers />
    </div>
  );
}
