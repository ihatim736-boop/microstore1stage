import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaCartShopping } from "react-icons/fa6";
import { auth } from "../Config";
import { onAuthStateChanged, signOut } from "firebase/auth";

import microIntegraleLogo from "../assets/logo/microintegrale-logo.png";

const NavItems = () => {
  const [menuToggle, setMenuToggle] = useState(false);
  const [user, setUser] = useState(null);
  const [headerFixed, setHeaderFixed] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const handleScroll = () => setHeaderFixed(window.scrollY > 200);
    const handleResize = () => setIsMobile(window.innerWidth <= 768);

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setMenuToggle(false);
      navigate("/login"); // redirect مباشر بلا refresh
    } catch (error) {
      console.log(error);
    }
  };
  

  const buttonStyle = {
    backgroundColor: "#ff9800",
    color: "#fff",
    border: "none",
    padding: "5px 12px",
    cursor: "pointer",
    borderRadius: "3px",
    fontWeight: "bold"
  };

  const linkStyle = {
    color: "#ff9800",
    textDecoration: "none",
    fontSize: "18px"
  };

  const defaultAvatar = "https://i.pravatar.cc/150";

  const mobileLinks = [
    { name: "Home", path: "/" },
    { name: "All Products", path: "/allproducts" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" }
  ];

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 999,
        background: "#2E3B4E",
        boxShadow: headerFixed ? "0 2px 12px rgba(0,0,0,0.6)" : "none",
        padding: "10px 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >

      {/* LOGO */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Link to="/">
          <img src={microIntegraleLogo} alt="Logo" style={{ width: '60px' }} />
        </Link>
        <Link to="/" style={{ textDecoration: 'none', fontWeight: 'bold', fontSize: '22px' }}>
          <span style={{ color: "white" }}>Micro</span>
          <span style={{ color: "#ff9800" }}>Store</span>
        </Link>
      </div>

      {/* DESKTOP MENU */}
      {!isMobile && (
        <div style={{ display: "flex", gap: "15px" }}>
          {mobileLinks.map(link => (
            <Link key={link.name} to={link.path} style={linkStyle}>
              {link.name}
            </Link>
          ))}
        </div>
      )}

      {/* RIGHT SIDE */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>

        {user ? (
          <>
            <img
              src={defaultAvatar}
              alt="User"
              style={{
                width: "35px",
                height: "35px",
                borderRadius: "50%",
                border: "2px solid #ff9800"
              }}
            />

            <button onClick={handleLogout} style={buttonStyle}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/signup" style={buttonStyle}>SIGN UP</Link>
            <Link to="/login" style={buttonStyle}>LOGIN</Link>
          </>
        )}

        <Link to="/cart" style={{ color: "#ff9800" }}>
          <FaCartShopping size={24} />
        </Link>

        {/* MOBILE TOGGLE */}
        {isMobile && (
          <div
            onClick={() => setMenuToggle(!menuToggle)}
            style={{ cursor: "pointer", marginLeft: "4px", padding: "20px" }}
          >
            {menuToggle ? (
              <span style={{ fontSize: "26px", color: "#ff9800", fontWeight: "bold" }}>×</span>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ width: '25px', height: '3px', background: '#ff9800' }}></span>
                <span style={{ width: '25px', height: '3px', background: '#ff9800' }}></span>
                <span style={{ width: '25px', height: '3px', background: '#ff9800' }}></span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* MOBILE MENU */}
      {isMobile && menuToggle && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            width: "100%",
            background: "#2E3B4E",
            padding: "15px 0",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.5)"
          }}
        >
          {mobileLinks.map(link => (
            <Link
              key={link.name}
              to={link.path}
              style={{ color: "#ff9800", fontSize: "18px", fontWeight: "bold" }}
              onClick={() => setMenuToggle(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}

    </header>
  );
};

export default NavItems;




