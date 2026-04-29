import React, { useEffect } from "react";
import { useMyOrdersQuery } from "../../redux/api/orderApi";
import Loader from "../layout/Loader";
import { toast } from "react-hot-toast";
import { MDBDataTable } from "mdbreact";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import MetaData from "../layout/MetaData";
import { useDispatch } from "react-redux";
import { clearCart } from "../../redux/features/cartSlice";

const MyOrders = () => {
  const { data, isLoading, error } = useMyOrdersQuery();

  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const orderSuccess = searchParams.get("order_success");

  useEffect(() => {
    if (error) {
      toast.error(error?.data?.message);
    }

    if (orderSuccess) {
      dispatch(clearCart());
      navigate("/me/orders");
    }
  }, [error, orderSuccess]);

  const setOrders = () => {
    const orders = {
      columns: [
        {
          label: "ID",
          field: "id",
          sort: "asc",
        },
        {
          label: "Sumă",
          field: "amount",
          sort: "asc",
        },
        {
          label: "Status Plată",
          field: "status",
          sort: "asc",
        },
        {
          label: "Status Comandă",
          field: "orderStatus",
          sort: "asc",
        },
        {
          label: "Acțiuni",
          field: "actions",
          sort: "asc",
        },
      ],
      rows: [],
    };

    data?.orders?.forEach((order) => {
      orders.rows.push({
        id: order?._id,
        amount: `${order?.totalAmount} RON`,
        status: order?.paymentInfo?.status?.toUpperCase(),
        orderStatus: order?.orderStatus,
        actions: (
          <>
            <Link to={`/me/order/${order?._id}`} className="btn btn-primary">
              <i className="fa fa-eye"></i>
            </Link>
            <Link
              to={`/invoice/order/${order?._id}`}
              className="btn btn-success ms-2"
            >
              <i className="fa fa-print"></i>
            </Link>
          </>
        ),
      });
    });

    return orders;
  };

  if (isLoading) return <Loader />;

  return (
    <div className="container mt-5">
      <MetaData title={"Comenzile Mele"} />

      <div className="row">
        <div className="col-12">
          <div
            className="orders-container p-4 rounded shadow-sm"
            style={{
              background:
                "linear-gradient(to bottom, var(--vintage-cream), white)",
              border: "1px solid rgba(217, 178, 111, 0.3)",
            }}
          >
            <h1
              className="my-5 text-center position-relative d-inline-block"
              style={{
                color: "var(--vintage-darkbrown)",
                fontFamily: "var(--heading-font)",
                borderBottom: "3px solid var(--vintage-gold)",
                paddingBottom: "10px",
              }}
            >
              Istoricul Comenzilor ({data?.orders?.length})
            </h1>

            <MDBDataTable
              data={setOrders()}
              className="px-3 orders-table"
              bordered
              striped
              hover
              entriesOptions={[5, 10, 15, 20]}
              entries={10}
              noBottomColumns
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyOrders;
