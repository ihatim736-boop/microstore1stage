import React, { useState, useEffect } from "react";
import { fs } from "../Config";
import { useNavigate } from "react-router-dom";
import "./AllProducts.css";

const AllProducts = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const unsub = fs.collection("products").onSnapshot((snap) => {
      const data = snap.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setProducts(data);
    });

    return () => unsub();
  }, []);

  return (
    <div className="page">
      <h1>All Products</h1>

      <div className="grid">
        {products.map((product) => (
          <div
            key={product.id}
            className="card"
            onClick={() => navigate(`/product/${product.id}`)}
          >
            <img src={product.img} alt={product.name} />

            <div className="card-body">
              <h3>{product.name}</h3>
              <p>{product.price} $</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllProducts;