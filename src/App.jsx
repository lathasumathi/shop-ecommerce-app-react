import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import { ProductListing } from "./components/productListing";
import { ProductDetails } from "./components/productDetails";
import { Cart } from "./components/cart";
import { Navbar } from "./components/Navbar";
import { NotFound } from "./components/NotFound";
import { Wishlist } from "./components/Wishlist";
import { Checkout } from "./components/Checkout";

import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";

import "./app.css";

function App() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(
          "https://fakestoreapi.com/products/categories",
        );

        if (!response.ok) {
          throw new Error("Failed to fetch product categories");
        }

        const data = await response.json();
        setCategories(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching categories:", error);
        setCategories([]);
      }
    };

    fetchCategories();
  }, []);

  return (
    <CartProvider>
      <WishlistProvider>
        <BrowserRouter basename="/shop-ecommerce-app-react">
          <Navbar categories={categories} />

          <main>
            <Routes>
              <Route path="/" element={<ProductListing />} />
              <Route
                path="/categories/:category"
                element={<ProductListing />}
              />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </BrowserRouter>
      </WishlistProvider>
    </CartProvider>
  );
}

export default App;
