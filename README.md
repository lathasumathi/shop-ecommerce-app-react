
# SHOP – E-Commerce Website

A responsive e-commerce website built with React and Vite. Browse products, search by name, view product details, and manage a shopping cart and wishlist.

## Features

- **Product Listing:** Display products from the Fake Store API.
- **Category Navigation:** Browse products by category.
- **Product Search:** Search for products by name.
- **Product Details:** View individual product information.
- **Shopping Cart:** Add products to the cart and view the cart total.
- **Wishlist:** Save products to a wishlist and remove them when needed.
- **Responsive Layout:** Browse the website on desktop and mobile screens.

## Technologies Used

- React
- Vite
- JavaScript
- CSS
- React Router
- Fake Store API

## API

This project uses the Fake Store API to retrieve sample product data.

- Products: https://fakestoreapi.com/products
- Categories: https://fakestoreapi.com/products/categories

The API provides sample products for demonstration. New products cannot be added permanently to the API through this website.

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone or download this repository.
2. Open the project folder in a terminal.
3. Install the dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL shown in the terminal, usually:

   ```text
   http://localhost:5173/
   ```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the project for production |
| `npm run preview` | Previews the production build |
| `npm run lint` | Runs ESLint checks |

## Project Structure

```text
src/
├── components/
│   ├── Navbar.jsx
│   ├── productListing.jsx
│   ├── productDetails.jsx
│   └── ...
├── context/
│   ├── CartContext.jsx
│   └── WishlistContext.jsx
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Future Improvements

- Add a backend and database to manage products.
- Add user authentication.
- Add an admin page to create, update, and delete products.
- Add payment integration.

## License

This project is created for learning and demonstration purposes.
