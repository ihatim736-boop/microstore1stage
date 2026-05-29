import React from "react";

const sponsors = [
  // Solutions Cloud & Software

  { name: "Google Cloud", imgUrl: "https://cdn.worldvectorlogo.com/logos/google-cloud-1.svg" },
  { name: "AWS", imgUrl: "https://cdn.worldvectorlogo.com/logos/amazon-web-services-2.svg" },
  { name: "SAP", imgUrl: "https://cdn.worldvectorlogo.com/logos/sap-3.svg" },
  { name: "Oracle", imgUrl: "https://cdn.worldvectorlogo.com/logos/oracle-6.svg" },
  
  // Hardware & Réseaux
  { name: "Dell", imgUrl: "https://cdn.worldvectorlogo.com/logos/dell-2.svg" },
  { name: "HP", imgUrl: "https://cdn.worldvectorlogo.com/logos/hp-hewlett-packard.svg" },
  { name: "Lenovo", imgUrl: "https://cdn.worldvectorlogo.com/logos/lenovo-2.svg" },
  { name: "Cisco", imgUrl: "https://cdn.worldvectorlogo.com/logos/cisco-2.svg" },
];
const SponsorsSection = () => {
  return (
    <section className="py-4 bg-light" style={{ margin: "30px auto ", }}>
      <div className="container text-center">
        <h2 className="mb-4" style={{ color: "#ff9800" }}>Our Sponsors</h2>
        <div className="row justify-content-center align-items-center">
          {sponsors.map((sponsor, index) => (
            <div key={index} className="col-4 col-sm-6 col-md-3 mb-3">
              <img
                src={sponsor.imgUrl}
                alt={sponsor.name}
                className="img-fluid"
                style={{ maxHeight: "60px" }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SponsorsSection;



