import React, { useEffect, useState } from "react";
import AdminLayout from "../layout/AdminLayout";
import SalesChart from "../charts/SalesChart";
import DatePicker from "react-datepicker";
import { useLazyGetDashboardSalesQuery } from "../../redux/api/orderApi";
import "react-datepicker/dist/react-datepicker.css";
import toast from "react-hot-toast";
import Loader from "../layout/Loader";
import MetaData from "../layout/MetaData";

const Dashboard = () => {
  const [startDate, setStartDate] = useState(new Date().setDate(1));
  const [endDate, setEndDate] = useState(new Date());

  const [getDashboardSales, { error, isLoading, data }] =
    useLazyGetDashboardSalesQuery();

  useEffect(() => {
    if (error) {
      toast.error(error?.data.message);
    }
    if (startDate && endDate && !data) {
      getDashboardSales({
        startDate: new Date(startDate).toISOString(),
        endDate: new Date(endDate).toISOString(),
      });
    }
  }, [error]);

  const submitHandler = () => {
    getDashboardSales({
      startDate: new Date(startDate).toISOString(),
      endDate: new Date(endDate).toISOString(),
    });
  };

  if (isLoading) return <Loader />;

  return (
    <AdminLayout>
      <MetaData title="Admin Dashboard" />

      <div className="container-fluid py-4">
        <h2
          className="mb-4"
          style={{
            fontFamily: "var(--heading-font)",

            borderBottom: "2px solid var(--vintage-gold)",
            paddingBottom: "0.5rem",
            fontSize: "2rem",
            textTransform: "uppercase",
            letterSpacing: "1px",
          }}
        >
          Tablou de bord - Statistici vânzări
        </h2>

        <div
          className="card mb-4 shadow-sm"
          style={{
            border: "1px solid var(--vintage-gold)",
            borderRadius: "6px",
            background: "white",
          }}
        >
          <div
            className="card-header py-3"
            style={{
              background: "var(--primary-color)",
              borderBottom: "1px solid var(--vintage-gold)",
            }}
          >
            <h5
              className="m-0"
              style={{
                color: "var(--vintage-gold)",
                fontFamily: "var(--heading-font)",
                fontSize: "1.2rem",
              }}
            >
              Selectează intervalul de date
            </h5>
          </div>

          <div className="card-body p-4">
            <div className="row align-items-end">
              <div className="col-md-4 mb-3">
                <label
                  className="form-label"
                  style={{
                    fontFamily: "var(--heading-font)",
                    fontWeight: "600",
                    color: "var(--text-color)",
                  }}
                >
                  Data de început
                </label>
                <DatePicker
                  selected={startDate}
                  onChange={(date) => setStartDate(date)}
                  selectsStart
                  startDate={startDate}
                  endDate={endDate}
                  className="form-control"
                  style={{
                    borderColor: "var(--primary-color)",
                    fontFamily: "var(--body-font)",
                  }}
                />
              </div>

              <div className="col-md-4 mb-3">
                <label
                  className="form-label"
                  style={{
                    fontFamily: "var(--heading-font)",
                    fontWeight: "600",
                    color: "var(--text-color)",
                  }}
                >
                  Data de sfârșit
                </label>
                <DatePicker
                  selected={endDate}
                  onChange={(date) => setEndDate(date)}
                  selectsEnd
                  startDate={startDate}
                  endDate={endDate}
                  minDate={startDate}
                  className="form-control"
                  style={{
                    borderColor: "var(--primary-color)",
                    fontFamily: "var(--body-font)",
                  }}
                />
              </div>

              <div className="col-md-4 mb-3">
                <button
                  className="btn w-100 py-2"
                  onClick={submitHandler}
                  style={{
                    background: "var(--vintage-gold)",
                    color: "white",
                    fontFamily: "var(--heading-font)",
                    letterSpacing: "1px",
                    fontSize: "1rem",
                    fontWeight: "600",
                    textTransform: "uppercase",
                    border: "none",
                    borderRadius: "4px",
                    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                    transition: "all 0.3s ease",
                  }}
                >
                  Generează raport
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="row my-4">
          <div className="col-xl-6 col-sm-12 mb-4">
            <div
              className="card h-100 shadow-sm"
              style={{
                border: "1px solid var(--vintage-gold)",
                borderRadius: "6px",
                overflow: "hidden",
              }}
            >
              <div
                className="card-header py-3"
                style={{
                  background: "var(--primary-color)",
                  borderBottom: "1px solid var(--vintage-gold)",
                }}
              >
                <h5
                  className="m-0"
                  style={{
                    color: "var(--vintage-gold)",
                    fontFamily: "var(--heading-font)",
                    fontSize: "1.2rem",
                  }}
                >
                  Total vânzări
                </h5>
              </div>
              <div
                className="card-body d-flex align-items-center justify-content-center"
                style={{
                  background: "white",
                  padding: "2rem",
                }}
              >
                <div className="text-center">
                  <div
                    style={{
                      fontSize: "1.2rem",
                      color: "var(--text-color)",
                      fontFamily: "var(--heading-font)",
                      marginBottom: "0.5rem",
                    }}
                  >
                    Suma totală
                  </div>
                  <div
                    style={{
                      fontSize: "2.5rem",
                      fontWeight: "bold",
                      color: "#4CAF50",
                      fontFamily: "var(--special-font)",
                    }}
                  >
                    ${data?.totalSales?.toFixed(2)}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-xl-6 col-sm-12 mb-4">
            <div
              className="card h-100 shadow-sm"
              style={{
                border: "1px solid var(--vintage-gold)",
                borderRadius: "6px",
                overflow: "hidden",
              }}
            >
              <div
                className="card-header py-3"
                style={{
                  background: "var(--primary-color)",
                  borderBottom: "1px solid var(--vintage-gold)",
                }}
              >
                <h5
                  className="m-0"
                  style={{
                    color: "var(--vintage-gold)",
                    fontFamily: "var(--heading-font)",
                    fontSize: "1.2rem",
                  }}
                >
                  Total comenzi
                </h5>
              </div>
              <div
                className="card-body d-flex align-items-center justify-content-center"
                style={{
                  background: "white",
                  padding: "2rem",
                }}
              >
                <div className="text-center">
                  <div
                    style={{
                      fontSize: "1.2rem",
                      color: "var(--text-color)",
                      fontFamily: "var(--heading-font)",
                      marginBottom: "0.5rem",
                    }}
                  >
                    Număr total
                  </div>
                  <div
                    style={{
                      fontSize: "2.5rem",
                      fontWeight: "bold",
                      color: "#e94f37",
                      fontFamily: "var(--special-font)",
                    }}
                  >
                    {data?.totalNumOrders}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className="card mb-4 shadow-sm"
          style={{
            border: "1px solid var(--vintage-gold)",
            borderRadius: "6px",
            overflow: "hidden",
          }}
        >
          <div
            className="card-header py-3"
            style={{
              background: "var(--primary-color)",
              borderBottom: "1px solid var(--vintage-gold)",
            }}
          >
            <h5
              className="m-0"
              style={{
                color: "var(--vintage-gold)",
                fontFamily: "var(--heading-font)",
                fontSize: "1.2rem",
              }}
            >
              Grafic vânzări pentru perioada selectată
            </h5>
          </div>
          <div
            className="card-body"
            style={{
              background: "white",
              padding: "1.5rem",
            }}
          >
            <SalesChart salesData={data?.sales} />
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;
