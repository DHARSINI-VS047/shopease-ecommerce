# ShopEase – E-Commerce Product Catalog

ShopEase is a responsive e-commerce product catalog application developed using React and Vite. It allows users to browse products, search for items, filter products by category, view product details, and manage a shopping cart through a simple and user-friendly interface.

## Live Demo

**Live Website:** https://shopease-ecommerce-wheat.vercel.app/

**GitHub Repository:** https://github.com/DHARSINI-VS047/shopease-ecommerce

---

## Project Overview

The objective of this project is to develop a responsive e-commerce web application that provides essential online shopping functionalities.

Users can explore different products, search for specific items, filter products by category, view product information, and manage their shopping cart.

## Features

- Responsive and user-friendly interface.
- Browse available products.
- Search products by name.
- Filter products by category.
- View individual product details.
- Add products to the shopping cart.
- Increase or decrease product quantities.
- Remove individual products from the cart.
- Clear all cart items.
- Automatically calculate cart subtotal and total.
- Save cart information using browser Local Storage.
- Demo checkout functionality.

## Screenshots

### 1. Homepage

![ShopEase Homepage](homepage.png)

### 2. Products Page

![ShopEase Products Page](products.png)

### 3. Shopping Cart

![ShopEase Shopping Cart](3.png)

---

## Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Development and build tool |
| JavaScript | Application functionality |
| HTML5 | Web page structure |
| CSS3 | Styling and responsive design |
| React Router | Page navigation |
| Fake Store API | Product data |
| Local Storage | Cart data persistence |
| Git | Version control |
| GitHub | Source code hosting |
| Vercel | Deployment |

## API Integration

This project uses the Fake Store API to retrieve product information.

**API Website:** https://fakestoreapi.com/

Product information is fetched dynamically and displayed in the application.

## Project Structure

```text
shopease-ecommerce/
│
├── public/
│
├── screenshots/
│   ├── homepage.png
│   ├── products.png
│   └── cart.png
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── ProductCard.jsx
│   │   └── Loading.jsx
│   │
│   ├── context/
│   │   └── CartContext.jsx
│   │
│   ├── hooks/
│   │   └── useProducts.js
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Products.jsx
│   │   ├── ProductDetails.jsx
│   │   ├── Cart.jsx
│   │   └── NotFound.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
├── .gitignore
└── README.md
```

## Installation and Setup

Follow these steps to run the project on your local computer.

### Step 1: Clone the Repository

```bash
git clone https://github.com/DHARSINI-VS047/shopease-ecommerce.git
```

### Step 2: Navigate to the Project Folder

```bash
cd shopease-ecommerce
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in the terminal. Usually:

```text
http://localhost:5173/
```

### Step 5: Build for Production

```bash
npm run build
```

The production-ready files will be generated inside the `dist` folder.

## Application Pages

### Home Page
Displays the ShopEase introduction and provides navigation to the shopping experience.

### Products Page
Displays available products with search and category filtering functionality.

### Product Details Page
Shows individual product information.

### Shopping Cart Page
Displays selected products, quantities, and total price. Users can update quantities, remove products, or clear the cart.

## Checkout Information

The checkout feature is implemented for demonstration purposes only.

It does not process real payments or collect actual payment information.

## Deployment

The application is deployed using Vercel.

**Production Website:** https://shopease-ecommerce-wheat.vercel.app/

**Deployment Platform:** Vercel

## Learning Outcomes

Through this project, I gained practical experience in:

- Developing responsive web applications using React.
- Understanding React components and application structure.
- Managing application state using React Context.
- Fetching and displaying data from an external API.
- Implementing product search and category filtering.
- Developing shopping cart functionality.
- Using Local Storage to preserve cart information.
- Managing source code using Git and GitHub.
- Building and deploying a React application using Vercel.

## Future Enhancements

- User registration and login.
- Backend integration and database management.
- Secure payment gateway integration.
- Order history and order tracking.
- Product reviews and ratings.

## Author

**Dharsini V. S.**

Department of Electronics and Communication Engineering

V.S.B. Engineering College, Karur

## Conclusion

ShopEase demonstrates the development of a responsive e-commerce product catalog with essential shopping functionalities. This project helped me gain hands-on experience in frontend development, API integration, state management, version control, and production deployment.

