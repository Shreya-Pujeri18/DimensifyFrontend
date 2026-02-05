import React, { useState } from "react";
import { Phone, Lock, LogIn, UserPlus, HelpCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function UserLogin() {
  const navigate = useNavigate();

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  // ✅ ONLY THIS FUNCTION IS UPDATED
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:2026/userlogin", {
        phone,
        password,
      });

      alert("Logged in successfully");

       localStorage.setItem("user3d", phone);

      navigate("/userdashboard");
    } catch (error) {
      alert(
        error.response?.data?.message || "Login failed. Try again."
      );
    }
  };

  return (
    <div className="login-page">
      <style>{`
       * {
  box-sizing: border-box;
  font-family: "Segoe UI", sans-serif;
}

        body {
          margin: 0;
        }

.login-page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #e6e9ec;
}

  /* LEFT SECTION */
        .login-info h1 {
          font-size: 50px;
          color: #001F5B;
          line-height: 1.2;
          margin-bottom: 20px;
        }

        .login-info h1 span {
          color: #001F5B;
        }

        .subtitle {
          font-size: 16px;
          color: #4b5563;
          max-width: 520px;
          margin-bottom: 30px;
        }

        .features {
          list-style: none;
          padding: 0;
          margin-bottom: 30px;
        }

        .features li {
          background: #ffffff;
          padding: 14px 18px;
          border-radius: 14px;
          margin-bottom: 12px;
          font-weight: 600;
          color: #001F5B;
          box-shadow: 0 8px 18px rgba(0,0,0,0.06);
        }

        .quote {
          max-width: 520px;
          padding: 18px;
          border-left: 4px solid #001F5B;
          background: #f8fafc;
          border-radius: 12px;
        }

        .quote p {
          font-style: italic;
          margin: 0;
        }

        .quote span {
          display: block;
          margin-top: 6px;
          font-size: 14px;
          color: #001F5B;
        }


.login-card {
  background: #FFFFFF;
  width: 380px;
  padding: 40px 34px;
  border-radius: 22px;
  box-shadow: 0 25px 60px rgba(0, 31, 91, 0.35);
  margin-left: 300px;
}

.login-card h2 {
  text-align: center;
  color: #001F5B;
  margin-bottom: 30px;
  font-size: 26px;
  font-weight: 700;
}

.input-group {
  display: flex;
  align-items: center;
  gap: 12px;
  border: 1.8px solid #A9A9A9;
  padding: 14px 16px;
  border-radius: 14px;
  margin-bottom: 20px;
  background: #FFFFFF;
}

.input-group input {
  border: none;
  outline: none;
  flex: 1;
  font-size: 15px;
  color: #001F5B;
  background: transparent;
}

.input-group svg {
  color: #001F5B;
}

.link {
  text-align: right;
  font-size: 12px;
  margin-top: -6px;
  margin-bottom: 18px;
}

.link p {
  cursor: pointer;
  color: #001F5B;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.link p:hover {
  text-decoration: underline;
}

.login-btn {
  width: 100%;
  background: #001F5B;
  color: #FFFFFF;
  border: none;
  padding: 15px;
  border-radius: 14px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-top: 10px;
}

.login-btn:hover {
  opacity: 0.95;
}

.links {
  margin-top: 26px;
  text-align: center;
  font-size: 14px;
}

.links p {
  margin: 10px 0;
  cursor: pointer;
  color: #001F5B;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.links p:hover {
  text-decoration: underline;
}

      `}</style>
        {/* LEFT CONTENT */}
      <div className="login-info">
        <h1>
          Welcome Back to Your <br />
          <span>Printing Dashboard</span>
        </h1>

        <p className="subtitle">
          Access your account to manage orders, track shipments, and explore
          our comprehensive printing solutions designed for modern businesses.
        </p>

        <ul className="features">
          <li>✔ Order Management & Tracking</li>
          <li>✔ Premium Quality Printing</li>
          <li>✔ 24/7 Customer Support</li>
          <li>✔ Secure Payment Processing</li>
        </ul>

        <div className="quote">
          <p>“Trusted by growing businesses for their printing needs”</p>
          <span>- Dimensify3D Team</span>
        </div>
      </div>


      <form className="login-card" onSubmit={handleLogin}>
        <h2>Login to Dimensify3D</h2>

        <div className="input-group">
          <Phone size={18} />
          <input
            type="tel"
            placeholder="Phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <Lock size={18} />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <div className="link">
         <p onClick={() => alert("Please contact admin to reset password")}>
            <HelpCircle size={16} /> Forgot password? Contact admin
          </p>
        </div>
        <button className="login-btn" type="submit">
          <LogIn size={18} /> Login
        </button>

        <div className="links">
          <p onClick={() => navigate("/usersignup")}>
            <UserPlus size={16} /> Don’t have an account? Sign up
          </p>

         
        </div>
      </form>
    </div>
  );
}
