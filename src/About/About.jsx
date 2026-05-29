import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div style={{ backgroundColor: "#f6f7fb", minHeight: "100vh" }}>

      {/* HERO */}
      <div
        style={{
          background: "linear-gradient(120deg, #4f46e5, #06b6d4)",
          color: "white",
          padding: "80px 20px",
          textAlign: "center",
          borderBottomLeftRadius: "40px",
          borderBottomRightRadius: "40px",
        }}
      >
        <h1 style={{ fontSize: "42px", fontWeight: "bold" }}>
          Micro Store
        </h1>
        <p style={{ fontSize: "18px", opacity: 0.9 }}>
          Smart shopping for modern tech lovers
        </p>
      </div>

      {/* CONTENT */}
      <div className="container" style={{ marginTop: "-40px" }}>

        <div className="row g-4">

          {/* Card 1 */}
          <div className="col-md-6 col-lg-3">
            <div className="card border-0 shadow-sm p-4 h-100 rounded-4">
              <h5>🚀 Innovation</h5>
              <p className="text-muted">
                We bring the latest tech products always updated.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="col-md-6 col-lg-3">
            <div className="card border-0 shadow-sm p-4 h-100 rounded-4">
              <h5>💎 Quality</h5>
              <p className="text-muted">
                Only tested and high-quality products for customers.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="col-md-6 col-lg-3">
            <div className="card border-0 shadow-sm p-4 h-100 rounded-4">
              <h5>⚡ Fast Service</h5>
              <p className="text-muted">
                Quick delivery and smooth shopping experience.
              </p>
            </div>
          </div>

          {/* Card 4 */}
          <div className="col-md-6 col-lg-3">
            <div className="card border-0 shadow-sm p-4 h-100 rounded-4">
              <h5>📞 Support</h5>
              <p className="text-muted">
                24/7 customer support for all your needs.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="text-center mt-5 p-4">
          <h4 className="fw-bold">Why choose us?</h4>
          <p className="text-muted">
            Because we combine quality, price, and trust in one place.
          </p>

     <Link to="/AllProducts">
  <button
    className="btn btn-primary px-4 py-2 mt-2"
    style={{ borderRadius: "25px" }}
  >
    Start Shopping
  </button>
</Link>
        </div>

      </div>
    </div>
  );
};

export default About;