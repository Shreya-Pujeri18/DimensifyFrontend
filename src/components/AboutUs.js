import React from "react";

import Footers from "./Footers";

export default function AboutUs() {
  return (
    <div className="about-page">
      

      <section className="about-hero">
        <h1>About Dimensify3D</h1>
        <p>
          Transforming ideas into precision-crafted reality through advanced
          3D printing technology.
        </p>
      </section>

      <section className="about-content">
        <div className="about-card">
          <h2>Who We Are</h2>
          <p>
            Dimensify3D is a modern 3D printing and digital manufacturing
            platform dedicated to turning digital designs into high-quality
            physical products. We support creators, startups, and businesses
            with reliable and accurate printing solutions.
          </p>
        </div>

        <div className="about-card">
          <h2>What We Do</h2>
          <ul>
            <li>High-precision 3D printing services</li>
            <li>Rapid prototyping & iteration</li>
            <li>Custom product manufacturing</li>
            <li>Multiple materials & configurations</li>
            <li>Secure digital order workflow</li>
          </ul>
        </div>

        <div className="about-card">
          <h2>Our Mission</h2>
          <p>
            To make advanced 3D printing accessible, efficient, and dependable
            — helping innovators bridge the gap between imagination and
            production.
          </p>
        </div>

        <div className="about-card highlight">
          <h2>Why Dimensify3D?</h2>
          <p>
            We combine cutting-edge technology, precision engineering, and a
            seamless digital experience to ensure every print meets the
            highest quality standards.
          </p>
        </div>
      </section>

      <Footers />

      {/* ===== CSS ===== */}
      <style>{`
        * {
          box-sizing: border-box;
          font-family: "Segoe UI", sans-serif;
        }

        .about-page {
          background-color: #e2e6ea;
          min-height: 100vh;
        }

        /* HERO */
        .about-hero {
          background: linear-gradient(
            135deg,
            #001F5B
            );
          color: #FFFFFF;
          text-align: center;
          padding: 80px 20px;
        }

        .about-hero h1 {
          font-size: 48px;
          margin-bottom: 15px;
        }

        .about-hero p {
          font-size: 18px;
          max-width: 700px;
          margin: auto;
          color: #FFFFFF;
          opacity: 0.95;
        }

        /* CONTENT */
        .about-content {
          max-width: 1100px;
          margin: 60px auto;
          padding: 0 20px;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 30px;
        }

        .about-card {
          background-color: #FFFFFF;
          border-radius: 14px;
          padding: 30px;
          box-shadow: 0 10px 30px rgba(0, 31, 91, 0.12);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .about-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 15px 40px rgba(0, 31, 91, 0.2);
        }

        .about-card h2 {
          color: #001F5B;
          margin-bottom: 15px;
          font-size: 22px;
        }

        .about-card p {
          color: #001F5B;
          font-size: 15px;
          line-height: 1.7;
        }

        .about-card ul {
          padding-left: 20px;
          margin: 0;
        }

        .about-card ul li {
          color: #001F5B;
          margin-bottom: 10px;
          font-size: 15px;
        }

        /* HIGHLIGHT CARD */
        .about-card.highlight {
          background-color: #ACC8E5;
        }

        .about-card.highlight p {
          color: #001F5B;
          font-weight: 500;
        }

        /* RESPONSIVE */
        @media (max-width: 768px) {
          .about-hero h1 {
            font-size: 36px;
          }
        }
      `}</style>
    </div>
  );
}
