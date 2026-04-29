import React, { useEffect, useState } from "react";
import Loader from "../layout/Loader";
import { toast } from "react-hot-toast";
import { PRODUCT_CATEGORIES } from "../../constants/constants";
import MetaData from "../layout/MetaData";
import AdminLayout from "../layout/AdminLayout";
import { useNavigate } from "react-router-dom";
import { useCreateProductMutation } from "../../redux/api/productsApi";

const NewProduct = () => {
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    stock: "",
    seller: "",
  });

  const [createProduct, { error, isSuccess, isLoading }] =
    useCreateProductMutation();
  useEffect(() => {
    if (error) {
      toast.error(error?.data?.message || "Something went wrong");
    }
    if (isSuccess) {
      toast.success("Product created");
      navigate("/admin/products");
    }
  }, [error, isSuccess]);
  const { name, description, price, category, stock, seller } = product;

  const onChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const submitHandler = (e) => {
    e.preventDefault();
    createProduct(product);
  };

  return (
    <AdminLayout>
      <MetaData title={"Produs nou"} />
      <div className="row wrapper">
        <div className="col-10 col-lg-10 mt-5 mt-lg-0">
          <form
            className="shadow rounded bg-body p-4"
            onSubmit={submitHandler}
            style={{
              border: "1px solid var(--vintage-gold)",
            }}
          >
            <h2
              className="mb-4 pb-3"
              style={{
                fontFamily: "var(--heading-font)",
                color: "var(--primary-color)",
                borderBottom: "2px solid var(--vintage-gold)",
                fontSize: "1.8rem",
                textTransform: "uppercase",
                letterSpacing: "1px",
              }}
            >
              Produs nou
            </h2>

            <div className="mb-3">
              <label
                htmlFor="name_field"
                className="form-label"
                style={{
                  fontFamily: "var(--heading-font)",
                  fontWeight: "600",
                  color: "var(--text-color)",
                }}
              >
                Denumire produs
              </label>
              <input
                type="text"
                id="name_field"
                className="form-control"
                name="name"
                value={name}
                onChange={onChange}
                style={{
                  fontFamily: "var(--body-font)",
                  fontSize: "1rem",
                }}
              />
            </div>

            <div className="mb-3">
              <label
                htmlFor="description_field"
                className="form-label"
                style={{
                  fontFamily: "var(--heading-font)",
                  fontWeight: "600",
                  color: "var(--text-color)",
                }}
              >
                Descriere
              </label>
              <textarea
                className="form-control"
                id="description_field"
                rows="8"
                name="description"
                value={description}
                onChange={onChange}
                style={{
                  fontFamily: "var(--body-font)",
                  fontSize: "1rem",
                }}
              ></textarea>
            </div>

            <div className="row">
              <div className="mb-3 col">
                <label
                  htmlFor="price_field"
                  className="form-label"
                  style={{
                    fontFamily: "var(--heading-font)",
                    fontWeight: "600",
                    color: "var(--text-color)",
                  }}
                >
                  Preț
                </label>
                <input
                  type="text"
                  id="price_field"
                  className="form-control"
                  name="price"
                  value={price}
                  onChange={onChange}
                  style={{
                    fontFamily: "var(--body-font)",
                    fontSize: "1rem",
                  }}
                />
              </div>

              <div className="mb-3 col">
                <label
                  htmlFor="stock_field"
                  className="form-label"
                  style={{
                    fontFamily: "var(--heading-font)",
                    fontWeight: "600",
                    color: "var(--text-color)",
                  }}
                >
                  Stoc
                </label>
                <input
                  type="number"
                  id="stock_field"
                  className="form-control"
                  name="stock"
                  value={stock}
                  onChange={onChange}
                  style={{
                    fontFamily: "var(--body-font)",
                    fontSize: "1rem",
                  }}
                />
              </div>
            </div>
            <div className="row">
              <div className="mb-3 col">
                <label
                  htmlFor="category_field"
                  className="form-label"
                  style={{
                    fontFamily: "var(--heading-font)",
                    fontWeight: "600",
                    color: "var(--text-color)",
                  }}
                >
                  Categorie
                </label>
                <select
                  className="form-select"
                  id="category_field"
                  name="category"
                  value={category}
                  onChange={onChange}
                  style={{
                    fontFamily: "var(--body-font)",
                    fontSize: "1rem",
                  }}
                >
                  {PRODUCT_CATEGORIES?.map((category) => (
                    <option value={category} key={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
              <div className="mb-3 col">
                <label
                  htmlFor="seller_field"
                  className="form-label"
                  style={{
                    fontFamily: "var(--heading-font)",
                    fontWeight: "600",
                    color: "var(--text-color)",
                  }}
                >
                  Vânzător
                </label>
                <input
                  type="text"
                  id="seller_field"
                  className="form-control"
                  name="seller"
                  value={seller}
                  onChange={onChange}
                  style={{
                    fontFamily: "var(--body-font)",
                    fontSize: "1rem",
                  }}
                />
              </div>
            </div>
            <button
              type="submit"
              className="btn w-100 py-2 mt-3"
              disabled={isLoading}
              style={{
                background: "var(--vintage-gold)",
                color: "white",
                fontFamily: "var(--heading-font)",
                letterSpacing: "1px",
                fontSize: "1.1rem",
                fontWeight: "600",
                textTransform: "uppercase",
                border: "none",
                borderRadius: "4px",
                transition: "all 0.3s ease",
              }}
            >
              {isLoading ? "Se creează..." : "Creează produs"}
            </button>
          </form>
        </div>
      </div>
    </AdminLayout>
  );
};

export default NewProduct;
