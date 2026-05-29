import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fs, auth } from "../Config";

const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [flying, setFlying] = useState(false);

  const [user, setUser] = useState(null);

  // 👤 TRACK AUTH USER PROPERLY
  useEffect(() => {
    const unsub = auth.onAuthStateChanged((u) => {
      setUser(u);
    });

    return () => unsub();
  }, []);

  // 🔥 GET PRODUCT FROM FIRESTORE
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const doc = await fs.collection("products").doc(id).get();

        if (doc.exists) {
          setProduct({ id: doc.id, ...doc.data() });
        } else {
          setProduct(null);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // 🛒 ADD TO CART
  const addToCart = async () => {
    if (!user) {
      navigate("/Signup");
      return;
    }

    if (!product) return;

    setFlying(true);
    setTimeout(() => setFlying(false), 600);

    const cartRef = fs
      .collection("users")
      .doc(user.uid)
      .collection("cart")
      .doc(id);

    const snap = await cartRef.get();

    if (snap.exists) {
      await cartRef.update({
        qty: snap.data().qty + 1,
      });
    } else {
      await cartRef.set({
        ...product,
        qty: 1,
      });
    }
  };

  if (loading) return <h2 style={{ padding: 100 }}>Loading...</h2>;

  if (!product) {
    return (
      <div style={{ padding: 100, textAlign: "center" }}>
        <h2>Product not found 😢</h2>
      </div>
    );
  }
  return (
    <div
      style={{
        display: "flex",
        gap: "40px",
        padding: "100px 40px",
        fontFamily: "Arial",
        justifyContent: "center",
      }}
    >
      {/* IMAGE */}
      <div
        style={{
          width: "400px",
          height: "400px",
          background: "#f2f2f2",
          borderRadius: "12px",
          overflow: "hidden",
        }}
      >
        <img
          src={product.img}
          alt={product.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

      {/* INFO */}
      <div style={{ maxWidth: "500px" }}>
        <h1>{product.name}</h1>

        <p>
          <strong>Category:</strong> {product.category}
        </p>
        <p>
          <strong>Seller:</strong> {product.seller}
        </p>

        <h2 style={{ color: "#e67e22" }}>${product.price}</h2>

        <p>
          <strong>Stock:</strong> {product.stock}
        </p>
        <p>
          <strong>Shipping:</strong> ${product.shipping}
        </p>

        <button
          onClick={addToCart}
          style={{
            marginTop: "20px",
            padding: "12px 20px",
            background: flying ? "#27ae60" : "#000",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            transition: "0.3s",
          }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductPage;