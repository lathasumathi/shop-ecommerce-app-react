import { useEffect, useState, useMemo } from "react";
import { useParams, Link, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

export const ProductListing = () => {
  let [allProducts, setAllProducts] = useState([]);
  let [filteredProducts, setFilteredProducts] = useState([]);
  let [loading, setLoading] = useState(true);
  let [error, setError] = useState(null);
  let [sortOrder, setSortOrder] = useState("none"); // 'asc', 'desc', 'none'
  let params = useParams();
  let location = useLocation();
  const { addToCart, cartItems } = useCart();
  const { addToWishlist, isInWishlist } = useWishlist();

  useEffect(() => {
    setLoading(true);
    setError(null);

    const fetchProducts = async () => {
      try {
        let url;
        if (params.category) {
          url = `https://fakestoreapi.com/products/category/${params.category}`;
        } else {
          url = "https://fakestoreapi.com/products";
        }

        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`Failed to fetch products: ${response.statusText}`);
        }
        const data = await response.json();
        setAllProducts(data);
        setFilteredProducts(data);
      } catch (err) {
        setError(err.message);
        setAllProducts([]);
        setFilteredProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [params.category]);

  // Handle search from URL params - filter the displayed products
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const searchTerm = searchParams.get("search");

    if (searchTerm) {
      const filtered = allProducts.filter((p) =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase()),
      );
      setFilteredProducts(filtered);
    } else {
      setFilteredProducts(allProducts);
    }
  }, [location.search, allProducts]);

  // Sorting
  const sortedProducts = useMemo(() => {
    const sorted = [...filteredProducts];
    if (sortOrder === "asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "desc") {
      sorted.sort((a, b) => b.price - a.price);
    }
    return sorted;
  }, [filteredProducts, sortOrder]);

  const isInCart = (id) => cartItems.some((item) => item.id === id);
  const isWishlisted = (id) => isInWishlist(id);

  return (
    <>
      {loading && (
        <div className="loading">
          <p>Loading products...</p>
        </div>
      )}

      {error && !loading && (
        <div className="error">
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>Retry</button>
        </div>
      )}

      {!loading && !error && (
        <>
          <h2>Product Listing</h2>

          <div className="listing-controls">
            <label>
              Sort by price:
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
              >
                <option value="none">Default</option>
                <option value="asc">Low to High</option>
                <option value="desc">High to Low</option>
              </select>
            </label>
          </div>

          <section id="gallary">
            {sortedProducts.length === 0 ? (
              <p>No products found.</p>
            ) : (
              sortedProducts.map((product) => (
                <div key={product.id}>
                  <img src={product.image} alt={product.title} />
                  <ul>
                    <li>{product.title}</li>
                    <li>price Rs.{product.price}</li>
                    <li>Rating {product.rating?.rate}</li>
                    <li>
                      <Link to={`/product/${product.id}`}>View Details</Link>
                    </li>
                    <li>
                      <button
                        onClick={() => addToCart(product)}
                        disabled={isInCart(product.id)}
                      >
                        {isInCart(product.id) ? "In Cart" : "Add to Cart"}
                      </button>
                    </li>
                    <li>
                      <button
                        className="wishlist-btn"
                        onClick={() => addToWishlist(product)}
                        disabled={isWishlisted(product.id)}
                      >
                        {isWishlisted(product.id)
                          ? "In Wishlist"
                          : "Add to Wishlist"}
                      </button>
                    </li>
                  </ul>
                </div>
              ))
            )}
          </section>
        </>
      )}
    </>
  );
};
