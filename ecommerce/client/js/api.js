// ===== API HELPER =====
// All API calls go through this file.
// BASE_URL points to our Express backend.

const BASE_URL = "http://localhost:3000/api";

// Generic fetch wrapper
async function apiRequest(endpoint, method = "GET", body = null) {
  const token = localStorage.getItem("token");

  const options = {
    method,
    headers: {
      "Content-Type": "application/json",
    },
  };

  // Attach token if available
  if (token) {
    options.headers["Authorization"] = `Bearer ${token}`;
  }

  if (body) {
    options.body = JSON.stringify(body);
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, options);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
}

// ===== AUTH API =====
const AuthAPI = {
  register: (name, email, password) =>
    apiRequest("/auth/register", "POST", { name, email, password }),

  login: (email, password) =>
    apiRequest("/auth/login", "POST", { email, password }),
};

// ===== PRODUCTS API =====
const ProductsAPI = {
  getAll: (search = "", category = "") => {
    let query = "";
    if (search) query += `search=${encodeURIComponent(search)}`;
    if (category) query += `${query ? "&" : ""}category=${encodeURIComponent(category)}`;
    return apiRequest(`/products${query ? "?" + query : ""}`);
  },

  getOne: (id) => apiRequest(`/products/${id}`),

  create: (product) => apiRequest("/products", "POST", product),

  update: (id, product) => apiRequest(`/products/${id}`, "PUT", product),

  delete: (id) => apiRequest(`/products/${id}`, "DELETE"),
};

// ===== CART API =====
const CartAPI = {
  validate: (items) => apiRequest("/cart/validate", "POST", { items }),
};

// ===== ORDERS API =====
const OrdersAPI = {
  place: (items, address) => apiRequest("/orders", "POST", { items, address }),

  getMyOrders: () => apiRequest("/orders/my"),
};
