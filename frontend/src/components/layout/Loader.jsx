import React from "react";

const Loader = () => {
  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ height: "60vh" }}
    >
      <div className="loader"></div>
      <p className="ms-3 fw-bold" style={{ color: "var(--primary-color)" }}>
        Se încarcă...
      </p>
    </div>
  );
};

export default Loader;
