import React, { useState } from "react";
import axios from "axios";

export default function ChangePassword() {
  const [form, setForm] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (form.newPassword !== form.confirmPassword) {
      setError("New password and confirm password do not match");
      return;
    }

    try {
      const res = await axios.put("http://localhost:2026/changepassword", {
        phone: localStorage.getItem("phone"),
        oldPassword: form.oldPassword,
        newPassword: form.newPassword
      });

      setMessage(res.data.message);
      setForm({
        oldPassword: "",
        newPassword: "",
        confirmPassword: ""
      });
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <>
      <style>{`
        .change-password-container {
          max-width: 400px;
          margin: 40px auto;
          padding: 25px;
          border-radius: 10px;
          background: #fff;
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
          font-family: Segoe UI, sans-serif;
        }
        .change-password-container h2 {
          text-align: center;
          margin-bottom: 20px;
        }
        .change-password-container input {
          width: 100%;
          padding: 12px;
          margin-bottom: 15px;
          border-radius: 6px;
          border: 1px solid #ccc;
        }
        .change-password-container button {
          width: 100%;
          padding: 12px;
          background: #000;
          color: #fff;
          border: none;
          border-radius: 6px;
          cursor: pointer;
        }
        .error { color: red; text-align: center; }
        .success { color: green; text-align: center; }
      `}</style>

      <div className="change-password-container">
        <h2>Change Password</h2>

        {error && <p className="error">{error}</p>}
        {message && <p className="success">{message}</p>}

        <form onSubmit={handleSubmit}>
          <input
            type="password"
            name="oldPassword"
            placeholder="Old Password"
            value={form.oldPassword}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="newPassword"
            placeholder="New Password"
            value={form.newPassword}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm New Password"
            value={form.confirmPassword}
            onChange={handleChange}
            required
          />

          <button type="submit">Update Password</button>
        </form>
      </div>
    </>
  );
}
