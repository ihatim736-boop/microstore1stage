import React, { useState } from "react"; 
import { fs } from "../Config";

const Registre = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName || !email || !phone) {
      alert("Please fill all fields");
      return;
    }

    fs.collection("registrations")
      .add({ fullName, email, phone, createdAt: new Date() })
      .then(() => {
        alert("Registration successful ✅");
        setFullName(""); setEmail(""); setPhone("");
      })
      .catch((error) => {
        console.error(error);
        alert("Error, try again ❌");
      });
  };

  return (
    <section
      className="signup-section py-5"
      style={{ minHeight: "60vh", background: "#ffbb63"  ,  margin: "70px auto ", }}
    >
      <div className="container">
        <div className="row align-items-center justify-content-center">

          {/* Left side */}
          <div className="col-lg-6 col-12 text-white text-center text-lg-start mb-4 mb-lg-0">
            <h2 className="mt-3 mb-3 fw-bold" style={{ fontSize: "29px" }}>
              Participate in our{" "}
              <span className="text-dark">Free Workshop</span> <br></br>and Boost Your Sales Skills
            </h2>
            <p className="lead mb-0" style={{ fontSize: "20px" }}>
              Seats are limited, register now to secure your place!
            </p>
          </div>

          {/* Right side form */}
          <div className="col-lg-5 col-12">
            <div
              className="p-4 rounded shadow-lg"
              style={{
                backgroundColor: "#ffffff",
                maxWidth: "100%",       // container full width on mobile
                width: "400px",         // max width for larger screens
                margin: "0px auto",       // center horizontally
                boxSizing: "border-box",
              }}
            >
              <h4 className="mb-4 text-dark fw-bold text-center">
                Sign Up Now
              </h4>

              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <input
                  type="text"
                  placeholder="Full Name"
                  className="form-control form-control-lg"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  style={{ width: "100%", boxSizing: "border-box" }}
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="form-control form-control-lg"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ width: "100%", boxSizing: "border-box" }}
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="form-control form-control-lg"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  style={{ width: "100%", boxSizing: "border-box" }}
                />
                <button
                  type="submit"
                  className="btn btn-warning w-100 fw-bold py-3 shadow-sm"
                  style={{ width: "100%" }}
                >
                  REGISTER NOW
                </button>
                <p className="text-muted small text-center mt-3">
                  * No credit card required.
                </p>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Registre;