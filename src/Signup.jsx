import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth, fs } from "./Config";

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setErrorMsg("");

    const { name, email, password } = formData;

    try {
      const cred = await auth.createUserWithEmailAndPassword(email, password);

      await fs.collection("users").doc(cred.user.uid).set({
        FullName: name,
        Email: email,
        role: "client",
        createdAt: new Date(),
      });
 

      setFormData({ name: "", email: "", password: "" });

      navigate("/login");
    } catch (err) {
      setErrorMsg(err.message);
    }

    setLoading(false);
  };

  return (
    <div style={styles.page}>
      <form style={styles.card} onSubmit={handleSubmit}>
        <h2 style={styles.title}>Create Account</h2>

        {errorMsg && <p style={{ color: "red" }}>{errorMsg}</p>}

        <input
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          style={styles.input}
          autoComplete="off"
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          style={styles.input}
          autoComplete="off"
        />

        <input
          name="password"
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          style={styles.input}
          autoComplete="new-password"
        />

        <label style={styles.check}>
          <input
            type="checkbox"
            checked={showPassword}
            onChange={() => setShowPassword(!showPassword)}
          />
          Show Password
        </label>

        <button type="submit" style={styles.button} disabled={loading}>
          {loading ? "Creating..." : "Signup"}
        </button>

        <p>
          Already have account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
};

 const styles = {
    page: {
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "radial-gradient(circle at top, #1e3a8a, #0f0f0f)",
      fontFamily: "Arial",
      overflow: "hidden",
    },

    card: {
      width: "380px",
      padding: "30px",
      borderRadius: "16px",
      background: "rgba(255,255,255,0.08)",
      backdropFilter: "blur(15px)",
      border: "1px solid rgba(255,255,255,0.2)",
      boxShadow: "0 0 40px rgba(59,130,246,0.3)",
      color: "white",

      // ✨ animation
      animation: "pop 0.6s ease",
    },

    title: {
      textAlign: "center",
      fontSize: "24px",
      marginBottom: "20px",
      color: "#60a5fa",
      textShadow: "0 0 10px rgba(96,165,250,0.6)",
    },

    input: {
      width: "100%",
      padding: "12px",
      marginBottom: "12px",
      border: "none",
      borderRadius: "10px",
      outline: "none",
      background: "rgba(0,0,0,0.4)",
      color: "white",
      transition: "0.3s",
    },

    button: {
      width: "100%",
      padding: "12px",
      border: "none",
      borderRadius: "10px",
      background: "linear-gradient(90deg, #3b82f6, #f97316)",
      color: "white",
      fontWeight: "bold",
      cursor: "pointer",
      boxShadow: "0 0 15px rgba(249,115,22,0.4)",
      transition: "0.3s",
    },

    checkboxBox: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      fontSize: "12px",
      color: "#ddd",
      marginBottom: "12px",
    },

    link: {
      color: "#60a5fa",
      textDecoration: "none",
    },
  };

export default Signup;