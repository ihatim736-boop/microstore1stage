import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaGithub,
  FaLinkedinIn,
  FaArrowUp,
} from "react-icons/fa";

const Footer = () => {

  // Scroll To Top
  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-dark text-light pt-5 pb-3 mt-5 position-relative">
      <div className="container">

        <div className="row gy-4">

          {/* Logo + Description */}
          <div className="col-lg-4 col-md-6">
            <h3 className="text-warning fw-bold mb-3">
              Micro Store
            </h3>

            <p className="text-secondary">
              Your one-stop shop for IT products and solutions.
              Discover premium products with the best prices and services.
            </p>

            {/* Social Media */}
            <div className="d-flex gap-3 mt-4">
              <a href="/" className="social-icon">
                <FaFacebookF />
              </a>

              <a href="/" className="social-icon">
                <FaInstagram />
              </a>

              <a href="/" className="social-icon">
                <FaGithub />
              </a>

              <a href="/" className="social-icon">
                <FaLinkedinIn />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6">
            <h5 className="text-warning fw-bold mb-3">
              Quick Links
            </h5>

            <ul className="list-unstyled">
              {[
                { name: "Home", path: "/" },
                { name: "Products", path: "/allproducts" },
                { name: "About", path: "/about" },
                { name: "Contact", path: "/contact" },
              ].map((link, index) => (
                <li key={index} className="mb-2">
                  <a
                    href={link.path}
                    className="footer-link"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="col-lg-3 col-md-6">
            <h5 className="text-warning fw-bold mb-3">
              Services
            </h5>

            <ul className="list-unstyled text-secondary">
              <li className="mb-2">✔ Fast Delivery</li>
              <li className="mb-2">✔ Secure Payment</li>
              <li className="mb-2">✔ 24/7 Support</li>
              <li className="mb-2">✔ Best Quality</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-lg-3 col-md-6">
            <h5 className="text-warning fw-bold mb-3">
              Contact
            </h5>

            <p className="text-secondary mb-2">
            📧 support@microstore.ma
            </p>

            <p className="text-secondary mb-2">
              📱 Tél: (+212) 537 76 97 94 <br></br>
              📱 Fax: (+212) 537 65 89 28
            </p>

            <p className="text-secondary mb-2">
              📍 Rabat, Morocco
            </p>
          </div>
        </div>


        <hr className="border-secondary my-4" />

        {/* Bottom */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center text-secondary small">

          <p className="mb-2 mb-md-0">
            © {new Date().getFullYear()} Micro Store.
            All rights reserved.
          </p>

          <p className="mb-0">
            Designed by Micro Store Team 🚀
          </p>
        </div>
      </div>

      {/* Scroll Top Button */}
      <button
        className="scroll-btn"
        onClick={scrollTop}
      >
        <FaArrowUp />
      </button>

      {/* CSS */}
      <style>
        {`
          .footer-link {
            color: #ddd;
            text-decoration: none;
            transition: 0.3s;
          }

          .footer-link:hover {
            color: #ff9800;
            padding-left: 5px;
          }

          .social-icon {
            width: 40px;
            height: 40px;
            background: #222;
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            text-decoration: none;
            transition: 0.3s;
          }

          .social-icon:hover {
            background: "#ff9800";
            transform: translateY(-5px);
          }

          .scroll-btn {
            position: absolute;
            right: 20px;
            bottom: 20px;
            width: 45px;
            height: 45px;
            border: none;
            border-radius: 50%;
            background: #ff9800;
            color: white;
            transition: 0.3s;
          }

          .scroll-btn:hover {
            transform: scale(1.1);
          }

          input.form-control:focus {
            box-shadow: none;
            border-color: #ff9800;
          }
        `}
      </style>
    </footer>
  );
};

export default Footer;