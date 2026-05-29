import React, { useEffect, useState } from "react";
import { fs } from "./Config";

const CategoriesPage = () => {

  const [categories, setCategories] = useState([]);

  const [categoryInput, setCategoryInput] = useState("");

  const [editCategory, setEditCategory] = useState(null);

  // =========================
  // FETCH CATEGORIES
  // =========================

  useEffect(() => {

    const fetchCategories = async () => {

      const snap = await fs.collection("categories").get();

      const data = snap.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      setCategories(data);

    };

    fetchCategories();

  }, []);

  // =========================
  // ADD / UPDATE CATEGORY
  // =========================

  const addCategory = async () => {

    if (!categoryInput) return;

    // UPDATE

    if (editCategory) {

      await fs
        .collection("categories")
        .doc(editCategory.id)
        .update({
          name: categoryInput
        });

      setCategories(prev =>
        prev.map(cat =>
          cat.id === editCategory.id
            ? {
                ...cat,
                name: categoryInput
              }
            : cat
        )
      );

      setEditCategory(null);

    } else {

      // ADD

      const docRef = await fs
        .collection("categories")
        .add({
          name: categoryInput
        });

      setCategories(prev => [
        ...prev,
        {
          id: docRef.id,
          name: categoryInput
        }
      ]);

    }

    setCategoryInput("");

  };

  // =========================
  // DELETE CATEGORY
  // =========================

  const deleteCategory = async (id) => {

    if (window.confirm("Delete category ?")) {

      await fs
        .collection("categories")
        .doc(id)
        .delete();

      setCategories(prev =>
        prev.filter(cat => cat.id !== id)
      );

    }

  };

  return (

    <div className="card border-0 shadow-sm p-4">

      <div className="d-flex justify-content-between align-items-center mb-4">

        <h3 className="fw-bold">
          Categories
        </h3>

      </div>

      {/* INPUT */}

      <div className="row mb-4">

        <div className="col-md-10">

          <input
            type="text"
            className="form-control"
            placeholder="Enter category..."
            value={categoryInput}
            onChange={(e) =>
              setCategoryInput(e.target.value)
            }
          />

        </div>

        <div className="col-md-2">

          <button
            className={`btn w-100 ${
              editCategory
                ? "btn-warning"
                : "btn-primary"
            }`}
            onClick={addCategory}
          >
            {editCategory ? "Update" : "Ajouter"}
          </button>

        </div>

      </div>

      {/* TABLE */}

      <div className="table-responsive">

        <table className="table table-hover align-middle">

          <thead className="table-light">

            <tr>
              <th>#</th>
              <th>Category Name</th>
              <th>Actions</th>
            </tr>

          </thead>

          <tbody>

            {categories.map((cat, index) => (

              <tr key={cat.id}>

                <td>{index + 1}</td>

                <td>
                  <span className="fw-semibold">
                    {cat.name}
                  </span>
                </td>

                <td
                  style={{
                    display: "flex",
                    gap: "10px"
                  }}
                >

                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => {

                      setEditCategory(cat);

                      setCategoryInput(cat.name);

                    }}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() =>
                      deleteCategory(cat.id)
                    }
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );

};

export default CategoriesPage;