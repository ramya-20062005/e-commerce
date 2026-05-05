// ===== MAIN APP =====
// Controls page navigation and app initialization.

// Show a specific page and hide all others
function showPage(pageName) {
  const pages = document.querySelectorAll(".page");
  pages.forEach((p) => (p.style.display = "none"));

  const target = document.getElementById(`page-${pageName}`);
  if (target) {
    target.style.display = "block";
  }

  // Load data when navigating to certain pages
  if (pageName === "home") loadFeaturedProducts();
  if (pageName === "products") loadProducts();
  if (pageName === "cart") renderCart();
  if (pageName === "checkout") renderCheckout();
  if (pageName === "orders") loadOrders();

  // Scroll to top on page change
  window.scrollTo(0, 0);
}

// ===== CHECKOUT =====
function renderCheckout() {
  const cart = getCart();
  const itemsContainer = document.getElementById("checkout-items");
  const totalEl = document.getElementById("checkout-total");

  if (cart.length === 0) {
    showPage("cart");
    return;
  }

  itemsContainer.innerHTML = cart.map((item) => `
    <div class="checkout-item">
      <span>${item.name} × ${item.quantity}</span>
      <span>$${(item.price * item.quantity).toFixed(2)}</span>
    </div>
  `).join("");

  totalEl.textContent = `$${getCartTotal().toFixed(2)}`;
}

async function placeOrder(event) {
  event.preventDefault();
  const errorEl = document.getElementById("checkout-error");
  errorEl.textContent = "";

  const address = {
    name: document.getElementById("addr-name").value,
    street: document.getElementById("addr-street").value,
    city: document.getElementById("addr-city").value,
    zip: document.getElementById("addr-zip").value,
    country: document.getElementById("addr-country").value,
  };

  const cart = getCart();

  try {
    const result = await OrdersAPI.place(cart, address);
    clearCart();
    showToast("Order placed successfully! 🎉", "success");
    showPage("orders");
  } catch (err) {
    errorEl.textContent = err.message;
  }
}

// ===== ORDERS =====
async function loadOrders() {
  const container = document.getElementById("orders-content");
  const user = getCurrentUser();

  if (!user) {
    container.innerHTML = `
      <div class="cart-empty">
        <p>Please login to view your orders</p>
        <button class="btn-primary" onclick="showPage('login')">Login</button>
      </div>
    `;
    return;
  }

  container.innerHTML = `<div class="loading">Loading orders...</div>`;

  try {
    const orders = await OrdersAPI.getMyOrders();

    if (orders.length === 0) {
      container.innerHTML = `
        <div class="cart-empty">
          <p>You haven't placed any orders yet</p>
          <button class="btn-primary" onclick="showPage('products')">Start Shopping</button>
        </div>
      `;
      return;
    }

    container.innerHTML = orders.map((order) => `
      <div class="order-card">
        <div class="order-header">
          <div>
            <div style="font-weight:600">Order #${order.id.slice(0, 8).toUpperCase()}</div>
            <div class="order-id">${new Date(order.createdAt).toLocaleDateString("en-US", {
              year: "numeric", month: "long", day: "numeric"
            })}</div>
          </div>
          <span class="order-status">${order.status}</span>
        </div>
        <div class="order-items-list">
          ${order.items.map((item) => `
            <div class="order-item-row">
              <span>${item.name} × ${item.quantity}</span>
              <span>$${item.subtotal.toFixed(2)}</span>
            </div>
          `).join("")}
        </div>
        <div class="order-footer">
          <div style="color:#6b7280;font-size:0.85rem">
            📍 ${order.address.city}, ${order.address.country}
          </div>
          <div class="order-total-amount">Total: $${order.total.toFixed(2)}</div>
        </div>
      </div>
    `).join("");
  } catch (err) {
    container.innerHTML = `<div class="loading">Failed to load orders.</div>`;
  }
}

// ===== TOAST NOTIFICATION =====
let toastTimeout;
function showToast(message, type = "") {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.className = `toast show ${type}`;

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.className = "toast";
  }, 3000);
}

// ===== INIT =====
document.addEventListener("DOMContentLoaded", () => {
  updateNavAuth();
  updateCartBadge();
  showPage("home");
});
