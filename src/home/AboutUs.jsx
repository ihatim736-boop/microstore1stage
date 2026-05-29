import React from "react";
import { Link } from "react-router-dom";

const AboutUs = () => {
  return (
    <section style={{ background: "#f5f7fa",  margin: "0px auto",  }}>
      <div className="container">
        <div className="row align-items-center g-3">

          {/* Image */}
          <div className="col-lg-6">
            <img
              src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789"
              alt="technology workspace"
            
  className="img-fluid rounded shadow"
  style={{
    width: "100%",      // full width على mobile
    maxWidth: "450px",  // max width على desktop
    height: "auto",     // proportional
    display: "block",
      margin: "0px auto",    // center image
  }}
/>
            
          </div>

          {/* Text */}
          <div className="col-lg-6">
            <h6 style={{color:"#ff9800"}} className="fw-bold">
              ABOUT OUR STORE
            </h6>

            <h2 className="fw-bold mb-3">
              Welcome to Micro Store
            </h2>

            <p className="text-muted"   style={{
      // full width على mobile
    maxWidth: "500px",  // max width على desktop
    

    
  
  }}>
              Micro Store is an online technology shop powered by 
              <strong> MicroIntegrale</strong>,<br></br> a company specialized in
              IT solutions, digital transformation and artificial intelligence training.
            </p>

            <p className="text-muted">
              Our store offers high-quality products such as laptops,
              monitors, accessories and computer hardware for students,
              professionals and technology enthusiasts.
            </p>

            <p className="text-muted">
              With the expertise of MicroIntegrale, we aim to provide<br></br>
              reliable products, innovative technology and excellent service
              for customers across Morocco.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutUs;






