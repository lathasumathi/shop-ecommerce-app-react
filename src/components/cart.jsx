import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

export const Cart = () => {
  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    getItemSubtotal,
    getGrandTotal,
    getCartCount,
  } = useCart();

  const cartCount = getCartCount();

  if (cartItems.length === 0) {
    return (
      <div className="cart-empty">
        <h2>Your Cart is Empty</h2>
        <p>No items added yet.</p>
        <Link to="/" className="btn">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <>
      <h1>Shopping Cart</h1>
      <p className="cart-count">Items in cart: {cartCount}</p>

      <table>
        <thead>
          <tr>
            <th>Image</th>
            <th>Title</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Subtotal</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {cartItems.map((item) => (
            <tr key={item.id}>
              <td>
                <img src={item.image} alt={item.title} className="cart-img" />
              </td>
              <td>{item.title}</td>
              <td>Rs.{item.price}</td>
              <td>
                <button
                  onClick={() => decreaseQuantity(item.id)}
                  disabled={item.quantity === 1}
                >
                  −
                </button>
                {item.quantity}
                <button onClick={() => increaseQuantity(item.id)}>+</button>
              </td>
              <td>Rs.{getItemSubtotal(item).toFixed(2)}</td>
              <td>
                <button onClick={() => removeFromCart(item.id)}>Remove</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="cart-total">
        <h3>Grand Total: Rs.{getGrandTotal().toFixed(2)}</h3>
        <Link to="/" className="btn">
          Continue Shopping
        </Link>
      </div>
    </>
  );
};
