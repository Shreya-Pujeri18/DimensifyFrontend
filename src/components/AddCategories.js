import React, { useState, useEffect } from "react";
import axios from "axios";
import AdminHeader from "./AdminHeader";

export default function AddCategory() {
  const [name, setName] = useState("");
  const [categories, setCategories] = useState([]);
  const [message, setMessage] = useState("");

  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");

  // 🔹 Search
  const [search, setSearch] = useState("");

  const fetchCategories = async () => {
    const res = await axios.get("http://localhost:2026/api/categories");
    setCategories(res.data);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleAdd = async () => {
    if (!name) return alert("Enter category name");
    await axios.post("http://localhost:2026/api/categories", { name });
    alert(`Category "${name}" added!`); // ✅ ONLY CHANGE
    setName("");
    fetchCategories();
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:2026/api/categories/${id}`);
    fetchCategories();
  };

  const handleEdit = (cat) => {
    setEditId(cat.id);
    setEditName(cat.name);
  };

  const handleUpdate = async (id) => {
    if (!editName) return alert("Enter category name");
    await axios.put(`http://localhost:2026/api/categories/${id}`, {
      name: editName,
    });
    setEditId(null);
    setEditName("");
    fetchCategories();
  };

  const filteredCategories = categories.filter(
    (cat) =>
      cat.name &&
      cat.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <AdminHeader />
      <div>
        <style>{`
         body {
  margin: 0;
  font-family: Inter, sans-serif;
  background: #e8eef5;
  padding-top: 70px;
}

.category-card {
  max-width: 460px;
  margin: 50px auto;
  padding: 25px;
  background: #FFFFFF;
  border-radius: 16px;
  box-shadow: 0 10px 25px #ACC8E5;
}

.category-title {
  text-align: center;
  font-size: 1.8rem;
  font-weight: 600;
  color: #001F5B;
  margin-bottom: 20px;
}

.category-input-container {
  display: flex;
  gap: 10px;
}

.category-input {
  flex: 1;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #A9A9A9;
  font-size: 1rem;
}

.category-input:focus {
  outline: none;
  border-color: #001F5B;
}

.category-btn {
  padding: 10px 16px;
  border-radius: 8px;
  border: none;
  background: #001F5B;
  color: #FFFFFF;
  cursor: pointer;
  font-weight: 500;
}

.category-btn:hover {
  background: #25437e;
}

.delete-btn {
  background: #001F5B;
}

.delete-btn:hover {
  background: #25437e;
}

.success-message {
  margin-top: 10px;
  color: #001F5B;
  font-weight: 500;
  text-align: center;
}

.category-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 30px;
  gap: 10px;
}

.category-subtitle {
  font-size: 1.2rem;
  font-weight: 500;
}

.category-list {
  list-style: none;
  padding: 0;
  margin-top: 15px;
}

.category-item {
  background: #ACC8E5;
  padding: 10px 12px;
  border-radius: 8px;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.action-btns button {
  margin-left: 5px;
  padding: 6px 10px;
  font-size: 0.85rem;
}

      `}</style>

        <div className="category-card">
          <h2 className="category-title">Add Category</h2>

          <div className="category-input-container">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter category"
              className="category-input"
            />
            <button onClick={handleAdd} className="category-btn">
              Add
            </button>
          </div>

          {message && <p className="success-message">{message}</p>}

          <div className="category-header">
            <h3 className="category-subtitle">Existing Categories</h3>
            <input
              type="text"
              placeholder="Search category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="category-input"
              style={{ maxWidth: "180px" }}
            />
          </div>

          <ul className="category-list">
            {filteredCategories.map((cat) => (
              <li key={cat.id} className="category-item">
                {editId === cat.id ? (
                  <>
                    <input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="category-input"
                    />
                    <div className="action-btns">
                      <button
                        onClick={() => handleUpdate(cat.id)}
                        className="category-btn"
                      >
                        Save
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <span>{cat.name}</span>
                    <div className="action-btns">
                      <button
                        onClick={() => handleEdit(cat)}
                        className="category-btn"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(cat.id)}
                        className="category-btn delete-btn"
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}