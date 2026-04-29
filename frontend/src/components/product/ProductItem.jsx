import React from "react";
import { Link } from "react-router-dom";
import { Rating } from "@smastrom/react-rating";
import "@smastrom/react-rating/style.css";

const ProductItem = ({ product, columnSize }) => {
  return (
    <div className={`col-sm-12 col-md-6 col-lg-${columnSize} my-3`}>
      <div className="card p-0 rounded shadow-sm border-0 h-100 product-card">
        <div className="product-image-container">
          <div className="antique-frame">
            <img
              className="product-image"
              src={
                product?.images[0]
                  ? product?.images[0]?.url
                  : "/images/default_product.png"
              }
              alt={product?.name}
            />
          </div>
        </div>
        <div className="product-content">
          <div
            style={{
              background: "var(--primary-color)",
              borderLeft: "5px solid var(--vintage-gold)",
              padding: "10px 12px",
              marginBottom: "15px",
              position: "relative",
              top: "-10px",
              marginLeft: "-5px",
              marginRight: "-5px",
              boxShadow: "0 3px 6px rgba(0,0,0,0.1)",
            }}
          >
            <h5
              className="product-title"
              style={{
                margin: 0,
                color: "white",
                fontFamily: "var(--heading-font)",
                fontSize: "clamp(1rem, 4vw, 1.2rem)",
                letterSpacing: "0.5px",
                fontWeight: "600",
                textTransform: "uppercase",
                lineHeight: "1.3",
              }}
            >
              <Link to={`/product/${product?._id}`} style={{ color: "white" }}>
                {product?.name}
              </Link>
            </h5>
            <div
              className="product-id"
              style={{ fontSize: "0.7rem", color: "#aaa", marginTop: "2px" }}
            >
              Produs # {product?._id.substring(0, 8)}...
            </div>
          </div>

          <div className="d-flex align-items-center mb-3 ps-2">
            <Rating
              style={{ maxWidth: 100 }}
              value={product?.ratings}
              readOnly
              transition="zoom"
              halfFillMode="svg"
            />
            <span
              className="pt-1 ps-2"
              style={{ fontSize: "0.85rem", color: "#aaa" }}
            >
              ({product?.numOfReviews})
            </span>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              marginBottom: "15px",
              backgroundColor: "white",
              padding: "10px",
              borderRadius: "5px",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <p
                className="product-price"
                style={{
                  margin: 0,
                  color: "#ee5253",
                  fontSize: "clamp(1.5rem, 6vw, 1.8rem)",
                  fontWeight: "bold",
                  fontFamily: "var(--special-font)",
                  lineHeight: "1",
                }}
              >
                {product?.price} RON
              </p>
              <div
                className="product-status"
                style={{
                  color: "#4CAF50",
                  fontSize: "0.9rem",
                  fontWeight: "500",
                }}
              >
                În stoc
              </div>
            </div>
          </div>

          <Link
            to={`/product/${product?._id}`}
            className="btn product-btn"
            style={{
              width: "100%",
              background: "var(--primary-color)",
              color: "white",
              border: "none",
              padding: "clamp(8px, 3vw, 10px)",
              borderRadius: "4px",
              fontFamily: "var(--heading-font)",
              textTransform: "uppercase",
              fontSize: "clamp(0.8rem, 3.5vw, 0.9rem)",
              letterSpacing: "1px",
              fontWeight: "600",
            }}
          >
            <i className="fas fa-eye me-2"></i> Vezi Detalii
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductItem;
