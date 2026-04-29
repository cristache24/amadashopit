import React, { useEffect } from "react";
import MetaData from "./layout/MetaData";
import { useGetProductsQuery } from "../redux/api/productsApi";
import ProductItem from "./product/ProductItem";
import Loader from "./layout/Loader";
import toast from "react-hot-toast";
import CustomPagination from "./layout/CustomPagination";
import { useSearchParams } from "react-router-dom";
import Filters from "./layout/Filters";
import AboutSection from "./layout/AboutSection";

const Home = () => {
  let [searchParams] = useSearchParams();
  const page = searchParams.get("page") || 1;
  const keyword = searchParams.get("keyword") || "";
  const min = searchParams.get("min")
    ? Number(searchParams.get("min"))
    : undefined;
  const max = searchParams.get("max")
    ? Number(searchParams.get("max"))
    : undefined;
  const category = searchParams.get("category") || undefined;
  const ratings = searchParams.get("ratings")
    ? Number(searchParams.get("ratings"))
    : undefined;

  // Creează obiectul `params` și trimite doar valorile valide
  const params = { page, keyword };

  if (min !== undefined) params.min = min;
  if (max !== undefined) params.max = max;
  if (category !== undefined) params.category = category;
  if (ratings !== undefined) params.ratings = ratings;

  const { data, isLoading, error, isError } = useGetProductsQuery(params);

  useEffect(() => {
    if (isError) {
      toast.error(error?.data?.message);
    }
  }, [isError, searchParams]);

  // Ajustez columnSize pentru diferite dispozitive
  const columnSize = keyword ? 4 : 3;

  if (isLoading) return <Loader />;

  return (
    <>
      <MetaData title={"Cumpără cele mai bune produse online"} />

      {/* Afișează secțiunea About doar pe pagina principală, fără filtre */}
      {!keyword && <AboutSection />}

      <div className={`container ${!keyword ? "mt-0 pt-5" : "mt-5"}`}>
        <div className="row">
          {keyword && (
            <div className="col-12 col-md-3 mb-4">
              <div className="filter-wrapper shadow-sm rounded border">
                <Filters />
              </div>
            </div>
          )}
          <div className={keyword ? "col-12 col-md-9" : "col-12"}>
            <div className="products-header mb-4">
              <div className="section-title-container text-center">
                <div className="title-frame">
                  <h1
                    id="products_heading"
                    className="mb-3"
                    style={{
                      color: "var(--vintage-gold)",
                      fontFamily: "var(--heading-font)",
                      position: "relative",
                      display: "inline-block",
                      padding: "clamp(10px, 3vw, 15px) clamp(15px, 5vw, 30px)",
                      textAlign: "center",
                      margin: "0 auto",
                      textShadow: "1px 1px 2px rgba(0, 0, 0, 0.3)",
                      fontSize: "clamp(1.5rem, 5vw, 2.5rem)",
                      width: "fit-content",
                      maxWidth: "100%",
                      wordBreak: "break-word",
                    }}
                  >
                    {keyword
                      ? `${data?.products?.length} produse găsite pentru: "${keyword}"`
                      : "Colecția Noastră de Antichități"}
                  </h1>
                </div>
                {!keyword && (
                  <p
                    className="products-description mb-4 mt-4 px-3"
                    style={{
                      fontFamily: "var(--body-font)",
                      fontSize: "clamp(0.9rem, 4vw, 1.1rem)",
                      color: "white",
                      maxWidth: "800px",
                      textAlign: "center",
                      margin: "0 auto",
                      lineHeight: "1.6",
                    }}
                  >
                    Descoperă selecția noastră impresionantă de piese rare și
                    obiecte de colecție, fiecare cu propria poveste și valoare
                    inestimabilă. Fiecare antichitate este autentificată și
                    prezentată cu grijă pentru pasionații și colecționarii
                    adevărați.
                  </p>
                )}
              </div>
            </div>

            <section id="products" className="products-container">
              <div className="row justify-content-center">
                {data?.products?.length > 0 ? (
                  data?.products?.map((product) => (
                    <ProductItem
                      key={product._id}
                      product={product}
                      columnSize={columnSize}
                    />
                  ))
                ) : (
                  <div className="col-12 text-center py-5">
                    <div className="empty-products-container p-4 p-md-5 rounded shadow-sm">
                      <i
                        className="fas fa-search fa-3x mb-3"
                        style={{ color: "var(--vintage-gold)" }}
                      ></i>
                      <h3
                        style={{
                          fontFamily: "var(--heading-font)",
                          color: "var(--vintage-gold)",
                          fontSize: "clamp(1.2rem, 5vw, 1.75rem)",
                        }}
                      >
                        Nu am găsit produse care să corespundă criteriilor tale
                      </h3>
                      <p className="text-white">
                        Încearcă să modifici filtrele sau caută cu alte cuvinte
                        cheie
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </section>

            <div className="pagination-container d-flex justify-content-center mt-4">
              <CustomPagination
                resPerPage={data?.resPerPage}
                filteredProductsCount={data?.filteredProductsCount}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
