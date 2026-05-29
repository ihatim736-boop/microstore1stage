import React from "react";

const Customers = () => {

  const customers = [
    { id: 1, name: "Universities & Research Centers", desc: "AI research collaborations and training programs", icon: "🎓" },
    { id: 2, name: "Technology Companies", desc: "IT infrastructure and hardware solutions", icon: "💻" },
    { id: 3, name: "Public Institutions", desc: "Digital transformation and IT equipment supply", icon: "🏛️" },
    { id: 4, name: "Startups & Innovation Labs", desc: "Support for AI projects and consulting services", icon: "🚀" }
  ];

  return (
    <section
      style={{
        background: "linear-gradient(135deg, #f5f7fa, #eef2f7)",
        padding: "80px 20px"
      }}
    >
      <div className="container">

        {/* Header */}
        <div className="text-center mb-5">
          <h2 className="fw-bold" style={{ fontSize: "2.2rem" }}>
            Trusted By Our Customers
          </h2>
          <p className="text-muted">
            Micro Store powered by MicroIntegrale supports <br />
            institutions, companies and innovators across Morocco.
          </p>
        </div>

        {/* Cards */}
        <div className="row g-4">
          {customers.map((item) => (
            <div key={item.id} className="col-md-6 col-lg-6">

              <div
                className="card h-100 border-0 shadow-sm text-center p-4 customer-card"
              >

                <div style={{ fontSize: "2.5rem" }}>{item.icon}</div>

                <h5 className="fw-bold mt-3">{item.name}</h5>

                <p className="text-muted small mt-2">
                  {item.desc}
                </p>

              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Hover style */}
      <style>
        {`
          .customer-card {
            transition: all 0.3s ease;
            border-radius: 16px;
          }

          .customer-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 10px 25px rgba(0,0,0,0.12);
          }
        `}
      </style>
    </section>
  );
};

export default Customers;