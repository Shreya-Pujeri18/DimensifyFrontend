import React from "react";
import {
  Instagram,
  Youtube,
  Facebook,
  MessageCircle,
  Linkedin,
  Twitter
} from "lucide-react";
import { Link } from "react-router-dom";


export default function UserFooters() {
  return (
    <>
      <footer className="footer">
        <div className="footer-container">

          {/* Brand Section */}
          <div className="footer-col brand">
            <h2 className="brand-name">Dimensify3D</h2>
            <p className="tagline">Transforming Ideas into Reality</p>

       <div className="contacts">
  {/* Email */}
  <p>
    ✉️{" "}
    <a
      href="mailto:dimensify3d@gmail.com"
      target="_blank"
      rel="noopener noreferrer"
    >
      dimensify3d@gmail.com
    </a>
  </p>

  {/* Phone */}
  <p>
    📞{" "}
    <a href="tel:+911234567890">
      +91 1234567890
    </a>
  </p>

  {/* Location */}
  <p>
    📍{" "}
    <a
      href="https://www.google.com/maps/search/?api=1&query=India"
      target="_blank"
      rel="noopener noreferrer"
    >
      India
    </a>
  </p>
</div>

          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h3>Quick Links</h3>
            <ul>
              <li>
                <Link to="/aboutus" style={{ color: "inherit", textDecoration: "none" }}>
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/shippingpolicy" style={{ color: "inherit", textDecoration: "none" }}>
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link to="/termsconditions" style={{ color: "inherit", textDecoration: "none" }}>
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/privacypolicy" style={{ color: "inherit", textDecoration: "none" }}>
                 Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/cancelpolicy" style={{ color: "inherit", textDecoration: "none" }}>
                 Cancellation Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="footer-col">
            <h3>Connect With Us</h3>
            <p className="social-text">
              Follow us on social media for updates and inspiration
            </p>

            <div className="social-icons">
              <span><Instagram size={20} /></span>
              <span><Youtube size={20} /></span>
              <span><Facebook size={20} /></span>
              <span><MessageCircle size={20} /></span>
              <span><Linkedin size={20} /></span>
              <span><Twitter size={20} /></span>
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} Dimensify3D. All rights reserved.
        </div>
      </footer>

      <style>{`
        .footer {
  background: linear-gradient(135deg, #001F5B);
  color: #FFFFFF;
  padding: 70px 20px 25px;
}

.footer-container {
  max-width: 1200px;
  margin: auto;
  display: grid;
  grid-template-columns: 2fr 1fr 1.2fr;
  gap: 50px;
}

/* Headings */
.footer-col h3 {
  color: #FFFFFF;
  margin-bottom: 18px;
  font-size: 18px;
}

/* Brand */
.brand-name {
  font-size: 28px;
  font-weight: 700;
  color: #ACC8E5;
  margin-bottom: 6px;
  text-align:left;
}

.footer-col h3{
font-size: 20px;
  font-weight: 700;
  color: #ACC8E5;
  margin-bottom: 6px;
  text-align:left;
}
.tagline {
  font-style: italic;
  color: #FFFFFF;
  margin-bottom: 18px;
}

.desc {
  line-height: 1.7;
  margin-bottom: 20px;
  max-width: 360px;
  color: #FFFFFF;
}

.contact p {
  margin: 6px 0;
  font-size: 14px;
  color: #FFFFFF;
}

.contacts {
text-align:left;
  color: #ffffff;
}

.contacts a {

  color: #ffffff;
  text-decoration: none;
}

.contacts a:hover {
  text-decoration: underline;
}

/* Links */
.footer-col ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-col ul li {
  margin-bottom: 12px;
  cursor: pointer;
  color: #FFFFFF;
  font-size: 15px;
  transition: color 0.2s ease;
}

.footer-col ul li:hover {
  color: #ACC8E5;
}

/* Social */
.social-text {
  margin-bottom: 18px;
  color: #FFFFFF;
  font-size: 14px;
  max-width: 260px;
}

.social-icons {
  display: grid;
  grid-template-columns: repeat(3, 48px);
  gap: 14px;
}

.social-icons span {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255,255,255,0.15);
  border-radius: 14px;
  cursor: pointer;
  font-size: 20px;
  transition: all 0.3s ease;
  color: #FFFFFF;
}

.social-icons span:hover {
  background: #ACC8E5;
  transform: translateY(-3px);
  color: #001F5B;
}

/* Bottom */
.footer-bottom {
  text-align: center;
  margin-top: 50px;
  padding-top: 18px;
  border-top: 1px solid rgba(255,255,255,0.25);
  font-size: 14px;
  color: #A9A9A9;
}

/* Responsive */
@media (max-width: 900px) {
  .footer-container {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 600px) {
  .footer-container {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .desc,
  .social-text {
    margin: auto;
  }

  .social-icons {
    justify-content: center;
  }
}

      `}</style>
    </>
  );
}