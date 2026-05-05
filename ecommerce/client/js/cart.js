// ===== CART MANAGEMENT =====
// Cart is stored in localStorage so it persists across page refreshes.

function getCart() {
  return JSON.parse(localStorage.getItem("cart") || "[]");
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const cart = getCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById("cart-count").textContent = totalItems;
}

function addToCart(productId, productName, productPrice, productImage, quantity = 1) {
  const cart = getCart();
  const existing = cart.find((item) => item.id === productId);

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({
      id: productId,
      name: productName,
      price: productPrice,
      image: productImage,
      quantity,
    });
  }

  saveCart(cart);
  showToast(`"${productName}" added to cart!`, "success");
}

function removeFromCart(productId) {
  const cart = getCart().filter((item) => item.id !== productId);
  saveCart(cart);
  renderCart();
}

function updateQuantity(productId, delta) {
  const cart = getCart();
  const item = cart.find((i) => i.id === productId);

  if (item) {
    item.quantity += delta;
    if (item.quantity <= 0) {
      return removeFromCart(productId);
    }
  }

  saveCart(cart);
  renderCart();
}

function clearCart() {
  localStorage.removeItem("cart");
  updateCartBadge();
}

function getCartTotal() {
  return getCart().reduce((sum, item) => sum + item.price * item.quantity, 0);
}

// ===== RENDER CART PAGE =====
function renderCart() {
  const cart = getCart();
  const container = document.getElementById("cart-content");

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <p>🛒 Your cart is empty</p>
        <button class="btn-primary" onclick="showPage('products')">Start Shopping</button>
      </div>
    `;
    return;
  }

  const total = getCartTotal();

  const itemsHTML = cart.map((item) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/80'" />
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <div class="item-price">$${(item.price * item.quantity).toFixed(2)}</div>
        <small style="color:#9ca3af">$${item.price.toFixed(2)} each</small>
      </div>
      <div class="cart-item-controls">
        <button onclick="updateQuantity('${item.id}', -1)">−</button>
        <span>${item.quantity}</span>
        <button onclick="updateQuantity('${item.id}', 1)">+</button>
        <button class="btn-danger" onclick="removeFromCart('${item.id}')">✕</button>
      </div>
    </div>
  `).join("");

  container.innerHTML = `
    <div class="cart-layout">
      <div class="cart-items">${itemsHTML}</div>
      <div class="cart-summary">
        <h3>Order Summary</h3>
        <div class="summary-row">
          <span>Items (${cart.reduce((s, i) => s + i.quantity, 0)})</span>
          <span>$${total.toFixed(2)}</span>
        </div>
        <div class="summary-row">
          <span>Shipping</span>
          <span style="color:#10b981">Free</span>
        </div>
        <div class="summary-row total">
          <span>Total</span>
          <span>$${total.toFixed(2)}</span>
        </div>
        <button class="btn-primary" onclick="goToCheckout()">Proceed to Checkout</button>
        <button class="btn-secondary" style="margin-top:0.5rem" onclick="showPage('products')">Continue Shopping</button>
      </div>
    </div>
  `;
}

function goToCheckout() {
  const token = localStorage.getItem("token");
  if (!token) {
    showToast("Please login to checkout", "error");
    showPage("login");
    return;
  }
  showPage("checkout");
}
