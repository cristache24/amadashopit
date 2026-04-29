import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";

import Loader from "../layout/Loader";
import { toast } from "react-hot-toast";
import MetaData from "../layout/MetaData";
import { useOrderDetailsQuery } from "../../redux/api/orderApi";

const OrderDetails = () => {
  const params = useParams();
  const { data, isLoading, error } = useOrderDetailsQuery(params?.id);
  const order = data?.order || {};

  const {
    shippingInfo,
    orderItems,
    paymentInfo,
    user = {},
    totalAmount,
    orderStatus,
  } = order;

  const isPaid = paymentInfo?.status === "paid" ? true : false;

  useEffect(() => {
    if (error) {
      toast.error(error?.data?.message);
    }
  }, [error]);

  if (isLoading) return <Loader />;

  return (
    <>
      <MetaData title={"Detalii Comandă"} />
      <div className="row d-flex justify-content-center">
        <div className="col-12 col-lg-9 mt-5 order-details">
          <div
            className="d-flex justify-content-between align-items-center mb-4"
            style={{
              borderBottom: "2px solid var(--vintage-gold)",
              paddingBottom: "10px",
            }}
          >
            <h3
              className="mt-5 mb-4"
              style={{
                color: "var(--vintage-darkbrown)",
                fontFamily: "var(--heading-font)",
                fontWeight: "600",
              }}
            >
              Detaliile Comenzii Tale
            </h3>
            <a
              className="btn btn-success"
              href={`/invoice/order/${order?._id}`}
              style={{
                borderRadius: "20px",
                padding: "8px 20px",
              }}
            >
              <i className="fa fa-print me-2"></i> Factură
            </a>
          </div>
          <div
            className="order-card shadow-sm p-4 mb-4"
            style={{
              background:
                "linear-gradient(to bottom, var(--vintage-cream), white)",
              border: "1px solid rgba(217, 178, 111, 0.3)",
              borderRadius: "8px",
            }}
          >
            <table className="table table-striped table-bordered">
              <tbody>
                <tr>
                  <th scope="row">ID</th>
                  <td>{order?._id}</td>
                </tr>
                <tr>
                  <th scope="row">Status</th>
                  <td
                    className={
                      String(orderStatus).includes("Delivered")
                        ? "greenColor"
                        : "redColor"
                    }
                  >
                    <b>{orderStatus}</b>
                  </td>
                </tr>
                <tr>
                  <th scope="row">Data</th>
                  <td>{new Date(order?.createdAt).toLocaleString("ro-RO")}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3
            className="mt-5 mb-4"
            style={{
              color: "var(--vintage-darkbrown)",
              fontFamily: "var(--heading-font)",
              fontWeight: "600",
              position: "relative",
              display: "inline-block",
              paddingBottom: "5px",
            }}
          >
            Informații Livrare
            <span
              style={{
                position: "absolute",
                height: "2px",
                width: "60px",
                background: "var(--vintage-gold)",
                bottom: "0",
                left: "0",
                borderRadius: "2px",
              }}
            ></span>
          </h3>
          <div
            className="order-card shadow-sm p-4 mb-4"
            style={{
              background:
                "linear-gradient(to bottom, var(--vintage-cream), white)",
              border: "1px solid rgba(217, 178, 111, 0.3)",
              borderRadius: "8px",
            }}
          >
            <table className="table table-striped table-bordered">
              <tbody>
                <tr>
                  <th scope="row">Nume</th>
                  <td>{user.name}</td>
                </tr>
                <tr>
                  <th scope="row">Telefon</th>
                  <td>{shippingInfo?.phoneNo}</td>
                </tr>
                <tr>
                  <th scope="row">Adresă</th>
                  <td>
                    {shippingInfo?.address}, {shippingInfo?.city},{" "}
                    {shippingInfo?.zipCode}, {shippingInfo?.country}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3
            className="mt-5 mb-4"
            style={{
              color: "var(--vintage-darkbrown)",
              fontFamily: "var(--heading-font)",
              fontWeight: "600",
              position: "relative",
              display: "inline-block",
              paddingBottom: "5px",
            }}
          >
            Informații Plată
            <span
              style={{
                position: "absolute",
                height: "2px",
                width: "60px",
                background: "var(--vintage-gold)",
                bottom: "0",
                left: "0",
                borderRadius: "2px",
              }}
            ></span>
          </h3>
          <div
            className="order-card shadow-sm p-4 mb-4"
            style={{
              background:
                "linear-gradient(to bottom, var(--vintage-cream), white)",
              border: "1px solid rgba(217, 178, 111, 0.3)",
              borderRadius: "8px",
            }}
          >
            <table className="table table-striped table-bordered">
              <tbody>
                <tr>
                  <th scope="row">Status</th>
                  <td className={isPaid ? "greenColor" : "redColor"}>
                    <b>{paymentInfo?.status}</b>
                  </td>
                </tr>
                <tr>
                  <th scope="row">Metodă</th>
                  <td>{order?.paymentMethod}</td>
                </tr>
                <tr>
                  <th scope="row">ID Stripe</th>
                  <td>{paymentInfo?.id || "N/A"}</td>
                </tr>
                <tr>
                  <th scope="row">Sumă Plătită</th>
                  <td>
                    <span
                      style={{ color: "var(--vintage-red)", fontWeight: "600" }}
                    >
                      {totalAmount} RON
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3
            className="mt-5 my-4"
            style={{
              color: "var(--vintage-darkbrown)",
              fontFamily: "var(--heading-font)",
              fontWeight: "600",
              position: "relative",
              display: "inline-block",
              paddingBottom: "5px",
            }}
          >
            Produse Comandate
            <span
              style={{
                position: "absolute",
                height: "2px",
                width: "60px",
                background: "var(--vintage-gold)",
                bottom: "0",
                left: "0",
                borderRadius: "2px",
              }}
            ></span>
          </h3>

          <hr />
          <div
            className="order-card shadow-sm p-4 mb-4"
            style={{
              background:
                "linear-gradient(to bottom, var(--vintage-cream), white)",
              border: "1px solid rgba(217, 178, 111, 0.3)",
              borderRadius: "8px",
            }}
          >
            <div className="cart-item my-1">
              {orderItems?.map((item, index) => (
                <div className="row my-5" key={index}>
                  <div className="col-4 col-lg-2">
                    <img
                      src={item?.image}
                      alt={item?.name}
                      height="45"
                      width="65"
                    />
                  </div>

                  <div className="col-5 col-lg-5">
                    <Link
                      to={`/product/${item?.product}`}
                      style={{
                        color: "var(--vintage-darkbrown)",
                        fontFamily: "var(--heading-font)",
                        fontWeight: "600",
                        textDecoration: "none",
                      }}
                    >
                      {item?.name}
                    </Link>
                  </div>

                  <div className="col-4 col-lg-2 mt-4 mt-lg-0">
                    <p
                      style={{ color: "var(--vintage-red)", fontWeight: "600" }}
                    >
                      {item?.price} RON
                    </p>
                  </div>

                  <div className="col-4 col-lg-3 mt-4 mt-lg-0">
                    <p>{item?.quantity} buc.</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <hr />
        </div>
      </div>
    </>
  );
};

export default OrderDetails;
