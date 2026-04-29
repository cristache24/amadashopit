import React, { useEffect, useState } from "react";
import { useGetProductDetailsQuery } from "../../redux/api/productsApi";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import Loader from "../layout/Loader";
import { Rating } from "@smastrom/react-rating";
import { useDispatch, useSelector } from "react-redux";
import { setCartItems } from "../../redux/features/cartSlice";
import MetaData from "../layout/MetaData";
import NewReview from "../reviews/NewReview";
import ListReviews from "../reviews/ListReviews";

const ProductDetail = () => {
  const params = useParams();
  const dispatch = useDispatch();

  const [quantity, setQuantity] = useState(1);
  const [activeImg, setActiveImg] = useState("");
  const { data, isLoading, error, isError } = useGetProductDetailsQuery(
    params?.id
  );
  const product = data?.product;

  const { isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    setActiveImg(
      product?.images[0]
        ? product?.images[0]?.url
        : "/images/default_product.png"
    );
  }, [product]);

  useEffect(() => {
    if (isError) {
      toast.error(error?.data?.message);
    }
  }, [isError]);

  const increaseQty = () => {
    const count = document.querySelector(".count");

    if (count.valueAsNumber >= product.stock) return;
    const qty = count.valueAsNumber + 1;
    setQuantity(qty);
  };

  const decreaseQty = () => {
    const count = document.querySelector(".count");

    if (count.valueAsNumber <= 1) return;
    const qty = count.valueAsNumber - 1;
    setQuantity(qty);
  };
  const setItemToCart = () => {
    const cartItem = {
      product: product?._id,
      name: product?.name,
      price: product?.price,
      image: product?.images[0]?.url,
      stock: product?.stock,
      quantity,
    };
    dispatch(setCartItems(cartItem));
    toast.success("Produs adăugat în coș");
  };

  if (isLoading) return <Loader />;
  return (
    <>
      <MetaData title={product?.name} />

      <div className="container py-4">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-5 mb-4 mb-lg-0">
            <div className="product-image-main">
              <div
                className="antique-frame-large"
                style={{
                  boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                  border: "2px solid var(--vintage-gold)",
                  borderRadius: "4px",
                  overflow: "hidden",
                }}
              >
                <img
                  className="d-block w-100"
                  src={activeImg}
                  alt={product?.name}
                  style={{
                    objectFit: "cover",
                    aspectRatio: "1/1",
                    maxHeight: "450px",
                  }}
                />
              </div>

              <div className="row mt-4 justify-content-center">
                {product?.images?.map((img, index) => (
                  <div className="col-3 col-md-2 mb-3" key={index}>
                    <div
                      className={`thumbnail-frame`}
                      style={{
                        cursor: "pointer",
                        border:
                          img.url === activeImg
                            ? "2px solid var(--vintage-gold)"
                            : "2px solid rgba(255,255,255,0.1)",
                        borderRadius: "4px",
                        overflow: "hidden",
                        transition: "all 0.3s ease",
                      }}
                      onClick={() => setActiveImg(img.url)}
                    >
                      <img
                        className="d-block w-100"
                        src={img?.url}
                        alt={img?.url}
                        style={{ aspectRatio: "1/1", objectFit: "cover" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-7">
            <div
              className="product-details rounded"
              style={{
                background: "white",
                border: "1px solid var(--vintage-gold)",
                color: "var(--text-color)",
                overflow: "hidden",
                boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
              }}
            >
              {/* Header cu titlu */}
              <div
                className="product-header p-4"
                style={{
                  borderBottom: "1px solid var(--vintage-gold)",
                  color: "white",
                }}
              >
                <h2
                  className="product-name"
                  style={{
                    color: "white",
                    fontFamily: "var(--heading-font)",
                    fontSize: "clamp(1.5rem, 4vw, 2rem)",
                    margin: 0,
                    textTransform: "uppercase",
                    letterSpacing: "1.5px",
                    textShadow: "1px 1px 3px rgba(0,0,0,0.3)",
                    lineHeight: "1.3",
                  }}
                >
                  {product?.name}
                </h2>

                <div className="d-flex align-items-center mt-2">
                  <Rating
                    style={{ maxWidth: 100 }}
                    value={product?.ratings}
                    readOnly
                    transition="zoom"
                    halfFillMode="svg"
                  />
                  <span
                    className="ms-2"
                    style={{ color: "#aaa", fontSize: "0.9rem" }}
                  >
                    ({product?.numOfReviews} Recenzii)
                  </span>
                </div>

                <p
                  className="product-id mt-2 mb-0"
                  style={{
                    fontSize: "0.85rem",
                    color: "#aaa",
                  }}
                >
                  Produs # {product?._id.substring(0, 12)}...
                </p>
              </div>

              {/* Conținut */}
              <div className="p-4">
                {/* Preț și stoc */}
                <div
                  className="product-price-section mb-4"
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "10px",
                    padding: "15px 20px",
                    borderRadius: "6px",
                    border: "1px solid var(--vintage-gold)",
                    background: "rgba(255, 255, 255, 0.5)",
                  }}
                >
                  <p
                    id="product_price"
                    style={{
                      color: "#ee5253",
                      fontFamily: "var(--special-font)",
                      fontSize: "clamp(2rem, 6vw, 3.2rem)",
                      fontWeight: "700",
                      margin: 0,
                      textShadow: "1px 1px 2px rgba(0,0,0,0.1)",
                      lineHeight: "1",
                    }}
                  >
                    {product?.price} RON
                  </p>
                  <div
                    style={{
                      background: product?.stock > 0 ? "#daa520" : "#cc0000",
                      color: product?.stock > 0 ? "#0d2342" : "white",
                      padding: "8px 15px",
                      borderRadius: "5px",
                      fontWeight: "bold",
                      fontSize: "1rem",
                      fontFamily: "var(--heading-font)",
                      textTransform: "uppercase",
                      letterSpacing: "1px",
                      boxShadow: "0 3px 6px rgba(0,0,0,0.1)",
                    }}
                  >
                    <span>
                      {product?.stock > 0 ? "În stoc" : "Stoc epuizat"}
                    </span>
                  </div>
                </div>

                {/* Cantitate și buton adăugare în coș */}
                <div className="mb-4">
                  <div
                    className="mb-3 p-4"
                    style={{
                      borderRadius: "6px",
                      border: "1px solid var(--vintage-gold)",
                      background: "rgba(255, 255, 255, 0.5)",
                    }}
                  >
                    <label
                      className="mb-2"
                      style={{
                        fontSize: "1rem",
                        color: "var(--text-color)",
                        display: "block",
                        fontFamily: "var(--heading-font)",
                        fontWeight: "600",
                      }}
                    >
                      Selectează cantitatea:
                    </label>
                    <div className="d-flex align-items-center">
                      <button
                        className="btn"
                        onClick={decreaseQty}
                        style={{
                          background: "var(--primary-color)",
                          color: "white",
                          width: "40px",
                          height: "40px",
                          borderRadius: "4px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "1.2rem",
                          border: "1px solid var(--vintage-gold)",
                          fontWeight: "bold",
                        }}
                      >
                        -
                      </button>
                      <input
                        type="number"
                        className="form-control count d-inline mx-3"
                        value={quantity}
                        readOnly
                        style={{
                          maxWidth: "60px",
                          textAlign: "center",
                          height: "40px",
                          borderRadius: "4px",
                          background: "white",
                          color: "var(--text-color)",
                          border: "1px solid var(--vintage-gold)",
                          fontWeight: "bold",
                          fontSize: "1.1rem",
                        }}
                      />
                      <button
                        className="btn"
                        onClick={increaseQty}
                        style={{
                          background: "var(--primary-color)",
                          color: "white",
                          width: "40px",
                          height: "40px",
                          borderRadius: "4px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "1.2rem",
                          border: "1px solid var(--vintage-gold)",
                          fontWeight: "bold",
                        }}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    id="cart_btn"
                    className="btn w-100 py-3"
                    disabled={product.stock <= 0}
                    onClick={setItemToCart}
                    style={{
                      background: "var(--vintage-gold)",
                      color: "white",
                      fontWeight: "700",
                      fontSize: "1.2rem",
                      textTransform: "uppercase",
                      letterSpacing: "1px",
                      borderRadius: "4px",
                      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                      transition: "all 0.3s ease",
                      border: "none",
                      fontFamily: "var(--heading-font)",
                    }}
                  >
                    <i className="fa fa-shopping-cart me-2"></i>
                    Adaugă în coș
                  </button>
                </div>

                {/* Secțiunea de descriere */}
                <div className="mb-4">
                  <div
                    style={{
                      padding: "20px",
                      borderRadius: "6px",
                      border: "1px solid var(--vintage-gold)",
                      background: "rgba(255, 255, 255, 0.5)",
                    }}
                  >
                    <h4
                      style={{
                        margin: "0 0 15px 0",
                        color: "var(--primary-color)",
                        fontFamily: "var(--heading-font)",
                        fontSize: "1.3rem",
                        letterSpacing: "1px",
                        textTransform: "uppercase",
                        borderBottom: "1px solid var(--vintage-gold)",
                        paddingBottom: "10px",
                        fontWeight: "700",
                      }}
                    >
                      DESCRIERE:
                    </h4>
                    <p
                      style={{
                        fontFamily: "var(--body-font)",
                        fontSize: "1.1rem",
                        lineHeight: "1.7",
                        color: "var(--text-color)",
                        margin: 0,
                      }}
                    >
                      {product?.description}
                    </p>
                  </div>
                </div>

                {/* Informații vânzător */}
                <div
                  className="seller-section mb-4"
                  style={{
                    padding: "15px 20px",
                    borderRadius: "6px",
                    border: "1px solid var(--vintage-gold)",
                    background: "rgba(255, 255, 255, 0.5)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <i
                      className="fas fa-store"
                      style={{
                        color: "var(--primary-color)",
                        fontSize: "1.3rem",
                      }}
                    ></i>
                    <div>
                      <p
                        style={{
                          margin: 0,
                          fontSize: "0.9rem",
                          color: "var(--text-color)",
                          fontWeight: "500",
                        }}
                      >
                        Vândut de:
                      </p>
                      <strong
                        style={{
                          color: "var(--primary-color)",
                          fontSize: "1.1rem",
                          fontFamily: "var(--heading-font)",
                        }}
                      >
                        {product?.seller}
                      </strong>
                    </div>
                  </div>
                </div>

                {/* Secțiunea de recenzii */}
                <div>
                  {isAuthenticated ? (
                    <NewReview productId={product?._id} />
                  ) : (
                    <div
                      className="alert p-3 text-center"
                      style={{
                        background: "var(--primary-color)",
                        borderRadius: "6px",
                        border: "1px solid var(--vintage-gold)",
                        color: "white",
                      }}
                    >
                      <i className="fas fa-info-circle me-2"></i>
                      Conectează-te pentru a lăsa o recenzie.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Lista de recenzii */}
        {product?.reviews?.length > 0 && (
          <div className="row mt-5">
            <div className="col-12">
              <div
                className="reviews-section p-4"
                style={{
                  background: "var(--primary-color)",
                  border: "1px solid var(--vintage-gold)",
                  borderRadius: "6px",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                }}
              >
                <h3
                  className="mb-4"
                  style={{
                    color: "var(--vintage-gold)",
                    fontFamily: "var(--heading-font)",
                    fontSize: "1.5rem",
                    borderBottom: "1px solid var(--vintage-gold)",
                    paddingBottom: "10px",
                  }}
                >
                  Recenzii ale clienților ({product?.reviews?.length})
                </h3>
                <ListReviews reviews={product?.reviews} />
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default ProductDetail;
