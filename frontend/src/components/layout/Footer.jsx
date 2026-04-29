import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer
      className="py-4 mt-5"
      style={{ backgroundColor: "var(--primary-color)", color: "white" }}
    >
      <div className="container">
        <div className="row">
          <div className="col-12 col-md-4 mb-3 mb-md-0">
            <h5
              style={{
                fontFamily: "var(--heading-font)",
                letterSpacing: "1px",
              }}
            >
              Familia Caras Antichități
            </h5>
            <p
              className="mt-2"
              style={{ fontFamily: "var(--body-font)", fontSize: "1.1rem" }}
            >
              Colecționăm și oferim obiecte rare și de colecție din toate
              epocile.
            </p>
          </div>
          <div className="col-12 col-md-4 mb-3 mb-md-0">
            <h5
              style={{
                fontFamily: "var(--heading-font)",
                letterSpacing: "1px",
              }}
            >
              Link-uri Rapide
            </h5>
            <ul
              className="list-unstyled"
              style={{ fontFamily: "var(--body-font)", fontSize: "1.1rem" }}
            >
              <li>
                <Link to="/" className="text-white">
                  Colecția Noastră
                </Link>
              </li>
              <li>
                <Link to="/cart" className="text-white">
                  Coșul Meu
                </Link>
              </li>
              <li>
                <Link to="/me/profile" className="text-white">
                  Contul Meu
                </Link>
              </li>
            </ul>
          </div>
          <div className="col-12 col-md-4">
            <h5
              style={{
                fontFamily: "var(--heading-font)",
                letterSpacing: "1px",
              }}
            >
              Contact
            </h5>
            <p style={{ fontFamily: "var(--body-font)", fontSize: "1.1rem" }}>
              <i className="fa fa-envelope me-2"></i> contact@familiacaras.ro
            </p>
            <p style={{ fontFamily: "var(--body-font)", fontSize: "1.1rem" }}>
              <i className="fa fa-phone me-2"></i> +40 123 456 789
            </p>
          </div>
        </div>
        <hr
          className="mt-4"
          style={{ backgroundColor: "var(--light-color)" }}
        />
        <p
          className="text-center mt-4 mb-0"
          style={{ fontFamily: "var(--heading-font)", letterSpacing: "0.5px" }}
        >
          Familia Caras Antichități - 2023, Toate Drepturile Rezervate
        </p>
      </div>
    </footer>
  );
};

export default Footer;
