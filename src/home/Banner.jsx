import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import products from "../products.json";



const Banner = () => {
  const [searchInput, setSearchInput] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [offsetY, setOffsetY] = useState(0);
  const [cart, setCart] = useState([]);

  const handleScroll = () => setOffsetY(window.pageYOffset);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filteredProducts = products
    .filter(
      (product) =>
        selectedCategory === "all" ||
        product.category === selectedCategory
    )
    .filter((product) =>
      product.name.toLowerCase().includes(searchInput.toLowerCase().trim())
    );

  const addToCart = (product) => {
    setCart((prev) => [
      ...prev,
      {
        id: product.id,
        name: product.name,
        price: product.price,
        img: product.img,
        category: product.category,
      },
    ]);
  };

  return (
    <div
      className="banner-section style-1"
      style={{
        backgroundImage:
          "url('https://png.pngtree.com/background/20230526/original/pngtree-the-computer-and-electronic-components-are-shown-on-the-background-picture-image_2748828.jpg')",
        backgroundSize: "cover",
        backgroundPosition: `center ${offsetY * 0.5}px`,
        backgroundRepeat: "no-repeat",
        padding: "250px 0",
        color: "#fff",
        position: "relative",
      }}
    >
      {/* Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(0,0,0,0.5)",
        }}
      />

      <div
        className="container"
        style={{
          position: "relative",
          zIndex: 1,
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "#ff9800" }}>Discover Our Micro Store</h2>
        <h3 style={{ color: "#ff9800" }}>
          Find the best products with great prices
        </h3>

        {/* SEARCH AREA */}
<div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: "20px",
          }}
        >
        
          {/* WRAPPER */}
          <div style={{ position: "relative", display: "flex" }}>

            { /*CATEGORY */}
           <select
  value={selectedCategory}
  onChange={(e) => setSelectedCategory(e.target.value)}
  style={{
    padding: "8px 12px",
    border: "1px solid #ccc",
    width: "210px",
    position: "relative",
    //zIndex: 10,   // 👈 مهم
  }}
>


    <option value="all">All Categories</option>
    <option value="laptops">Laptops</option>
    <option value="desktop-pc">Desktop PC</option>
    <option value="pc-accessories">PC Accessories</option>
    <option value="monitors">Monitors</option>
    <option value="pc-components">PC Components</option>
    <option value="storage">Storage</option>
    <option value="network">Network</option>
    <option value="software">Software</option>
    <option value="gaming">Gaming</option>
    <option value="office-tech">Office Tech</option>
  </select>
             

            {/* INPUT */}
            <input
              type="text"
              placeholder="Search product..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              style={{
                padding: "8px 12px",
                width: "250px",
                border: "1px solid #ccc",
                borderLeft: "none",
              }}
            />

            {/* DROPDOWN */}
            {searchInput && (
              <ul
                style={{
                  position: "absolute",
                  top: "100%",
                  left: "210px",
                  width: "250px",
                  background: "#fff",
                  border: "1px solid #ccc",
                  borderTop: "none",
                  maxHeight: "300px",
                  overflowY: "auto",
                  zIndex: 9999,
                  margin: 0,
                  padding: 0,
                  boxShadow: "0px 4px 8px rgba(0,0,0,0.2)",
                  listStyle: "none",
                }}
              >
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((product) => (
                    <li
                      key={product.id}
                      style={{
                        borderBottom: "1px solid #eee",
                      }}
                    >
                      <Link
                        to={`/shop/${product.id}`}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          textDecoration: "none",
                          color: "#333",
                          padding: "6px 10px",
                        }}
                      >
                        <img
                          src={`/images/${product.img}`}
                          alt={product.name}
                          style={{
                            width: "40px",
                            height: "40px",
                            objectFit: "cover",
                            marginRight: "10px",
                            borderRadius: "3px",
                          }}
                        />
                        <div>
                          <div>{product.name}</div>
                          <small style={{ color: "#555" }}>
                            {product.category} - ${product.price}
                          </small>
                        </div>
                      </Link>
                    </li>
                  ))
                ) : (
                  <li style={{ padding: "10px", color: "#555" }}>
                    No products found 😢
                  </li>
                )}
              </ul>
            )}
          </div>
        </div>

        {/* CART PREVIEW */}
        {cart.length > 0 && (
          <div style={{ marginTop: "20px", color: "#fff" }}>
            <h4>Cart ({cart.length})</h4>
            <ul>
              {cart.map((item, idx) => (
                <li key={idx}>
                  {item.name} - ${item.price}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Banner;