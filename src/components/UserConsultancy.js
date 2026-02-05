import React, { useState } from "react";

function UserConsultancy() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    problem: "",
    date: "",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [popup, setPopup] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleImage = (e) => {
    const file = e.target.files[0];
    setImage(file);
    if (file) setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.phone || form.phone.length !== 10 || !form.problem || !form.date) {
      alert("Please fill required fields correctly");
      return;
    }

    const data = new FormData();
    Object.keys(form).forEach((key) => data.append(key, form[key]));
    if (image) data.append("image", image);

    const res = await fetch("http://localhost:2026/consultancy", {
      method: "POST",
      body: data,
    });

    if (res.ok) {
      setPopup(true);
      setTimeout(() => setPopup(false), 3000);
      setForm({ name: "", email: "", phone: "", problem: "", date: "" });
      setImage(null);
      setPreview(null);
    }
  };

  return (
    <>
      <style>{`
        body{
          background: linear-gradient(135deg, #e6e9ef);
          font-family: "Inter", "Segoe UI", sans-serif;
        }

        .wrapper{
          max-width:1000px;
          margin:50px auto;
          display:grid;
          grid-template-columns: 1fr 1fr;
          gap:30px;
        }

        /* LEFT INFO */
        .infoBox{
          background:linear-gradient(135deg, #001F5B, #001F5B);
          color:#fff;
          padding:40px;
          border-radius:22px;
          box-shadow:0 20px 40px rgba(0,0,0,.25);
        }

        .infoBox h1{
          font-size:32px;
          margin-bottom:12px;
          font-weight:800;
        }

        .infoBox h2{
          font-size:20px;
          margin-bottom:18px;
          opacity:.95;
        }

        .infoBox p{
          font-size:15px;
          line-height:1.7;
          opacity:.95;
          margin-bottom:18px;
        }

        .features{
          margin-top:25px;
        }

        .features li{
          list-style:none;
          margin-bottom:12px;
          font-size:15px;
          display:flex;
          align-items:center;
          gap:10px;
        }

        .features li::before{
          content:"✔";
          color:#a5b4fc;
          font-weight:700;
        }

        /* TRUST BOX */
        .trust{
          margin-top:30px;
          background:rgba(255,255,255,.12);
          padding:18px 20px;
          border-radius:14px;
          border:1px solid rgba(255,255,255,.25);
          font-style:italic;
          backdrop-filter: blur(6px);
          line-height:1.6;
        }

        /* RIGHT FORM */
        .container{
          background:linear-gradient(180deg, #a2c0de, #eef2ff);
          padding:30px;
          border-radius:22px;
          box-shadow:0 20px 40px rgba(15,23,42,.15);
        }

        h3{
          text-align:center;
          margin-bottom:18px;
          color:#0f172a;
          font-weight:800;
        }

        input, textarea{
          width:100%;
          padding:12px 14px;
          margin-bottom:14px;
          border-radius:12px;
          border:1px solid #c7d2fe;
          font-size:14px;
          box-sizing:border-box;
          background:#ffffff;
          color:#0f172a;
        }

        textarea{
          min-height:110px;
          resize:none;
        }

        input::placeholder, textarea::placeholder{
          color:#64748b;
        }

        input:focus, textarea:focus{
          outline:none;
          border-color:#4338ca;
          box-shadow:0 0 0 3px rgba(67,56,202,.25);
        }

        .preview{
          width:100%;
          margin-bottom:14px;
          border-radius:12px;
          overflow:hidden;
          border:1px dashed #c7d2fe;
          background:#fff;
        }

        .preview img{
          width:100%;
          height:200px;
          object-fit:cover;
        }

        button{
          width:100%;
          padding:14px;
          background:linear-gradient(135deg, #001F5B, #001F5B);
          color:#fff;
          border:none;
          border-radius:14px;
          font-size:16px;
          font-weight:700;
          cursor:pointer;
          transition:.3s;
        }

        button:hover{
          transform:translateY(-2px);
          box-shadow:0 14px 30px rgba(67,56,202,.45);
        }

        .popup{
          position:fixed;
          bottom:20px;
          left:50%;
          transform:translateX(-50%);
          background:#16a34a;
          color:#fff;
          padding:14px 26px;
          border-radius:999px;
          font-weight:600;
          box-shadow:0 10px 30px rgba(0,0,0,.25);
        }

        @media(max-width:900px){
          .wrapper{
            grid-template-columns:1fr;
          }
        }
      `}</style>

      <div className="wrapper">
        {/* LEFT SIDE */}
        <div className="infoBox">
          <h1>Welcome Back</h1>
          <h2>Your Consultancy Dashboard</h2>

          <p>
            Access expert consultancy support to manage challenges, plan better
            strategies, and make confident decisions. Our team helps modern
            businesses grow smarter and faster.
          </p>

          <ul className="features">
            <li>Order Management & Tracking</li>
            <li>Premium Quality Consultation</li>
            <li>24/7 Customer Support</li>
            <li>Secure & Confidential Process</li>
          </ul>

          <div className="trust">
            “Trusted by growing businesses for their professional consultancy
            needs”
            <br />
            <strong>– Dimensify3D Team</strong>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="container">
          <h3>📞 Book Free Consultancy</h3>

          <form onSubmit={handleSubmit}>
            <input
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
            />

            <input
              name="email"
              placeholder="Email (optional)"
              value={form.email}
              onChange={handleChange}
            />

            <input
              name="phone"
              placeholder="Phone (10 digits) *"
              value={form.phone}
              onChange={handleChange}
            />

            <textarea
              name="problem"
              placeholder="Describe your problem *"
              value={form.problem}
              onChange={handleChange}
            />

            {preview && (
              <div className="preview">
                <img src={preview} alt="Preview" />
              </div>
            )}

            <input type="file" accept="image/*" onChange={handleImage} />

           <input
  type="date"
  name="date"
  value={form.date}
  min={new Date().toISOString().split("T")[0]}
  onChange={handleChange}
/>

            <button>Book Free Consultancy</button>
          </form>
        </div>
      </div>

      {popup && <div className="popup">✅ Consultancy booked successfully</div>}
    </>
  );
}

export default UserConsultancy;