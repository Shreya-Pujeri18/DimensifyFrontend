import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const [userid, setUserid] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [locked, setLocked] = useState(false);

  // ✅ ADDED STATES (logic only)
  const [attempts, setAttempts] = useState(0);
  const [timer, setTimer] = useState(0);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (locked) return;

    try {
      const response = await fetch("http://localhost:2026/adminlogin");
      const result = await response.json();

      if (result.success) {
        const admin = result.data;

        if (
          admin.userid === userid &&
          admin.password === Number(password)
        ) {
          setMessage("✅ Login Successful");
          setAttempts(0);

          setTimeout(() => {
            navigate("/admindashboard");
          }, 800);
        } else {
          const newAttempts = attempts + 1;
          setAttempts(newAttempts);
          setMessage("❌ Invalid username or password");

          if (newAttempts >= 5) {
            setLocked(true);
            setTimer(15);
            setMessage("⏳ Too many attempts. Try again in 15 seconds");

            const interval = setInterval(() => {
              setTimer((prev) => {
                if (prev === 1) {
                  clearInterval(interval);
                  setLocked(false);
                  setAttempts(0);
                  setMessage("");
                  return 0;
                }
                return prev - 1;
              });
            }, 1000);
          }
        }
      } else {
        alert("❌ Admin data not found");
      }
    } catch (error) {
      alert("⚠️ Server Error");
      console.error(error);
    }
  };

  return (
    <>
      {/* INTERNAL CSS */}
      <style>
        {`
       * {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', sans-serif;
  background: #dbe0e4;
}

.login-wrapper {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.login-container {
  width: 420px;
  height:430px;
  background: #FFFFFF;
  border-radius: 20px;
  box-shadow: 0 20px 40px #ACC8E5;
  overflow: hidden;
}

.login-header {
  background: linear-gradient(135deg,  #001F5B);
  padding: 30px;
  color: #FFFFFF;
  text-align: center;
}

.login-header h2 {
  margin-bottom: 5px;
}

.login-form {
  padding: 30px;
}

.input-group {
  margin-bottom: 20px;
}

.input-group label {
  display: block;
  margin-bottom: 6px;
  font-weight: 500;
}

.input-group input {
  width: 100%;
  padding: 12px;
  border-radius: 8px;
  border: 2px solid #001F5B;
  outline: none;
}

.input-group input:focus {
  border-color: #001F5B;
}

.input-group input:disabled {
  background: #A9A9A9;
  cursor: not-allowed;
}

button {
  width: 100%;
  padding: 20px;
  border: none;
  border-radius: 10px;
  background: linear-gradient(135deg,  #001F5B);
  color: #FFFFFF;
  font-size: 18px;
  cursor: pointer;
}

.message {
  margin-top: 15px;
  padding: 10px;
  text-align: center;
  border-radius: 6px;
}

.success {
  background: #ACC8E5;
  color: #001F5B;
}

.error {
  background: #A9A9A9;
  color: #001F5B;
}

        `}
      </style>

      <div className="login-wrapper">
        <div className="login-container">
          <div className="login-header">
            <h2>Admin Login</h2>
            <p>Access Admin Dashboard</p>
          </div>

          <form className="login-form" onSubmit={handleLogin}>
            <div className="input-group">
              <label>User ID</label>
              <input
                type="text"
                value={userid}
                onChange={(e) => setUserid(e.target.value)}
                disabled={locked}
                required
              />
            </div>

            <div className="input-group">
              <label>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={locked}
                required
              />
            </div>

            <button type="submit" disabled={locked}>
              Login
            </button>

            {message && (
              <div className={`message ${message.includes("✅") ? "success" : "error"}`}>
                {message}
                {locked && timer > 0 && <div>🔒 Unlocks in {timer}s</div>}
              </div>
            )}
          </form>
        </div>
      </div>
    </>
  );
}

export default AdminLogin;