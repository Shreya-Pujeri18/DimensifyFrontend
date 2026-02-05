import React from "react";
import { useNavigate } from "react-router-dom";
import { LogIn } from "lucide-react";

export default function AccountAccess() {
  const navigate = useNavigate();

  return (
    <div className="account-access-page">
      <style>{`
        .account-access-page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg,  #FFFFFF); /* light blue to white */
}

.account-card {
  background: #FFFFFF; /* white card */
  width: 360px;
  padding: 30px;
  border-radius: 18px;
  text-align: center;
  box-shadow: 0 18px 35px rgba(0, 31, 91, 0.25); /* dark blue shadow with opacity */
}

.account-card h3 {
  color: #001F5B; /* dark blue heading */
  margin-bottom: 12px;
}

.account-card p {
  font-size: 14px;
  color: #A9A9A9; /* gray text */
  margin-bottom: 22px;
}

.login-redirect-btn {
  width: 100%;
  background: linear-gradient(135deg, #001F5B); /* dark blue to light blue */
  color: #FFFFFF; /* white text */
  border: none;
  padding: 13px;
  border-radius: 12px;
  font-size: 15px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.login-redirect-btn:hover {
  opacity: 0.95;
}

      `}</style>

      <div className="account-card">
        <h3>Account Access</h3>
        <p>Please login to access your account</p>

        <button
          className="login-redirect-btn"
          onClick={() => navigate("/userlogin")}
        >
          <LogIn size={18} /> Go to Login
        </button>
      </div>
    </div>
  );
}
