import React, { useEffect, useState } from "react";

export default function Account() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState("");
  const [activeTab, setActiveTab] = useState("profile");

  const [passwordForm, setPasswordForm] = useState({
  oldPassword: "",
  newPassword: "",
  confirmPassword: "",
});
const [passwordMsg, setPasswordMsg] = useState("");
const [passwordErr, setPasswordErr] = useState("");

const [orders, setOrders] = useState([]);

const [settings, setSettings] = useState({
  emailNotifications: true,
  smsNotifications: false,
  publicProfile: true
});


  useEffect(() => {
    const loggedInPhone = localStorage.getItem("user3d");

    if (!loggedInPhone) {
      setError("User not logged in");
      return;
    }

    fetch("http://localhost:2026/getusers")
      .then((res) => res.json())
      .then((data) => {
        if (!data.users) {
          setError("No users found");
          return;
        }

        const matchedUser = data.users.find((u) => u.phone === loggedInPhone);

        if (!matchedUser) {
          setError("User not found");
        } else {
          setUser(matchedUser);
          setNewName(matchedUser.name);
        }
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to fetch user data");
      });
        fetch(`http://localhost:2026/orders/${loggedInPhone}`)
    .then((res) => res.json())
    .then((data) => {
      if (data.orders) {
        setOrders(data.orders);
      }
    })
    .catch((err) => console.error("Failed to fetch orders", err));

  }, []);

  const handleEditClick = () => setIsEditing(true);

  const handleSaveClick = () => {
    const phone = localStorage.getItem("user3d");

    fetch(`http://localhost:2026/accountpage/${phone}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newName }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.message === "Name updated successfully") {
          setUser({ ...user, name: newName });
          setIsEditing(false);
          alert("Name updated successfully!");
        } else {
          alert(data.message || "Failed to update name");
        }
      })
      .catch((err) => {
        console.error(err);
        alert("Error updating name");
      });
  };

  const handlePasswordChange = async (e) => {
  e.preventDefault();
  setPasswordErr("");
  setPasswordMsg("");

  if (passwordForm.newPassword !== passwordForm.confirmPassword) {
    setPasswordErr("New password and confirm password do not match");
    return;
  }

  try {
    const res = await fetch("http://localhost:2026/changepassword", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        phone: localStorage.getItem("user3d"),
        oldPassword: passwordForm.oldPassword,
        newPassword: passwordForm.newPassword,
      }),
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.message);

    setPasswordMsg(data.message);
    setPasswordForm({
      oldPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  } catch (err) {
    setPasswordErr(err.message || "Password update failed");
  }
};

const toggleSetting = (key) => {
  setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
};


  if (error) return <div style={{ padding: "40px", color: "red" }}>{error}</div>;
  if (!user) return <div style={{ padding: "40px" }}>Loading...</div>;

  return (
    <div
      style={{
        display: "flex",
        fontFamily: "'Segoe UI', sans-serif",
        padding: "40px",
        gap: "25px",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #e0eafc, #cfdef3)",
      }}
    >
      {/* Sidebar */}
      <div
        style={{
          minWidth: "220px",
          background: "#fff",
          borderRadius: "16px",
          padding: "25px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
          transition: "all 0.3s",
        }}
      >
        <h3 style={{ marginBottom: "25px", color: "#001F5B", fontSize: "22px" }}>
          Account Menu
        </h3>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {[
            { key: "profile", label: "Profile" },
            { key: "password", label: "Change Password" },
            { key: "orders", label: "My Orders" },
            { key: "settings", label: "Settings" },
          ].map((tab) => (
            <li
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              style={{
                padding: "12px 15px",
                cursor: "pointer",
                borderRadius: "10px",
                marginBottom: "12px",
                fontWeight: activeTab === tab.key ? "600" : "500",
                background: activeTab === tab.key ? "#001F5B" : "#f3f4f6",
                color: activeTab === tab.key ? "#fff" : "#4b5563",
                transition: "all 0.3s",
                boxShadow: activeTab === tab.key
                  ? "0 4px 12px rgba(79,70,229,0.4)"
                  : "none",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background =
                  activeTab === tab.key ? "#001F5B" : "#e5e7eb")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background =
                  activeTab === tab.key ? "#001F5B" : "#f3f4f6")
              }
            >
              {tab.label}
            </li>
          ))}
        </ul>
      </div>

      {/* Main Content */}
      <div
        style={{
          flex: 1,
          background: "#fff",
          borderRadius: "16px",
          padding: "35px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
        }}
      >
        {activeTab === "profile" && (
          <div>
            <h2 style={{ marginBottom: "25px", color: "#001F5B", fontSize: "28px" }}>
              My Profile
            </h2>

            <div style={{ marginBottom: "15px" }}>
              <strong>Name:</strong>{" "}
              {isEditing ? (
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  style={{
                    padding: "10px",
                    borderRadius: "8px",
                    border: "1px solid #cbd5e1",
                    width: "60%",
                    fontSize: "16px",
                  }}
                />
              ) : (
                user.name
              )}
            </div>

            <div style={{ marginBottom: "15px" }}>
              <strong>Phone:</strong> {user.phone}
            </div>
            <div style={{ marginBottom: "15px" }}>
              <strong>Email:</strong> {user.email || "N/A"}
            </div>
            <div style={{ marginBottom: "25px" }}>
              <strong>Joined On:</strong>{" "}
              {new Date(user.createdAt).toLocaleDateString()}
            </div>

            {isEditing ? (
              <button
                onClick={handleSaveClick}
                style={{
                  padding: "12px 25px",
                  borderRadius: "10px",
                  border: "none",
                  background: "#001F5B",
                  color: "#fff",
                  cursor: "pointer",
                  fontWeight: "600",
                  boxShadow: "0 5px 15px rgba(79,70,229,0.3)",
                  transition: "all 0.3s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#001F5B")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "#001F5B")}
              >
                Save
              </button>
            ) : (
              <button
                onClick={handleEditClick}
                style={{
                  padding: "12px 25px",
                  borderRadius: "10px",
                  border: "none",
                  background: "#001F5B",
                  color: "#fff",
                  cursor: "pointer",
                  fontWeight: "600",
                  boxShadow: "0 5px 15px rgba(79,70,229,0.3)",
                  transition: "all 0.3s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#001F5B")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "#001F5B")}
              >
                Edit Name
              </button>
            )}
          </div>
        )}

       {activeTab === "password" && (
  <form onSubmit={handlePasswordChange}>
    <h2 style={{ marginBottom: "25px", color: "#001F5B", fontSize: "28px" }}>
      Change Password
    </h2>

    <input
      type="password"
      placeholder="Old Password"
      value={passwordForm.oldPassword}
      onChange={(e) =>
        setPasswordForm({ ...passwordForm, oldPassword: e.target.value })
      }
      style={{ width: "60%", padding: "12px", marginBottom: "15px" }}
    />

    <input
      type="password"
      placeholder="New Password"
      value={passwordForm.newPassword}
      onChange={(e) =>
        setPasswordForm({ ...passwordForm, newPassword: e.target.value })
      }
      style={{ width: "60%", padding: "12px", marginBottom: "15px" }}
    />

    <input
      type="password"
      placeholder="Confirm Password"
      value={passwordForm.confirmPassword}
      onChange={(e) =>
        setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })
      }
      style={{ width: "60%", padding: "12px", marginBottom: "20px" }}
    />

    {passwordErr && <p style={{ color: "red" }}>{passwordErr}</p>}
    {passwordMsg && <p style={{ color: "green" }}>{passwordMsg}</p>}

    <button
      type="submit"
      style={{
        padding: "12px 25px",
        borderRadius: "10px",
        border: "none",
        background: "#001F5B",
        color: "#fff",
        cursor: "pointer",
        fontWeight: "600",
        marginLeft: "15px",
      }}
    >
      Update Password
    </button>
  </form>
)}

{activeTab === "orders" && (
  <div>
    <h2 style={{ marginBottom: "25px", color: "#001F5B", fontSize: "28px" }}>
      My Orders
    </h2>

    {orders.length === 0 ? (
      <p style={{ fontSize: "16px", color: "#6b7280" }}>
        No orders found.
      </p>
    ) : (
      orders.map((order) => (
        <div
          key={order._id}
          style={{
            padding: "18px",
            borderRadius: "12px",
            marginBottom: "15px",
            background: "#f9fafb",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
          }}
        >
          <p><strong>Order ID:</strong> {order._id}</p>
          <p><strong>Product:</strong> {order.productName}</p>
          <p><strong>Amount:</strong> ₹{order.amount}</p>
          <p>
            <strong>Status:</strong>{" "}
            <span
              style={{
                color:
                  order.status === "Delivered"
                    ? "green"
                    : order.status === "Pending"
                    ? "orange"
                    : "red",
                fontWeight: "600"
              }}
            >
              {order.status}
            </span>
          </p>
        </div>
      ))
    )}
  </div>
)}


{activeTab === "settings" && (
  <div>
    <h2 style={{ marginBottom: "25px", color: "#001F5B", fontSize: "28px" }}>
      Settings
    </h2>

    <div style={{ marginBottom: "15px" }}>
      <label>
        <input
          type="checkbox"
          checked={settings.emailNotifications}
          onChange={() => toggleSetting("emailNotifications")}
        />{" "}
        Email Notifications
      </label>
    </div>

    <div style={{ marginBottom: "15px" }}>
      <label>
        <input
          type="checkbox"
          checked={settings.smsNotifications}
          onChange={() => toggleSetting("smsNotifications")}
        />{" "}
        SMS Notifications
      </label>
    </div>

    <div style={{ marginBottom: "15px" }}>
      <label>
        <input
          type="checkbox"
          checked={settings.publicProfile}
          onChange={() => toggleSetting("publicProfile")}
        />{" "}
        Public Profile
      </label>
    </div>
  </div>
)}


      </div>
    </div>
  );
}
