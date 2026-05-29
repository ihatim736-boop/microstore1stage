import React, { useEffect, useState } from "react";
import { fs } from "./Config";

import {
  collection,
  getDocs,
  addDoc,
  doc,
  updateDoc,
  deleteDoc
} from "firebase/firestore";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    category: "",
    name: "",
    seller: "",
    price: "",
    stock: "",
    img: "",
    shipping: "",
    quantity: 0
  });

  // 📦 GET PRODUCTS
  useEffect(() => {
    const fetchProducts = async () => {
      const snap = await getDocs(collection(fs, "products"));

      setProducts(
        snap.docs.map((d) => ({
          id: d.id,
          ...d.data()
        }))
      );
    };

    fetchProducts();
  }, []);

  // 💾 SAVE (ADD / UPDATE)
  const handleSave = async () => {
    if (!form.name || !form.price) return;

    const productData = {
      ...form,
      img: form.img || "/images/no-image.png"
    };

    if (editId) {
      await updateDoc(doc(fs, "products", editId), productData);

      setProducts((prev) =>
        prev.map((p) =>
          p.id === editId ? { ...p, ...productData } : p
        )
      );
    } else {
      const docRef = await addDoc(
        collection(fs, "products"),
        productData
      );

      setProducts((prev) => [
        ...prev,
        { id: docRef.id, ...productData }
      ]);
    }

    setForm({
      category: "",
      name: "",
      seller: "",
      price: "",
      stock: "",
      img: "",
      shipping: "",
      quantity: 0
    });

    setEditId(null);
  };

  // ❌ DELETE
  const handleDelete = async (id) => {
    await deleteDoc(doc(fs, "products", id));
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className="p-3">
      <h2>Products (Local Images)</h2>

      {/* FORM */}
      <div className="card p-3 mb-3">

        <input
          className="form-control mb-2"
          placeholder="Category"
          value={form.category}
          onChange={(e) =>
            setForm({ ...form, category: e.target.value })
          }
        />

        <input
          className="form-control mb-2"
          placeholder="Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          className="form-control mb-2"
          placeholder="Seller"
          value={form.seller}
          onChange={(e) =>
            setForm({ ...form, seller: e.target.value })
          }
        />

        <input
          className="form-control mb-2"
          placeholder="Price"
          value={form.price}
          onChange={(e) =>
            setForm({ ...form, price: e.target.value })
          }
        />

        <input
          className="form-control mb-2"
          placeholder="Stock"
          value={form.stock}
          onChange={(e) =>
            setForm({ ...form, stock: e.target.value })
          }
        />

        {/* 🔥 IMAGE PATH (LOCAL ONLY) */}
        <input
          className="form-control mb-2"
          placeholder="Image path (ex: /images/product1.jpg)"
          value={form.img}
          onChange={(e) =>
            setForm({ ...form, img: e.target.value })
          }
        />

        <input
          className="form-control mb-2"
          placeholder="Shipping"
          value={form.shipping}
          onChange={(e) =>
            setForm({ ...form, shipping: e.target.value })
          }
        />

        <button
          className="btn btn-success"
          onClick={handleSave}
        >
          {editId ? "Update" : "Add"}
        </button>
      </div>

      {/* TABLE */}
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Seller</th>
            <th>Price</th>
            <th>Category</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>
                <img
                  src={p.img || "/images/no-image.png"}
                  width="60"
                  height="60"
                  style={{ objectFit: "cover" }}
                  onError={(e) => {
                    e.target.src = "/images/no-image.png";
                  }}
                />
              </td>

              <td>{p.name}</td>
              <td>{p.seller}</td>
              <td>${p.price}</td>
              <td>{p.category}</td>
              <td>{p.stock}</td>

              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => {
                    setForm(p);
                    setEditId(p.id);
                  }}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(p.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Products;