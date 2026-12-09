import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

export const Navbar = ({ categories = [] }) => {
  const { getCartCount } = useCart();
  const { wishlistCount } = useWishlist();

  const [searchTerm, setSearchTerm] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  // Keep the search input synchronized with the URL.
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setSearchTerm(params.get("search") || "");
  }, [location.search]);

  // Update the URL search query while typing.
  const handleSearch = (event) => {
    const value = event.target.value;
    setSearchTerm(value);

    const params = new URLSearchParams(location.search);

    if (value.trim()) {
      params.set("search", value);
    } else {
      params.delete("search");
    }

    const queryString = params.toString();

    navigate(
      {
        pathname: location.pathname,
        search: queryString ? `?${queryString}` : "",
      },
      { replace: true },
    );
  };

  const handleHomeClick = () => {
    setIsMenuOpen(false);
    setSearchTerm("");
    navigate("/");
  };

  const handleCategoryClick = (category) => {
    setIsMenuOpen(false);
    setSearchTerm("");

    navigate(`/categories/${encodeURIComponent(category)}`);
  };

  const handleMenuNavigation = (path) => {
    setIsMenuOpen(false);
    navigate(path);
  };

  const isCategoryActive = (category) => {
    const currentPath = decodeURIComponent(location.pathname);
    return currentPath === `/categories/${category}`;
  };

  const cartCount = getCartCount();

  return (
    <nav className="navbar">
      <div className="gradient-strip" />

      <div className="header-container">
        <div className="header-main">
          {/* Brand */}
          <Link
            to="/"
            className="brand"
            onClick={handleHomeClick}
            aria-label="SHOP home"
          >
            <span className="brand-text">SHOP</span>
            <span className="brand-tagline">Everything you love</span>
          </Link>

          {/* Search */}
          <div className="search-wrapper">
            <span className="search-icon" aria-hidden="true">
              🔍
            </span>

            <input
              type="search"
              className="search-input"
              placeholder="Search products..."
              aria-label="Search products"
              value={searchTerm}
              onChange={handleSearch}
            />
          </div>

          {/* Wishlist and cart */}
          <div className="header-actions">
            <Link
              to="/wishlist"
              className="wishlist-link"
              aria-label={`Wishlist, ${wishlistCount} items`}
              onClick={() => setIsMenuOpen(false)}
            >
              <span aria-hidden="true">❤️</span>
              <span>Wishlist</span>
              <span className="count">{wishlistCount}</span>
            </Link>

            <Link
              to="/cart"
              className="cart-link"
              aria-label={`Cart, ${cartCount} items`}
              onClick={() => setIsMenuOpen(false)}
            >
              <span aria-hidden="true">🛒</span>
              <span>Cart</span>
              <span className="count">{cartCount}</span>
            </Link>

            <button
              type="button"
              className="menu-toggle"
              onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {/* Desktop category navigation */}
        <div className="header-categories">
          <div className="navbar-categories">
            {categories.map((category) => (
              <Link
                key={category}
                to={`/categories/${encodeURIComponent(category)}`}
                className={`category-link ${
                  isCategoryActive(category) ? "active" : ""
                }`}
                onClick={() => {
                  setIsMenuOpen(false);
                  setSearchTerm("");
                }}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="navbar-menu">
          <button type="button" className="menu-item" onClick={handleHomeClick}>
            Home
          </button>

          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className="menu-item"
              onClick={() => handleCategoryClick(category)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}

          <button
            type="button"
            className="menu-item"
            onClick={() => handleMenuNavigation("/wishlist")}
          >
            Wishlist ({wishlistCount})
          </button>

          <button
            type="button"
            className="menu-item"
            onClick={() => handleMenuNavigation("/cart")}
          >
            Cart ({cartCount})
          </button>
        </div>
      )}
    </nav>
  );
};
