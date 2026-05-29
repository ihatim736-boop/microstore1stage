import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { auth, fs } from "./Config";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showCartNotice, setShowCartNotice] = useState(false);

  // detect cart redirect
  useEffect(() => {
    if (location.state?.fromCart) {
      setShowCartNotice(true);
    }
  }, [location.state]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");

    try {
      const cred = await auth.signInWithEmailAndPassword(
        formData.email,
        formData.password
      );

      const doc = await fs.collection("users").doc(cred.user.uid).get();
      const role = doc.data()?.role;


      setFormData({ email: "", password: "" });

      setSuccessMsg("Login successful!");

      setTimeout(() => {
        if (location.state?.fromCart) {
          navigate("/cart");
        } else if (role === "admin") {
          navigate("/admin");
        } else {
          navigate("/");
        }
      }, 500);

    } catch (err) {
      setErrorMsg(err.message);
    }

    setLoading(false);
  };

  const styles = {
    page: {
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #0f172a, #1e3a8a)",
    },

    card: {
      background: "#111827",
      padding: "35px",
      borderRadius: "15px",
      width: "100%",
      maxWidth: "380px",
      boxShadow: "0 0 25px rgba(255,107,0,0.35)",
      border: "1px solid #ff6b00",
    },

    title: {
      textAlign: "center",
      marginBottom: "25px",
      color: "#ff6b00",
      fontWeight: "bold",
    },

    input: {
      width: "100%",
      padding: "12px",
      marginBottom: "15px",
      borderRadius: "8px",
      border: "1px solid #1e3a8a",
      background: "#0f172a",
      color: "#fff",
      outline: "none",
    },

    button: {
      width: "100%",
      padding: "12px",
      borderRadius: "8px",
      border: "none",
      background: "#ff6b00",
      color: "#fff",
      fontWeight: "bold",
      cursor: "pointer",
    },

    link: {
      color: "#ff6b00",
      textDecoration: "none",
    },
  };

  return (
    <div style={styles.page}>
      <form style={styles.card} onSubmit={handleSubmit}>
        <h2 style={styles.title}>WELCOME BACK</h2>

        {showCartNotice && (
          <div style={{ color: "white", marginBottom: 10 }}>
            You need to log in to continue.
          </div>
        )}

        {successMsg && <p style={{ color: "green" }}>{successMsg}</p>}
        {errorMsg && <p style={{ color: "red" }}>{errorMsg}</p>}

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          autoComplete="off"
          style={styles.input}
        />

        <input
          type={showPassword ? "text" : "password"}
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          autoComplete="new-password"
          style={styles.input}
        />

        <label style={{ color: "#fff", fontSize: "12px" }}>
          <input
            type="checkbox"
            checked={showPassword}
            onChange={() => setShowPassword(!showPassword)}
          />{" "}
          Show password
        </label>

        <button type="submit" style={styles.button} disabled={loading}>
          {loading ? "Loading..." : "Login"}
        </button>

        <p style={{ marginTop: 15, color: "#fff", textAlign: "center" }}>
          No account? <Link to="/signup" style={styles.link}>Signup</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;