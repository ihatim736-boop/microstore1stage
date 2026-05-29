import React, { useEffect, useState } from "react";
import { fs, auth } from "./Config";
import { useNavigate } from "react-router-dom";
import Products from "./Products";
import CategoriesPage from "./CategoriesPage";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts";

const AdminDashboard = () => {

  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [activeTab, setActiveTab] = useState("dashboard");

  const [showForm, setShowForm] = useState(false);

  const [editUser, setEditUser] = useState(null);

  const [viewUser, setViewUser] = useState(null);

  const [stats, setStats] = useState({
    users: 0,
    orders: 0,
    revenue: 0,
    pending: 0
  });

  const [chartData, setChartData] = useState([]);

  const [form, setForm] = useState({
    FullName: "",
    Email: "",
    role: "user"
  });

  const COLORS = ["#0d6efd", "#198754", "#ffc107", "#dc3545"];

  const pieData = [
    { name: "Users", value: stats.users },
    { name: "Orders", value: stats.orders },
    { name: "Revenue", value: stats.revenue },
    { name: "Pending", value: stats.pending }
  ];

  const statusData = [
    { name: "Pending", value: stats.pending },

    {
      name: "Accepted",
      value: users.reduce(
        (acc, u) =>
          acc +
          (u.orders || []).filter(o => o.status === "accepted").length,
        0
      )
    },

    {
      name: "Cancelled",
      value: users.reduce(
        (acc, u) =>
          acc +
          (u.orders || []).filter(o => o.status === "cancelled").length,
        0
      )
    },

    {
      name: "Delivered",
      value: users.reduce(
        (acc, u) =>
          acc +
          (u.orders || []).filter(o => o.status === "delivered").length,
        0
      )
    }
  ];

  // =========================
  // ADMIN CHECK
  // =========================

  useEffect(() => {

    const checkAdmin = async () => {

      const uid = auth.currentUser?.uid;

      if (!uid) return navigate("/login");

      const doc = await fs.collection("users").doc(uid).get();

      if (doc.data()?.role !== "admin") {
        navigate("/");
      }

    };

    checkAdmin();

  }, [navigate]);

  // =========================
  // FETCH DATA
  // =========================

  useEffect(() => {

    const fetchData = async () => {

      const usersSnap = await fs.collection("users").get();

      const ordersSnap = await fs.collection("orders").get();

      const usersData = usersSnap.docs.map(d => ({
        id: d.id,
        ...d.data()
      }));

      const ordersData = ordersSnap.docs.map(d => ({
        id: d.id,
        ...d.data()
      }));

      const merged = usersData.map(u => ({
        ...u,
        orders: ordersData.filter(o => o.userId === u.id)
      }));

      setUsers(merged);

      setStats({
        users: usersData.length,
        orders: ordersData.length,
        revenue: ordersData.reduce((a, b) => a + (b.total || 0), 0),
        pending: ordersData.filter(o => o.status === "pending").length
      });

      const map = {};

      ordersData.forEach(o => {

        const d = new Date(o.date?.toDate?.() || o.date);

        const key = d.toLocaleDateString("fr-FR", {
          day: "2-digit",
          month: "short"
        });

        if (!map[key]) {
          map[key] = {
            date: key,
            revenue: 0
          };
        }

        map[key].revenue += o.total || 0;

      });

      setChartData(Object.values(map));

      setLoading(false);

    };

    fetchData();

  }, []);

  // =========================
  // SAVE USER
  // =========================

  const handleSave = async () => {

    if (!form.FullName || !form.Email) return;

    if (editUser) {

      await fs.collection("users").doc(editUser.id).update(form);

      setUsers(prev =>
        prev.map(u =>
          u.id === editUser.id
            ? { ...u, ...form }
            : u
        )
      );

    } else {

      const docRef = await fs.collection("users").add(form);

      setUsers(prev => [
        ...prev,
        {
          id: docRef.id,
          ...form,
          orders: []
        }
      ]);

    }

    setShowForm(false);

    setEditUser(null);

    setForm({
      FullName: "",
      Email: "",
      role: "user"
    });

  };

  // =========================
  // DELETE USER
  // =========================

  const deleteUser = async (id) => {

    if (window.confirm("Delete user ?")) {

      await fs.collection("users").doc(id).delete();

      setUsers(prev =>
        prev.filter(u => u.id !== id)
      );

    }

  };

  // =========================
  // UPDATE ORDERS
  // =========================

  const updateAllOrders = async (userId, status) => {

    const userOrders =
      users.find(u => u.id === userId)?.orders || [];

    const batch = fs.batch();

    userOrders.forEach(order => {

      const ref = fs.collection("orders").doc(order.id);

      batch.update(ref, { status });

    });

    await batch.commit();

    setUsers(prev =>
      prev.map(u =>
        u.id === userId
          ? {
              ...u,
              orders: u.orders.map(o => ({
                ...o,
                status
              }))
            }
          : u
      )
    );

  };

  if (loading) {
    return (
      <div className="text-center mt-5">
        Loading...
      </div>
    );
  }

  return (

    <div className="d-flex">

      {/* SIDEBAR */}

      <div
        className="bg-dark text-white p-4 shadow"
        style={{
          width: "260px",
          minHeight: "100vh"
        }}
      >

        <h3 className="fw-bold mb-5 text-primary text-center">
          ADMIN
          <span className="text-white"> PANEL</span>
        </h3>

        <nav className="nav flex-column gap-2">

          <button
            className={`nav-link border-0 text-start rounded px-3 py-2 ${
              activeTab === "dashboard"
                ? "bg-primary text-white"
                : "text-secondary"
            }`}
            onClick={() => setActiveTab("dashboard")}
          >
            <i className="bi bi-speedometer2 me-2"></i>
            Dashboard
          </button>

          <button
            className={`nav-link border-0 text-start rounded px-3 py-2 ${
              activeTab === "users"
                ? "bg-primary text-white"
                : "text-secondary"
            }`}
            onClick={() => setActiveTab("users")}
          >
            <i className="bi bi-people me-2"></i>
            Users
          </button>

          <button
            className={`nav-link border-0 text-start rounded px-3 py-2 ${
              activeTab === "charts"
                ? "bg-primary text-white"
                : "text-secondary"
            }`}
            onClick={() => setActiveTab("charts")}
          >
            <i className="bi bi-graph-up me-2"></i>
            Analytics
          </button>

          <button
            className={`nav-link border-0 text-start rounded px-3 py-2 ${
              activeTab === "categories"
                ? "bg-primary text-white"
                : "text-secondary"
            }`}
            onClick={() => setActiveTab("CategoriesPage")}
          >
            <i className="bi bi-tags me-2"></i>
            Categories
          </button>

          <button
            className={`nav-link border-0 text-start rounded px-3 py-2 ${
              activeTab === "products"
                ? "bg-primary text-white"
                : "text-secondary"
            }`}
            onClick={() => setActiveTab("products")}
          >
            <i className="bi bi-box-seam me-2"></i>
            Products
          </button>

        </nav>

      </div>

     {/* --- MAIN CONTENT --- */}
      <div className="flex-grow-1 p-5 overflow-auto">
        
        {activeTab === "dashboard" && (
          <>
            <div className="d-flex justify-content-between align-items-center mb-4">
               <h2 className="fw-bold">Aperçu Général</h2>
            </div>

            <div className="row g-4 mb-5">
              {[
                { label: "Total Users", val: stats.users, icon: "people", color: "blue" },
                { label: "Total Orders", val: stats.orders, icon: "cart-check", color: "orange" },
                { label: "Revenue", val: `$${stats.revenue.toLocaleString()}`, icon: "cash-stack", color: "green" },
                { label: "Pending", val: stats.pending, icon: "clock-history", color: "red" }
              ].map((item, idx) => (
                <div className="col-md-3" key={idx}>
                  <div className="card border-0 shadow-sm p-3 h-100">
                    <div className="d-flex align-items-center">
                      <div className={`p-3 rounded bg-${item.color} bg-opacity-10 text-${item.color} me-3`}>
                        <i className={`bi bi-${item.icon} fs-4`}></i>
                      </div>
                      <div>
                        <h4 className="fw-bold mb-0">{item.val}</h4>
                        <small className="text-muted">{item.label}</small>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="card border-0 shadow-sm p-4">
                <h5 className="mb-4 fw-bold">Recent Activity</h5>
                <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={chartData}>
                        <defs>
                            <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#0d6efd" stopOpacity={0.1}/>
                                <stop offset="95%" stopColor="#0d6efd" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="date" axisLine={false} tickLine={false} />
                        <YAxis axisLine={false} tickLine={false} />
                        <Tooltip />
                        <Area type="monotone" dataKey="revenue" stroke="#0d6efd" fillOpacity={1} fill="url(#colorRev)" strokeWidth={3} />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
          </>
        )}

        {activeTab === "users" && (
          <div className="card border-0 shadow-sm p-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3 className="fw-bold">Liste des Utilisateurs</h3>
                <button className="btn btn-primary" onClick={() => { setShowForm(true); setEditUser(null); }}>
                    <i className="bi bi-plus-lg me-2"></i> Nouveau User
                </button>
               
            </div>

            {showForm && (
              <div className="bg-light p-4 rounded mb-4 border">
                <div className="row g-3">
                    <div className="col-md-4">
                        <input className="form-control" placeholder="Nom complet" value={form.FullName} onChange={e => setForm({ ...form, FullName: e.target.value })} />
                    </div>
                    <div className="col-md-4">
                        <input className="form-control" placeholder="Email" value={form.Email} onChange={e => setForm({ ...form, Email: e.target.value })} />
                    </div>
                    <div className="col-md-2">
                        <select className="form-select" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}>
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>
                    <div className="col-md-2">
                        <button className="btn btn-success w-100" onClick={handleSave}>Enregistrer</button>
                    </div>
                </div>
              </div>
            )}

        {/* 👁 VIEW USER*/ }
      {viewUser && (
        <div className="card p-3 mt-3">

          <div style={{ display: "flex", gap: "20px" }}>

            <img
              src={viewUser.orders?.[0]?.products?.[0]?.img || "https://via.placeholder.com/120"}
              style={{
                width: 120,
                height: 120,
                objectFit: "cover",
                borderRadius: 10
              }}
              alt=""
            />

            <div>
              <h4>{viewUser.FullName}</h4>
              <p>{viewUser.Email}</p>
              <p>Role: {viewUser.role}</p>
              <p>Orders: {viewUser.orders?.length || 0}</p>

              <button className="btn btn-dark" onClick={() => setViewUser(null)}>
                Close
              </button>
            </div>

          </div>
        </div>
      )}
  <div className="table-responsive">
  <table className="table table-hover align-middle">

    <thead className="table-light">
      <tr>
        <th>Name</th>
        <th>Email</th>
        <th>Role</th>
        <th>Commandes</th>
        <th>Statut</th>
        <th>Actions</th>
      </tr>
    </thead>

    <tbody>
      {users.map(u => {
        const orders = u.orders || [];

        let status = "No Orders";

        if (orders.length > 0) {
          const hasPending = orders.some(o => o.status === "pending");
          const hasCancelled = orders.some(o => o.status === "cancelled");
          const hasAccepted = orders.some(o => o.status === "accepted");
          const allDelivered = orders.every(o => o.status === "delivered");

          if (hasPending) status = "Pending";
          else if (hasCancelled) status = "Cancelled";
          else if (allDelivered) status = "Delivered";
          else if (hasAccepted) status = "Accepted";
        }

        return (
          <tr key={u.id}>
            <td>{u.FullName}</td>
            <td>{u.Email}</td>
             <td><span className={`badge ${u.role === 'admin' ? 'bg-danger' : 'bg-info text-dark'}`}>{u.role}</span></td>
              <td><span className="fw-bold">{u.orders?.length || 0}</span> items</td>
        
           <td>{status}</td>

            <td style={{ display: "flex", gap: "5px", flexWrap: "wrap" }}>
              <button className="btn btn-info btn-sm" onClick={() => setViewUser(u)}>View</button>

              <button className="btn btn-secondary btn-sm" onClick={() => {
                setEditUser(u);
                setForm(u);
                setShowForm(true);
              }}>
                Edit
              </button>

              <button className="btn btn-danger btn-sm" onClick={() => deleteUser(u.id)}>
                Delete
              </button>

              <button className="btn btn-success btn-sm" onClick={() => updateAllOrders(u.id, "accepted")}>
                Accept
              </button>

              <button className="btn btn-warning btn-sm" onClick={() => updateAllOrders(u.id, "cancelled")}>
                Cancel
              </button>

              <button className="btn btn-dark btn-sm" onClick={() => updateAllOrders(u.id, "delivered")}>
                Deliver
              </button>
            </td>
          </tr>
        );
      })}
    </tbody>

  </table>
</div>

        </div>
        )
        }
        {/* ANALYTICS */}
        {activeTab === "charts" && (
          <div>
            <h2>Analytics</h2>

            <div className="row">

              <div className="col-md-8">
                <div className="card p-3">
                  <h5>Revenue Trend</h5>

                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={chartData}>
                      <CartesianGrid />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip />
                      <Line dataKey="revenue" stroke="#0d6efd" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="col-md-4">
                <div className="card p-3">
                  <h5>Overview</h5>

                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie data={pieData} dataKey="value" outerRadius={90} label>
                        {pieData.map((_, i) => (
                          <Cell key={i} fill={COLORS[i % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>

                </div>
              </div>

            </div>

            <div className="card p-3 mt-4">
              <h5>Orders Status</h5>

              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={statusData}>
                  <CartesianGrid />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#198754" />
                </BarChart>
              </ResponsiveContainer>

            </div>
          </div>
        )}
        {activeTab === "products" && <Products />}

{activeTab === "CategoriesPage" && <CategoriesPage />}

      </div>
    </div>
  );
};


export default AdminDashboard;
