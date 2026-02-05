import React, { useState, useEffect } from "react";
import axios from "axios"; // For API calls
import AdminHeader from "./AdminHeader";

export default function AddProduct() {
  const [imagePreview, setImagePreview] = useState(null);
  const [imageData, setImageData] = useState("");

  const [product, setProduct] = useState({
    name: "",
    category: "",
    color: "",
    price: "",
    offer: "",
    description: "",
  });

  const [errors, setErrors] = useState({});
  const [categoryList, setCategoryList] = useState([]);
  const [loading, setLoading] = useState(false);

  // 🔹 FETCH CATEGORIES
  useEffect(() => {
    axios
      .get("http://localhost:2026/api/categories")
      .then((res) => setCategoryList(res.data))
      .catch((err) => console.error("Category fetch error:", err));
  }, []);

  // IMAGE UPLOAD + PREVIEW
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
      setImageData(reader.result);
    };
    reader.readAsDataURL(file);
  };

  // INPUT HANDLER
  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: false });
  };

  // SAVE PRODUCT
  const handleSubmit = async () => {
    let newErrors = {};

    if (!product.name) newErrors.name = true;
    if (!product.category) newErrors.category = true;
    if (!product.color) newErrors.color = true;
    if (!product.price) newErrors.price = true;
    if (!product.description) newErrors.description = true;
    if (!imageData) newErrors.image = true;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);

    const newProduct = {
      ...product,
      image: imageData,
    };

    try {
      const res = await axios.post(
        "http://localhost:2026/addproducts",
        newProduct,
        { headers: { "Content-Type": "application/json" } }
      );

      console.log("Saved to Firestore:", res.data);
      alert("✅ Product added successfully!");

      setProduct({
        name: "",
        category: "",
        color: "",
        price: "",
        offer: "",
        description: "",
      });

      setImagePreview(null);
      setImageData("");
      setErrors({});
    } catch (error) {
      console.error("API Error:", error);
      alert("❌ Failed to add product. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <AdminHeader/>
    <div className="add-product-root">
      <style>{`
       body {
  margin: 0;
  font-family: Inter, sans-serif;
  background: #e7eaee;
  padding-top:70px;
}

.add-product-root {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 40px;
}

.product-card {
  width: 100%;
  max-width: 900px;
  background: #FFFFFF;
  padding: 40px;
  border-radius: 28px;
  box-shadow: 0 25px 60px rgba(0,31,91,0.3);
}

.title {
  text-align: center;
  font-size: 26px;
  font-weight: 700;
  color: #001F5B;
  margin-bottom: 30px;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 28px;
}

.full {
  grid-column: span 2;
}

label {
  font-weight: 600;
  color: #001F5B;
  margin-bottom: 6px;
  display: block;
}

input, select, textarea {
  width: 100%;
  padding: 14px 12px;
  border-radius: 14px;
  border: 1.5px solid #A9A9A9;
  outline: none;
  font-size: 15px;
  background: #FFFFFF;
}

.error {
  border: 2px solid #dc2626 !important;
  background: #fef2f2;
}

textarea {
  height: 120px;
  resize: none;
}

.image-upload {
  border: 2px dashed #001F5B;
  padding: 24px;
  border-radius: 18px;
  text-align: center;
  cursor: pointer;
  background: #ACC8E5;
}

.image-upload.error {
  border-color: #dc2626;
  background: #fef2f2;
}

.image-upload input {
  display: none;
}

.image-preview {
  width: 100%;
  height: 220px;
  object-fit: contain;
  margin-top: 15px;
  border-radius: 16px;
}

.submit-btn {
  margin-top: 30px;
  width: 100%;
  padding: 16px;
  font-size: 16px;
  font-weight: 700;
  background: linear-gradient(135deg,  #001F5B);
  border: none;
  border-radius: 18px;
  color: #FFFFFF;
  cursor: pointer;
}

.submit-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

      `}</style>

      <div className="product-card">
        <div className="title">Add New Product</div>

        <div className="form-grid">
          <div className="full">
            <label>Product Image</label>
            <label className={`image-upload ${errors.image ? "error" : ""}`}>
              Click to add image
              <input type="file" accept="image/*" onChange={handleImageUpload} />
              {imagePreview && (
                <img src={imagePreview} className="image-preview" alt="preview" />
              )}
            </label>
          </div>

          <div>
            <label>Product Name</label>
            <input name="name" value={product.name} onChange={handleChange} className={errors.name ? "error" : ""} />
          </div>

          <div>
            <label>Category</label>
            <select name="category" value={product.category} onChange={handleChange} className={errors.category ? "error" : ""}>
              <option value="">Select Category</option>
              {categoryList.map((cat) => (
                <option key={cat.id} value={cat.name}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label>Color</label>
            <input name="color" value={product.color} onChange={handleChange} className={errors.color ? "error" : ""} />
          </div>

          <div>
            <label>Price (₹)</label>
            <input type="number" name="price" value={product.price} onChange={handleChange} className={errors.price ? "error" : ""} />
          </div>

          <div className="full">
            <label>Offer %(optional)</label>
            <input name="offer" value={product.offer}  />
          </div>

          <div className="full">
            <label>Description</label>
            <textarea name="description" value={product.description} onChange={handleChange} className={errors.description ? "error" : ""} />
          </div>
        </div>

        <button className="submit-btn" onClick={handleSubmit} disabled={loading}>
          {loading ? "Adding..." : "Add Product"}
        </button>
      </div>
    </div>
    </>
  );
}