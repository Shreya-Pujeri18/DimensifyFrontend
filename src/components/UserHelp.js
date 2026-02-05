import React, { useState } from "react";

function UserHelp() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    concern: "",
    screenshot: null,
  });

  const [popup, setPopup] = useState(false);
    const [preview, setPreview] = useState(null);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

 
    if (name === "screenshot") {
      const file = files[0];
      setForm({ ...form, screenshot: file });

      if (file) {
        setPreview(URL.createObjectURL(file));
      } else {
        setPreview(null);
      }
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.phone || !form.concern) {
      alert("Please fill all required fields");
      return;
    }

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("phone", form.phone);
    formData.append("email", form.email);
    formData.append("concern", form.concern);

    if (form.screenshot) {
      formData.append("screenshot", form.screenshot);
    }

    await fetch("http://localhost:2026/help", {
      method: "POST",
      body: formData,
    });

    setPopup(true);
    setTimeout(() => setPopup(false), 3000);

    setForm({
      name: "",
      phone: "",
      email: "",
      concern: "",
      screenshot: null,
    });
  };

  return (
    <>
      <style>{`
       body {
  background: #f3f6fb;
  font-family: "Inter", "Segoe UI", sans-serif;
}

/* CARD */
.help-container {
  max-width: 520px;
  margin: 50px auto;
  padding: 36px 34px 40px;
  background: #ffffff;
  border-radius: 20px;
  box-shadow: 0 20px 50px #ACC8E5;
}

/* TITLE */
.help-container h2 {
  text-align: center;
  margin-bottom: 30px;
  font-size: 28px;
  font-weight: 800;
  color: #0b2a6f;
}

/* FORM STRUCTURE */
.help-container form {
  display: flex;
  flex-direction: column;
}

/* LABELS */
.help-container label {
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 6px;
  margin-top: 18px;
}

/* INPUTS & TEXTAREA */
.help-container input,
.help-container textarea {
  width: 100%;
  box-sizing: border-box;
  padding: 14px 16px;
  font-size: 14px;
  border-radius: 14px;
  border: 1px solid #001F5B;
  background: #ffffff;
  transition: all 0.25s ease;
}

.help-container textarea {
  min-height: 120px;
  resize: none;
}

/* PLACEHOLDER */
.help-container input::placeholder,
.help-container textarea::placeholder {
  color: #9ca3af;
}

/* FOCUS */
.help-container input:focus,
.help-container textarea:focus {
  outline: none;
  border-color: #1e40af;
  box-shadow: 0 0 0 3px rgba(30, 64, 175, 0.15);
}

/* FILE INPUT */
.file-input {
  width: 100%;
  padding: 14px 16px;
  border-radius: 14px;
  border: 2px solid #1e40af;
  background: #f9fafb;
  font-size: 14px;
  cursor: pointer;
}

/* SUBMIT BUTTON */
.submit-btn {
  margin-top: 30px;
  padding: 16px;
  border-radius: 16px;
  border: none;
  background: #0b2a6f;
  color: #ffffff;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
}

.submit-btn:hover {
  background: #0a2560;
  box-shadow: 0 12px 28px rgba(11, 42, 111, 0.4);
  transform: translateY(-1px);
}

/* SUCCESS POPUP */
.popup {
  position: fixed;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  background: #16a34a;
  color: #fff;
  padding: 14px 28px;
  border-radius: 999px;
  font-weight: 600;
  box-shadow: 0 14px 30px rgba(0, 0, 0, 0.25);
  z-index: 999;
}


        /* WHATSAPP FLOAT */ 
        .whatsapp-float {
          position: fixed;
          bottom: 22px;
          right: 22px;
          width: 58px; 
          height: 58px;
          background: #001F5B; 
        /* dark blue floating button */ 
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center; 
          box-shadow: 0 12px 28px rgba(0, 31, 91, 0.45); 
          /* dark blue shadow */
          z-index: 2000;
       }


        .whatsapp-float img { 
          width: 30px; 
          height: 30px; 
        }
      `}</style>

      <div className="help-container">
        <h2>Help & Support</h2>

        <form onSubmit={handleSubmit}>
          <label>Name *</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your name"
          />

          <label>Phone Number *</label>
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
          />

          <label>Email (optional)</label>
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter email address"
          />

          <label>Describe your concern *</label>
          <textarea
            name="concern"
            value={form.concern}
            onChange={handleChange}
            placeholder="Explain your issue"
          />

          <label>Screenshot (optional)</label>
          <input
            type="file"
            name="screenshot"
            accept="image/*"
            className="file-input"
            onChange={handleChange}
          />
            {preview && (
            <img
              src={preview}
              alt="Preview"
              style={{
                marginTop: "12px",
                width: "100%",
                borderRadius: "12px",
                objectFit: "cover",
              }}
            />
          )}

          <button className="submit-btn">Submit Request</button>
        </form>
      </div>

      {popup && <div className="popup">Help request submitted successfully ✅</div>}

     {/* WHATSAPP */}
      <a href="https://wa.me/919999999999"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float">
        <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" />
      </a>
    </>
  );
}

export default UserHelp;