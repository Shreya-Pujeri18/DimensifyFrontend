import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingCart, LogOut } from "lucide-react";


export default function Header() {

  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);


  // Check localStorage on mount
  useEffect(() => {
    const user = localStorage.getItem("user3d");
    if (user) setIsLoggedIn(true);
  }, [setIsLoggedIn]);

  const handleAccountClick = () => {
    const user = localStorage.getItem("user3d");
    if (!user) {
      navigate("/accountaccess");
    } else {
      navigate("/account");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user3d"); // clear user session
    setIsLoggedIn(false);
    navigate("/userdashboard"); // redirect to homepage or login
  };

  return (
    <>
      <style>{`
        .header {
          background: linear-gradient(135deg, #001F5B);
          padding: 14px 30px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: 0 6px 18px rgba(0, 31, 91, 0.25);
          position: sticky;
          top: 0;
          z-index: 1000;
          height:100px;
        }


        .logo {
          display: flex;
          align-items: center;
          gap: 14px;
        }
     .logo-box {
  width: 60px;
  height: 60px;
  display: flex;
  
  align-items: center;
  justify-content: center;
}

.logo-img {
  width: 150%;
  height: 90%;
  border-radius:25px;
  object-fit: contain;
}
        .logo h2 {
          margin: 0;
          color: #FFFFFF;
          font-weight: 800;
          font-size:30px;
        }

        
        .header-actions {
  display: flex;
  align-items: center;
  gap: 36px;
}
        .nav-links {
          display: flex;
          gap: 36px;
        }
        .nav-btn {
          font-size:16px;
          background: none;
          border: none;
          font-weight: 600;
          color: #FFFFFF;
          cursor: pointer;
          padding-bottom: 6px;
          position: relative;
        }
        .nav-btn::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 0;
          width: 0;
          height: 2px;
          background: #ACC8E5;
          transition: width 0.3s ease;
        }
        .nav-btn:hover::after {
          width: 100%;
        }
        .header-actions {
          display: flex;
          align-items: center;
          gap: 14px;
        }
        .icon-btn {
          background:  #ACC8E5;
          border: none;
          padding: 10px;
          border-radius: 10px;
          cursor: pointer;
          color: #001F5B;
        }
        .auth-btn {
          background: linear-gradient(135deg, #ACC8E5);
          color: #001F5B;
          border: none;
          padding: 10px 20px;
          border-radius: 10px;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 6px;
        }
      `}</style>

    <header className="header">
  {/* LEFT: LOGO */}
  <div className="logo">
   <div className="logo-box">
 <img src="/logo.png" alt="D3 Logo" className="logo-img" />

</div>
    <h2>Dimensify3D</h2>
  </div>

  {/* RIGHT: NAV + CART + AUTH */}
  <div className="header-actions">
    <div className="nav-links">
      <button className="nav-btn" onClick={handleAccountClick}>
        Account
      </button>
      <button className="nav-btn" onClick={() => navigate("/userhelp")}>
        Help
      </button>
      <button
        className="nav-btn"
        onClick={() => navigate("/userconsultancy")}
      >
        Consultation
      </button>
      <button
        className="nav-btn"
        onClick={() => navigate("/onlinestore")}
      >
        Online Store
      </button>
    </div>

    <button className="icon-btn">
      <ShoppingCart />
    </button>

    {!isLoggedIn ? (
      <button
        className="auth-btn"
        onClick={() => navigate("/userlogin")}
      >
        Login
      </button>
    ) : (
      <button className="auth-btn" onClick={handleLogout}>
        <LogOut size={16} /> Logout
      </button>
    )}
  </div>
</header>

    </>
  );
}
