import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function CheckOut() {
  const navigate = useNavigate();
  const location = useLocation();
  const { product } = location.state || {};
  const phone = localStorage.getItem("user3d");

  const [address, setAddress] = useState(null);
  const [animateImg, setAnimateImg] = useState(false);

  // Load default address
  useEffect(() => {
    if (!phone) return;
    fetch(`http://localhost:2026/user/addresses/${phone}`)
      .then(res => res.json())
      .then(data => {
        const firstAddress = Object.values(data || {})[0];
        setAddress(firstAddress || null);
      });
  }, [phone]);

  // Trigger image animation
  useEffect(() => {
    setAnimateImg(true);
  }, []);

  const handleContinue = () => {
    if (!address) {
      alert("No delivery address found!");
      return;
    }
    navigate("/userpayment", { state: { product, address } });
  };

  const handleChangeAddress = () => {
    navigate("/address");
  };

  if (!product) {
    return <p style={{ textAlign: "center", marginTop: "50px" }}>No product selected.</p>;
  }

  return (
    <div style={{ maxWidth: "900px", margin: "20px auto", fontFamily: "Arial" }}>
      <h2 style={{ color: "#001F5B", marginBottom: "20px" }}>Checkout</h2>

      {/* Address Bar */}
      {address && (
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            border: "1px solid #A9A9A9",
            borderRadius: "6px",
            padding: "12px 16px",
            marginBottom: "20px",
            background: "#FFFFFF"
          }}
        >
          <div>
            <strong>{address.name}</strong>
            <p style={{ fontSize: "14px", margin: "4px 0" }}>
              {address.addressLine}, {address.city} - {address.pincode}
            </p>
          </div>
          <button
            onClick={handleChangeAddress}
            style={{
              background: "#001F5B",
              color: "#FFFFFF",
              border: "none",
              padding: "6px 12px",
              borderRadius: "4px",
              cursor: "pointer"
            }}
          >
            Change
          </button>
        </div>
      )}

      {/* Product Summary */}
      <div
        style={{
          display: "flex",
          border: "1px solid #A9A9A9",
          borderRadius: "6px",
          padding: "12px",
          background: "#FFFFFF",
          marginBottom: "20px",
          alignItems: "center"
        }}
      >
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: "120px",
            height: "120px",
            objectFit: "cover",
            borderRadius: "6px",
            transform: animateImg ? "scale(1)" : "scale(0.8)",
            transition: "transform 0.5s ease"
          }}
        />
        <div style={{ paddingLeft: "16px", flex: 1 }}>
          <h4>{product.name}</h4>
          <p>Qty: {product.qty}</p>
          <p>Price: ₹{product.price}</p>
          <p>Total: ₹{product.price * product.qty}</p>
        </div>
      </div>

      {/* Continue Button */}
      <button
        onClick={handleContinue}
        style={{
          width: "100%",
          padding: "14px",
          background: "#001F5B",
          color: "#FFFFFF",
          border: "none",
          fontWeight: "bold",
          fontSize: "16px",
          borderRadius: "6px",
          cursor: "pointer"
        }}
      >
        Continue
      </button>
    </div>
  );
}
