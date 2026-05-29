/*import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fs, auth } from "../Config";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const user = auth.currentUser;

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

  // ➕ ADD TO CART
  const addToCart = async () => {
    if (!user) {
      navigate("/signup");
      return;
    }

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

  if (loading) return <h2 style={{ padding: 30 }}>Loading...</h2>;

  if (!product) {
    return (
      <div style={{ padding: 30 }}>
        <h2>Product not found</h2>
        <button onClick={() => navigate("/")}>Go Back</button>
      </div>
    );
  }

  return (
    <div style={{ padding: 30 }}>

      <button onClick={() => navigate(-1)}>← Back</button>

      <div style={{ display: "flex", gap: 30, flexWrap: "wrap" }}>

        <img
          src={product.img}
          alt={product.name}
          style={{ width: 350, borderRadius: 15 }}
        />

        <div style={{ maxWidth: 450 }}>

          <h1>{product.name}</h1>

          <h2 style={{ color: "#2563eb" }}>
            {product.price} $
          </h2>

          <p>{product.description}</p>

          <p><b>Category:</b> {product.category}</p>
          <p><b>Seller:</b> {product.seller}</p>
          <p><b>Stock:</b> {product.stock}</p>
          <p><b>Shipping:</b> {product.shipping} $</p>


          <button
            onClick={addToCart}
            style={{
              marginTop: 20,
              padding: "10px 20px",
              background: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: 10,
            }}
          >
            Add to Cart
          </button>

        </div>

      </div>
    </div>
  );
};

export default ProductDetails;*/



import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fs, auth } from "../Config";

const ProductDetails = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const user = auth.currentUser;

  useEffect(() => {

    const fetchProduct = async () => {

      try {

        const doc = await fs.collection("products").doc(id).get();

        if (doc.exists) {
          setProduct({
            id: doc.id,
            ...doc.data()
          });
        }
        else {
          setProduct(null);
        }

      }
      catch (err) {
        console.error(err);
      }
      finally {
        setLoading(false);
      }

    };

    fetchProduct();

  }, [id]);

  // =========================
  // ADD TO CART
  // =========================

  const addToCart = async () => {

    if (!user) {
      navigate("/signup");
      return;
    }

    const cartRef = fs
      .collection("users")
      .doc(user.uid)
      .collection("cart")
      .doc(id);

    const snap = await cartRef.get();

    if (snap.exists) {

      await cartRef.update({
        qty: snap.data().qty + 1
      });

    }
    else {

      await cartRef.set({
        ...product,
        qty: 1
      });

    }

  };

  // =========================
  // LOADING
  // =========================

  if (loading) {
    return (
      <h2 style={{ padding: 30 }}>
        Loading...
      </h2>
    );
  }

  // =========================
  // PRODUCT NOT FOUND
  // =========================

  if (!product) {

    return (
      <div style={{ padding: 30 }}>

        <h2>Product not found</h2>

        <button onClick={() => navigate("/")}>
          Go Back
        </button>

      </div>
    );

  }

  // =========================
  // MAIN PAGE
  // =========================

  return (

    <div
      style={{
        padding: 20,
        minHeight: "100vh"
      }}
    >

      <button
        onClick={() => navigate(-1)}
        style={{
          marginBottom: 20,
          padding: "10px 18px",
          border: "none",
          borderRadius: 8,
          cursor: "pointer",
          background: "#111827",
          color: "white"
        }}
      >
        ← Back
      </button>

      <div
        style={{
          display: "flex",
          gap: 40,
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center"
        }}
      >

        {/* IMAGE */}

        <div
          style={{
            flex: 1,
            minWidth: 280,
            textAlign: "center"
          }}
        >

          <img
            src={product.img}
            alt={product.name}
            style={{
              width: "100%",
              maxWidth: 350,
              borderRadius: 15,
              objectFit: "cover"
            }}
          />

        </div>

        {/* DETAILS */}

        <div
          style={{
            flex: 1,
            minWidth: 280,
            maxWidth: 500
          }}
        >

          <h1
            style={{
              fontSize: "clamp(32px, 5vw, 55px)",
              marginBottom: 20
            }}
          >
            {product.name}
          </h1>

          <h2
            style={{
              color: "#f59e0b",
              marginBottom: 20
            }}
          >
            ${product.price}
          </h2>

          <p
            style={{
              lineHeight: 1.8,
              marginBottom: 20
            }}
          >
            {product.description}
          </p>

          <p>
            <b>Category:</b> {product.category}
          </p>

          <p>
            <b>Seller:</b> {product.seller}
          </p>

          <p>
            <b>Stock:</b> {product.stock}
          </p>

          <p>
            <b>Shipping:</b> ${product.shipping}
          </p>

          <button
            onClick={addToCart}
            style={{
              marginTop: 25,
              padding: "14px 25px",
              background: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: 10,
              cursor: "pointer",
              width: "100%",
              maxWidth: 230,
              fontSize: 16
            }}
          >
            Add to Cart
          </button>

        </div>

      </div>

    </div>

  );

};

export default ProductDetails;