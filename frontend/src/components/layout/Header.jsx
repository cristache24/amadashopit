import React from "react";
import Search from "./Search";
import { useGetMeQuery } from "../../redux/api/userApi";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useLazyLogoutQuery } from "../../redux/api/authApi";

const Header = () => {
  const navigate = useNavigate();

  const { isLoading } = useGetMeQuery();
  const [logout] = useLazyLogoutQuery();

  const { user } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.cart);

  const logoutHandler = () => {
    logout();
    navigate(0);
  };

  return (
    <nav className="navbar row shadow-sm">
      <div className="col-12 col-md-3 ps-4">
        <div className="navbar-brand">
          <Link
            to="/"
            className="d-flex align-items-center text-decoration-none"
          >
            <img
              src="/images/logoship.png"
              alt="Antichitati Logo"
              className="img-fluid me-2"
              style={{ maxHeight: "45px" }}
            />
            <div className="brand-title">
              Familia Caras
              <div style={{ fontSize: "0.85em" }}>Antichități</div>
            </div>
          </Link>
        </div>
      </div>
      <div className="col-12 col-md-6 mt-2 mt-md-0 d-flex justify-content-center align-items-center">
        <Search />
      </div>
      <div className="col-12 col-md-3 mt-4 mt-md-0 d-flex justify-content-center align-items-center">
        <Link to="/cart" style={{ textDecoration: "none" }}>
          <span id="cart">
            <i className="fa fa-shopping-cart me-1"></i>
            Cos
          </span>
          <span className="ms-1" id="cart_count">
            {cartItems?.length}
          </span>
        </Link>

        {user ? (
          <div className="ms-3 dropdown">
            <button
              className="btn dropdown-toggle text-white"
              type="button"
              id="dropDownMenuButton"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <figure className="avatar avatar-nav">
                <img
                  src={
                    user?.avatar
                      ? user?.avatar?.url
                      : "/images/default_avatar.jpg"
                  }
                  alt="User Avatar"
                  className="rounded-circle"
                />
              </figure>
              <span>{user?.name}</span>
            </button>
            <div
              className="dropdown-menu shadow-sm"
              aria-labelledby="dropDownMenuButton"
            >
              {user?.role === "admin" && (
                <Link className="dropdown-item" to="/admin/dashboard">
                  <i className="fas fa-tachometer-alt me-2"></i>
                  Dashboard
                </Link>
              )}

              <Link className="dropdown-item" to="/me/orders">
                <i className="fas fa-shopping-basket me-2"></i>
                Comenzi
              </Link>

              <Link className="dropdown-item" to="/me/profile">
                <i className="fas fa-user me-2"></i>
                Profil
              </Link>

              <Link
                className="dropdown-item text-danger"
                to="/"
                onClick={logoutHandler}
              >
                <i className="fas fa-sign-out-alt me-2"></i>
                Deconectare
              </Link>
            </div>
          </div>
        ) : (
          !isLoading && (
            <Link to="/login" className="btn ms-3" id="login_btn">
              <i className="fas fa-sign-in-alt me-1"></i> Autentificare
            </Link>
          )
        )}
      </div>
    </nav>
  );
};

export default Header;
