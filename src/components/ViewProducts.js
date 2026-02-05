import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import AdminHeader from "./AdminHeader";

function ViewProducts() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    category: "",
    color: "",
    price: "",
    offer: "",
  });

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:2026/get-products");
      const data = await res.json();
      if (data.success) setProducts(data.products);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const startEdit = (p) => {
    setEditingId(p.id);
    setEditForm({
      name: p.name,
      category: p.category,
      color: p.color,
      price: p.price,
      offer: p.offer,
    });
  };

  const saveEdit = async (id) => {
    try {
      const res = await fetch(`http://localhost:2026/edit-product/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editForm),
      });
      const data = await res.json();
      if (data.success) {
        alert("✅ Product updated successfully");
        setEditingId(null);
        fetchProducts();
      } else {
        alert("❌ " + data.message);
      }
    } catch {
      alert("Server error");
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure to delete this product?")) return;
    try {
      const res = await fetch(
        `http://localhost:2026/delete-product/${id}`,
        { method: "DELETE" }
      );
      const data = await res.json();
      if (data.success) fetchProducts();
      else alert("❌ " + data.message);
    } catch {
      alert("Server error");
    }
  };

  return (
    <>
    <AdminHeader />
      <style>{`
       body {
  margin: 0;
  font-family: Inter, sans-serif;
  background: #e8ebee;
  padding-top:80px;
}

h2 {
background: #ACC8E5;
border-radius:8px;
padding-top:16px;
height:50px;
  text-align: center;
  color: #001F5B;
  font-size: 35px;
  margin-bottom: 50px;
}

.container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 26px;
  padding: 0 40px 60px;
}

.card {
  background: #FFFFFF;
  border-radius: 22px;
  padding: 20px;
  box-shadow: 0 20px 40px rgba(0,31,91,0.25);
}

.product-img {
  width: 100%;
  height: 200px;
  object-fit: contain;
  border-radius: 16px;
  background: #ACC8E5;
  margin-bottom: 14px;
}

.label {
  font-size: 13px;
  font-weight: 700;
  color: #001F5B;
  margin-bottom: 4px;
}

.card input {
  width: 100%;
  padding: 10px;
  margin-bottom: 10px;
  border-radius: 12px;
  border: 1.5px solid #A9A9A9;
  outline: none;
  font-size: 14px;
  background: #FFFFFF;
}

.btn {
  width: 100%;
  padding: 10px;
  margin-top: 8px;
  border-radius: 14px;
  font-weight: 700;
  cursor: pointer;
}

.btn.edit {
  background: #ACC8E5;
  color: #001F5B;
}

.btn.save {
  background: linear-gradient(135deg, #ACC8E5, #001F5B);
  color: #FFFFFF;
}

.btn.delete {
  background: #001F5B;
  color: #ACC8E5;
}

      `}</style>

      <h2>All Products</h2>

      <div className="container">
        {products.map((p) => (
          <div className="card" key={p.id}>
            {p.image ? (
              <img src={p.image} alt={p.name} className="product-img" />
            ) : (
              <div className="product-img">No Image</div>
            )}

            {editingId === p.id ? (
              <>
                <div className="label">Name:</div>
                <input
                  value={editForm.name}
                  onChange={(e) =>
                    setEditForm({ ...editForm, name: e.target.value })
                  }
                />

                <div className="label">Category:</div>
                <input
                  value={editForm.category}
                  onChange={(e) =>
                    setEditForm({ ...editForm, category: e.target.value })
                  }
                />

                <div className="label">Color:</div>
                <input
                  value={editForm.color}
                  onChange={(e) =>
                    setEditForm({ ...editForm, color: e.target.value })
                  }
                />

                <div className="label">Price:</div>
                <input
                  type="number"
                  value={editForm.price}
                  onChange={(e) =>
                    setEditForm({ ...editForm, price: e.target.value })
                  }
                />

                <div className="label">Offer (%):</div>
                <input
                  type="number"
                  value={editForm.offer}
                  onChange={(e) =>
                    setEditForm({ ...editForm, offer: e.target.value })
                  }
                />

                <button className="btn save" onClick={() => saveEdit(p.id)}>
                  Save
                </button>
                <button
                  className="btn delete"
                  onClick={() => setEditingId(null)}
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <div className="label">Name: {p.name}</div>
                <div className="label">Category: {p.category}</div>
                <div className="label">Color: {p.color || "N/A"}</div>
                <div className="label">Offer: {p.offer || 0}%</div>
                <div className="label">Price: ₹{p.price}</div>

                <button className="btn edit" onClick={() => startEdit(p)}>
                  Edit
                </button>
                <button
                  className="btn delete"
                  onClick={() => deleteProduct(p.id)}
                >
                  Delete
                </button>
              </>
            )}
          </div>
        ))}
      </div>
    </>
  );
}

export default ViewProducts;