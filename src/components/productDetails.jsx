import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export const ProductDetails = () => {
  let [product, setProduct] = useState(null);
  let [loading, setLoading] = useState(true);
  let [error, setError] = useState(null);
  let params = useParams();

  const { addToCart, cartItems } = useCart();

  useEffect(() => {
    setLoading(true);
    setError(null);

    fetch(`https://fakestoreapi.com/products/${params.id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Product not found (${response.status})`);
        }
        return response.json();
      })
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [params.id]);

  const isInCart = (id) => cartItems.some((item) => item.id === id);

  const addToCartHandler = () => {
    if (product && !isInCart(product.id)) {
      addToCart(product);
    }
  };

  return (
    <>
      {loading && (
        <div className="loading">
          <p>Loading product details...</p>
        </div>
      )}

      {error && !loading && (
        <div className="error">
          <p>{error}</p>
          <Link to="/" className="btn">
            Back to Home
          </Link>
        </div>
      )}

      {!loading && !error && product && (
        <>
          <div className="pdetails">
            <img src={product.image} alt={product.title} />
            <p className="title">{product.title}</p>
            <p className="description">{product.description}</p>
            <p>Price Rs.{product.price}</p>
            <p>Rating {product.rating?.rate}</p>
            <p>Count {product.rating?.count}</p>
            <p>
              <input
                type="button"
                value={isInCart(product.id) ? "In Cart" : "Add to Cart"}
                onClick={addToCartHandler}
                disabled={isInCart(product.id)}
              />
            </p>
            <p>
              <Link to="/" className="btn">
                Back to Listing
              </Link>
            </p>
          </div>
        </>
      )}
    </>
  );
};
