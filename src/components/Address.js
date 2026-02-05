import React, { useEffect, useState } from "react";

export default function Address() {
  const phone = localStorage.getItem("user3d"); // phone from localStorage

  const emptyForm = {
    name: "",
    phone: phone || "",
    addressLine: "",
    city: "",
    pincode: "",
    state: ""
  };

  const [form, setForm] = useState(emptyForm);
  const [addresses, setAddresses] = useState({});
  const [selectedId, setSelectedId] = useState(null);

  // 🔹 LOAD ALL ADDRESSES
  useEffect(() => {
    if (!phone) return;

    fetch(`http://localhost:2026/user/addresses/${phone}`)
      .then(res => res.json())
      .then(data => setAddresses(data || {}));
  }, [phone]);

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // 🔹 ADD OR UPDATE ADDRESS
  const saveAddress = async () => {
    if (!form.name || !form.phone || !form.addressLine || !form.city || !form.pincode || !form.state) {
      alert("Fill all fields");
      return;
    }

    if (!phone) {
      alert("Phone not found in localStorage");
      return;
    }

    // Call backend POST API to save under matched user ID
    await fetch(`http://localhost:2026/user/address`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        phone,          // phone from localStorage
        address: form,  // address data
        addressId: selectedId // null = new, id = update
      })
    });

    // 🔹 Reload addresses
    const res = await fetch(`http://localhost:2026/user/addresses/${phone}`);
    const data = await res.json();
    setAddresses(data || {});

    // Reset form
    setSelectedId(null);
    setForm({
      name: "",
      phone,
      addressLine: "",
      city: "",
      pincode: "",
      state: ""
    });
  };

  // 🔹 SELECT ADDRESS FOR EDIT
  const selectAddress = id => {
    const addr = addresses[id];
    setSelectedId(id);
    setForm(addr);
  };

  // 🔹 DELETE ADDRESS
  const deleteAddress = async id => {
    if (!window.confirm("Delete this address?")) return;

    await fetch(`http://localhost:2026/user/address/${phone}/${id}`, {
      method: "DELETE"
    });

    const updated = { ...addresses };
    delete updated[id];
    setAddresses(updated);

    if (selectedId === id) {
      setSelectedId(null);
      setForm({
        name: "",
        phone,
        addressLine: "",
        city: "",
        pincode: "",
        state: ""
      });
    }
  };

  return (
    <>
      <style>{`
       body { background: #e4e6e9; font-family: Arial; } /* replaced background */
.container { max-width: 700px; margin: 40px auto; background: #FFFFFF; padding: 24px; border-radius: 18px; box-shadow: 0 4px 20px #ACC8E5; }
h2 { color: #001F5B; margin-bottom: 16px; } /* dark blue */
input { width: 96%; padding: 12px; margin-bottom: 12px; border: 1px solid #A9A9A9; border-radius: 12px; } /* border dark gray */
.save-btn { width: 100%; padding: 14px; background: #001F5B; color: #FFFFFF; border: none; font-weight: bold; border-radius: 12px; cursor: pointer; } /* button dark blue */
.address-card { border: 1px solid #A9A9A9; padding: 16px; border-radius: 12px; margin-bottom: 12px; background: #FFFFFF; } /* card background white, border dark gray */
.select { background: #001F5B; color: #FFFFFF; border: none; padding: 8px 14px; border-radius: 18px; cursor: pointer; } /* dark blue button */
button { background: #dc2626; color: #FFFFFF; border: none; padding: 8px 14px; border-radius: 12px; cursor: pointer; } /* keep delete red */

      `}</style>

      <div className="container">
        <h2>Add New Address</h2>

        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
        <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
        <input name="addressLine" placeholder="Address" value={form.addressLine} onChange={handleChange} />
        <input name="city" placeholder="City" value={form.city} onChange={handleChange} />
        <input name="pincode" placeholder="Pincode" value={form.pincode} onChange={handleChange} />
        <input name="state" placeholder="State" value={form.state} onChange={handleChange} />

        <button className="save-btn" onClick={saveAddress}>
          SAVE ADDRESS
        </button>

        <h3 style={{ marginTop: "30px" }}>Saved Addresses</h3>
        {Object.keys(addresses).length === 0 && <p>No saved addresses</p>}

        {Object.entries(addresses).map(([id, addr]) => (
          <div
            key={id}
            style={{
              border: selectedId === id ? "2px solid #001F5B" : "1px solid #ddd",
              padding: "12px",
              marginBottom: "10px",
              borderRadius: "6px",
              background: "#fafafa"
            }}
          >
            <div onClick={() => selectAddress(id)} style={{ cursor: "pointer" }}>
              <strong>{addr.name}</strong>
              <p style={{ fontSize: "13px", margin: "5px 0" }}>
                {addr.addressLine}, {addr.city} - {addr.pincode}
              </p>
            </div>

            <button onClick={() => deleteAddress(id)}>DELETE</button>
          </div>
        ))}
      </div>
    </>
  );
}
