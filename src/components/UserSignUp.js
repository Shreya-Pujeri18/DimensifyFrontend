import React, { useState } from "react";
import { User, Phone, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function UserSignUp() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSignup = async () => {
    try {
      await axios.post("http://localhost:2026/accountpage", {
        name,
        phone,
        email,
        password,
        confirmPassword,
      });

      alert("Account created successfully");
      navigate("/userlogin");
    } catch (error) {
      alert(error.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="signup-page">
      <style>{`
        * {
          box-sizing: border-box;
          font-family: "Segoe UI", sans-serif;
        }

        .signup-page {
          margin: 50px;
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #FFFFFF;
        }

        .signup-card {
          background: #FFFFFF;
          width: 450px;
          padding: 30px 26px;
          border-radius: 22px;
          box-shadow: 0 20px 40px #A9A9A9;
        }

        .signup-header {
          text-align: center;
          margin-bottom: 25px;
        }

        .signup-icon {
          width: 54px;
          height: 54px;
          background: #001F5B;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 12px;
          color: #FFFFFF;
        }

        .signup-header h2 {
          margin: 0;
          font-size: 22px;
          color: #001F5B;
        }

        .signup-header p {
          font-size: 14px;
          color: #A9A9A9;
          margin-top: 4px;
        }

        .field {
          margin-bottom: 16px;
        }

        .field label {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          color: #001F5B;
          margin-bottom: 6px;
        }

        .field input {
          width: 100%;
          padding: 12px 14px;
          border-radius: 12px;
          border: 1.5px solid #A9A9A9;
          outline: none;
          font-size: 14px;
        }

        .field input:focus {
          border-color: #001F5B;
        }

        .password-field {
          position: relative;
        }

        .password-field svg {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          cursor: pointer;
          color: #A9A9A9;
        }

        .terms {
          font-size: 12px;
          color: #A9A9A9;
          text-align: center;
          margin: 18px 0;
        }

        .terms span {
          color: #001F5B;
          cursor: pointer;
        }

        .signup-btn {
          width: 100%;
          background: #001F5B;
          color: #FFFFFF;
          border: none;
          padding: 14px;
          border-radius: 14px;
          font-size: 16px;
          cursor: pointer;
          margin-bottom: 16px;
        }

        .login-link {
          text-align: center;
          font-size: 14px;
          color: #001F5B;
        }

        .login-link span {
          cursor: pointer;
          font-weight: 500;
        }

        .footer-text {
          text-align: center;
          font-size: 11px;
          color: #A9A9A9;
          margin-top: 18px;
        }
      `}</style>

      <div className="signup-card">
        <div className="signup-header">
          <div className="signup-icon">
            <User />
          </div>
          <h2>Create Account</h2>
          <p>Join Dimensify3D today</p>
        </div>

        <div className="field">
          <label><User size={16} /> Full Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your full name"
          />
        </div>

        <div className="field">
          <label><Phone size={16} /> Phone Number</label>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter 10-digit phone number"
          />
        </div>

        <div className="field">
          <label><Mail size={16} /> Email Address</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
          />
        </div>

        <div className="field password-field">
          <label><Lock size={16} /> Password</label>
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Create a password"
          />
          {showPassword ? (
            <EyeOff onClick={() => setShowPassword(false)} />
          ) : (
            <Eye onClick={() => setShowPassword(true)} />
          )}
        </div>

        <div className="field password-field">
          <label><Lock size={16} /> Confirm Password</label>
          <input
            type={showConfirmPassword ? "text" : "password"}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm your password"
          />
          {showConfirmPassword ? (
            <EyeOff onClick={() => setShowConfirmPassword(false)} />
          ) : (
            <Eye onClick={() => setShowConfirmPassword(true)} />
          )}
        </div>

        <button className="signup-btn" onClick={handleSignup}>
          Create My Account
        </button>

        <div className="login-link">
          Already have an account?{" "}
          <span onClick={() => navigate("/userlogin")}>Login here</span>
        </div>

        <div className="footer-text">
          © 2025 Dimensify3D Solutions • Professional Printing Services
        </div>
      </div>
    </div>
  );
}
