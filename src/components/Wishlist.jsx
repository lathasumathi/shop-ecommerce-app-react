import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

export const Wishlist = () => {
  const {
    wishlistItems,
    removeFromWishlist,
    addToWishlist,
    isInWishlist,
  } = useWishlist();
  const { addToCart } = useCart();

  if (wishlistItems.length === 0) {
    return (
      <div className="wishlist-empty">
        <h2>Your Wishlist is Empty</h2>
        <p>No items added yet.</p>
        <Link to="/" className="btn">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <>
      <h1>Wishlist</h1>
      <p className="wishlist-count">
        Items in wishlist: {wishlistItems.length}
      </p>

      <section id="gallary">
        {wishlistItems.map((product) => (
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
                  disabled={isInWishlist(product.id)}
                >
                  Add to Cart
                </button>
              </li>
              <li>
                <button
                  onClick={() => removeFromWishlist(product.id)}
                  className="remove-btn"
                >
                  Remove from Wishlist
                </button>
              </li>
            </ul>
          </div>
        ))}
      </section>
    </>
  );
};