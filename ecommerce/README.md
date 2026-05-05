# 🛍️ ShopEasy — Beginner Full-Stack E-Commerce

A simple, beginner-friendly full-stack e-commerce app built with:

- **Frontend**: HTML, CSS, Vanilla JavaScript
- **Backend**: Node.js + Express
- **Database**: JSON files (no setup needed!)
- **Auth**: JWT (JSON Web Tokens)

---

## 📁 Project Structure

```
ecommerce/
├── client/               ← Frontend (HTML/CSS/JS)
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── api.js        ← All API calls
│       ├── auth.js       ← Login / Register / Logout
│       ├── cart.js       ← Cart logic (localStorage)
│       ├── products.js   ← Product listing & detail
│       └── app.js        ← Page navigation & orders
│
├── server/               ← Backend (Node.js + Express)
│   ├── index.js          ← Entry point
│   ├── db/               ← JSON "database" files
│   │   ├── users.json
│   │   ├── products.json
│   │   └── orders.json
│   ├── helpers/
│   │   └── fileDB.js     ← Read/write JSON files
│   ├── middleware/
│   │   └── auth.js       ← JWT middleware
│   └── routes/
│       ├── auth.js       ← /api/auth
│       ├── products.js   ← /api/products
│       ├── cart.js       ← /api/cart
│       └── orders.js     ← /api/orders
│
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### 1. Install dependencies
```bash
cd ecommerce
npm install
```

### 2. Start the server
```bash
npm start
```
Or with auto-reload during development:
```bash
npm run dev
```

### 3. Open in browser
Visit: **http://localhost:3000**

---

## ✨ Features

| Feature | Description |
|---|---|
| 🏠 Home | Hero banner + featured products |
| 🛒 Products | Browse, search, and filter by category |
| 📄 Product Detail | View details, select quantity |
| 🛍️ Cart | Add/remove items, update quantities |
| 💳 Checkout | Enter shipping address, place order |
| 📦 Orders | View your order history |
| 🔐 Auth | Register & login with JWT |

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Create account |
| POST | /api/auth/login | Login |
| GET | /api/products | Get all products |
| GET | /api/products/:id | Get one product |
| POST | /api/products | Add product (auth required) |
| PUT | /api/products/:id | Update product (auth required) |
| DELETE | /api/products/:id | Delete product (auth required) |
| POST | /api/cart/validate | Validate cart items |
| POST | /api/orders | Place an order (auth required) |
| GET | /api/orders/my | Get my orders (auth required) |

---

## 💡 How It Works (for beginners)

1. **Frontend** sends requests to the backend using `fetch()`
2. **Backend** reads/writes data from `.json` files (simulating a database)
3. **JWT tokens** are stored in `localStorage` to keep users logged in
4. **Cart** is stored in `localStorage` — no server needed for cart state
