import React, { useState, useEffect } from "react";
import { auth, fs } from "../Config";
import "./Cart.css";
import { Navigate } from "react-router-dom";

const Cart = () => {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState("");

  const [editItemId, setEditItemId] = useState(null);
  const [editQty, setEditQty] = useState(1);

  // 🔥 AUTH
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((u) => {
      setUser(u);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // 📦 FETCH CART
  useEffect(() => {
    if (!user) {
      setCart([]);
      return;
    }

    const unsubscribe = fs
      .collection("users")
      .doc(user.uid)
      .collection("cart")
      .onSnapshot(
        (snapshot) => {
          const data = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }));
          setCart(data);
          setError(null);
        },
        (err) => {
          setError("Error loading cart ❌");
        }
      );

    return () => unsubscribe();
  }, [user]);

  // ❌ DELETE
  const removeItem = async (item) => {
    if (!user) return;

    await fs
      .collection("users")
      .doc(user.uid)
      .collection("cart")
      .doc(item.id)
      .delete();
  };

  // ➕➖ QTY
  const updateQty = async (item, type) => {
    if (!user) return;

    const ref = fs
      .collection("users")
      .doc(user.uid)
      .collection("cart")
      .doc(item.id);

    const snap = await ref.get();
    if (!snap.exists) return;

    const qty = snap.data().qty;

    if (type === "inc") await ref.update({ qty: qty + 1 });
    if (type === "dec" && qty > 1) await ref.update({ qty: qty - 1 });
  };

  // ✏️ EDIT
  const startEdit = (item) => {
    setEditItemId(item.id);
    setEditQty(item.qty);
  };

  const saveEdit = async (item) => {
    if (!user || editQty < 1) return;

    await fs
      .collection("users")
      .doc(user.uid)
      .collection("cart")
      .doc(item.id)
      .update({ qty: editQty });

    setEditItemId(null);
  };

  // 💳 CHECKOUT
  const placeOrder = async () => {
    if (!user) return setError("Please login first");

    if (cart.length === 0) {
      setError("Cart is empty");
      return;
    }

    const products = cart.map((item) => ({
      id: item.productId || item.id,
      name: item.name,
      price: item.price,
      qty: item.qty,
    }));

    const total = products.reduce((acc, i) => acc + i.price * i.qty, 0);

    await fs.collection("orders").add({
      userId: user.uid,
      products,
      total,
      status: "pending",
      date: new Date(),
    });

    setSuccess("Order placed successfully ✅");
    setError("");
  };

  const total = cart.reduce((acc, i) => acc + i.price * i.qty, 0);

  // ⏳ LOADING
  if (loading) {
    return (
      <div className="cart-container">
        <p style={{ color: "white" }}>Loading...</p>
      </div>
    );
  }

  return (
    <div className="cart-container">

      {/* 🔒 NOT LOGGED */}
      {!user ? (
        <div className="empty-state">
          <h2>🔒 You are not logged in</h2>
          <p>Please login to see your cart</p>
        </div>
      ) : error ? (
        // ❌ ERROR
        <p className="error">{error}</p>
      ) : cart.length === 0 ? (
        // 🛒 EMPTY
        <div className="empty-state">
          <h2>🛒 Cart is empty</h2>
          <p>Add products to start shopping</p>
        </div>
      ) : (
        // ✅ CART
        <>
        <h1 className="cart-title">My Cart 🛒</h1>
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.img} alt="" />

              <div className="cart-info">
                <h3>{item.name}</h3>
                <p>{item.price} $</p>

                {editItemId === item.id ? (
                  <>
                    <input
                      type="number"
                      value={editQty}
                      onChange={(e) => setEditQty(Number(e.target.value))}
                    />
                    <button onClick={() => saveEdit(item)}>Save</button>
                    <button onClick={() => setEditItemId(null)}>
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button onClick={() => updateQty(item, "dec")}>-</button>
                    <span>{item.qty}</span>
                    <button onClick={() => updateQty(item, "inc")}>+</button>

                    <button onClick={() => startEdit(item)}>Edit</button>
                  </>
                )}

                <button onClick={() => removeItem(item)}>Delete</button>
              </div>
            </div>
          ))}

          <h2 className="total">Total: {total} $</h2>

          <button className="checkout-btn" onClick={placeOrder}>
            Checkout
          </button>

          {/* ✅ SUCCESS */}
          {success && <p className="success">{success}</p>}
        </>
      )}
    </div>
  );
};

export default Cart;