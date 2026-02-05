import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CartPage() {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [address, setAddress] = useState(null);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];

    const fixedCart = storedCart.map(item => ({
      ...item,
      price: Number(item.price) || 0,
      qty: Number(item.qty) || 1
    }));

    setCart(fixedCart);
    localStorage.setItem("cart", JSON.stringify(fixedCart));

    const storedAddress = JSON.parse(localStorage.getItem("address"));
    setAddress(storedAddress);
  }, []);

  const updateCart = (updatedCart) => {
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const increaseQty = (id) => {
    updateCart(
      cart.map(item =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    updateCart(
      cart.map(item =>
        item.id === id && item.qty > 1
          ? { ...item, qty: item.qty - 1 }
          : item
      )
    );
  };

  const removeItem = (id) => {
    updateCart(cart.filter(item => item.id !== id));
  };

  const totalItems = cart.reduce((sum, i) => sum + (i.qty || 0), 0);

  const totalPrice = cart.reduce(
    (sum, i) => sum + (Number(i.price) || 0) * (Number(i.qty) || 0),
    0
  );

  const discount = Math.round(totalPrice * 0.1);
  const delivery = totalPrice > 1000 ? 0 : 50;
  const finalAmount = totalPrice - discount + delivery;

  return (
    <>
      <style>{`
        body { background: #e4e8ec; font-family: Arial; } /* page background light blue */
.cart-container { display: flex; gap: 20px; padding: 20px;  }
.left { flex: 3; background: #FFFFFF; padding: 16px; border-radius:12px; } /* white card */
.right { flex: 1; background: #FFFFFF; padding: 16px; height: fit-content; border-radius:12px; } /* white card */
.item { display: flex; border-bottom: 1px solid #A9A9A9; padding: 16px 0; } /* border dark gray */
img { width: 220px; height: 150px; object-fit: cover; }
.details { padding-left: 16px; flex: 1; }
.qty { display: flex; gap: 10px; margin-top: 8px; }
.place { width: 100%; padding: 12px; background: #001F5B; color: #FFFFFF; border: none; font-size: 16px; border-radius:12px; } /* button dark blue */
.price-row { display: flex; justify-content: space-between; margin: 8px 0; }
.green { color: green; }

.address-bar {
  border: 1px solid #A9A9A9; /* border dark gray */
  padding: 12px 16px;
  margin-bottom: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #FFFFFF; /* background white */
  border-radius: 12px;
}

.address-text {
  font-size: 14px;
}

.edit-btn {
  color: #001F5B; /* dark blue */
  font-weight: bold;
  cursor: pointer;
  background: none;
  border: none;
}

      `}</style>

      <div className="cart-container">
        <div className="left">

          {/* ✅ UPDATED ADDRESS SECTION */}
          <div className="address-bar">
            <div
              className="address-text"
              style={{
                cursor: address ? "default" : "pointer",
                color: address ? "#000" : "#2874f0",
                fontWeight: address ? "normal" : "bold"
              }}
              onClick={() => {
                if (!address) navigate("/address");
              }}
            >
              <strong>Address:</strong>{" "}
              {address
                ? `${address.name}, ${address.city} - ${address.pincode}`
                : "Add Address"}
            </div>

            {/* ✅ EDIT BUTTON ONLY IF ADDRESS EXISTS */}
            {address && (
              <button
                className="edit-btn"
                onClick={() => navigate("/address")}
              >
                EDIT
              </button>
            )}
          </div>

          <h3>My Cart ({totalItems} items)</h3>

          {cart.map(item => (
            <div className="item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="details">
                <h4>{item.name}</h4>
                <p>₹{item.price}</p>

                <div className="qty">
                  <button onClick={() => decreaseQty(item.id)}>-</button>
                  <span>{item.qty}</span>
                  <button onClick={() => increaseQty(item.id)}>+</button>
                </div>

                <p
                  style={{ color:"#2874f0", cursor:"pointer" }}
                  onClick={() => removeItem(item.id)}
                >
                  REMOVE
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="right">
          <h4>PRICE DETAILS</h4>

          <div className="price-row">
            <span>Price ({totalItems} items)</span>
            <span>₹{totalPrice}</span>
          </div>

          <div className="price-row">
            <span>Discount</span>
            <span className="green">− ₹{discount}</span>
          </div>

          <div className="price-row">
            <span>Delivery Charges</span>
            <span>{delivery === 0 ? "FREE" : `₹${delivery}`}</span>
          </div>

          <hr />

          <div className="price-row">
            <strong>Total Amount</strong>
            <strong>₹{finalAmount}</strong>
          </div>

          <p className="green">You save ₹{discount}</p>

          {/* ✅ CONTINUE LOGIC UPDATED */}
          <button
            className="place"
            onClick={() => {
              if (!address) {
                alert("Please add address first");
                navigate("/address");
              } else {
                navigate("/userpayment");
              }
            }}
          >
            CONTINUE
          </button>
        </div>
      </div>
    </>
  );
}
