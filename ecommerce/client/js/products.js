// ===== PRODUCTS =====

let allProducts = []; // Cache all products for client-side filtering

// Render a product card
function createProductCard(product) {
  return `
    <div class="product-card" onclick="showProductDetail('${product.id}')">
      <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/400'" />
      <div class="product-card-body">
        <div class="category">${product.category}</div>
        <h3>${product.name}</h3>
        <div class="price">$${product.price.toFixed(2)}</div>
        <button class="btn-primary" onclick="event.stopPropagation(); addToCart('${product.id}', '${product.name.replace(/'/g, "\\'")}', ${product.price}, '${product.image}')">
          Add to Cart
        </button>
      </div>
    </div>
  `;
}

// Load and render all products
async function loadProducts() {
  const grid = document.getElementById("products-grid");
  grid.innerHTML = `<div class="loading">Loading products...</div>`;

  try {
    allProducts = await ProductsAPI.getAll();
    renderProductGrid(allProducts);
  } catch (err) {
    grid.innerHTML = `<div class="loading">Failed to load products. Is the server running?</div>`;
  }
}

function renderProductGrid(products) {
  const grid = document.getElementById("products-grid");

  if (products.length === 0) {
    grid.innerHTML = `<div class="loading">No products found.</div>`;
    return;
  }

  grid.innerHTML = products.map(createProductCard).join("");
}

// Filter products by search and category (client-side)
function filterProducts() {
  const search = document.getElementById("search-input").value.toLowerCase();
  const category = document.getElementById("category-filter").value;

  const filtered = allProducts.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search) ||
                          p.description.toLowerCase().includes(search);
    const matchesCategory = !category || p.category === category;
    return matchesSearch && matchesCategory;
  });

  renderProductGrid(filtered);
}

// Load featured products on home page (first 4)
async function loadFeaturedProducts() {
  const grid = document.getElementById("featured-products");

  try {
    const products = await ProductsAPI.getAll();
    const featured = products.slice(0, 4);
    grid.innerHTML = featured.map(createProductCard).join("");
  } catch (err) {
    grid.innerHTML = `<div class="loading">Could not load products.</div>`;
  }
}

// Show product detail page
async function showProductDetail(productId) {
  showPage("product-detail");
  const container = document.getElementById("product-detail-content");
  container.innerHTML = `<div class="loading">Loading...</div>`;

  try {
    const product = await ProductsAPI.getOne(productId);
    let qty = 1;

    container.innerHTML = `
      <a class="back-btn" onclick="history.back()">← Back</a>
      <div class="product-detail">
        <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/400'" />
        <div class="product-detail-info">
          <h2>${product.name}</h2>
          <span class="category-tag">${product.category}</span>
          <div class="price">$${product.price.toFixed(2)}</div>
          <p class="description">${product.description}</p>
          <p class="stock">✅ ${product.stock} in stock</p>
          <div class="quantity-selector">
            <button onclick="changeDetailQty(-1)">−</button>
            <span id="detail-qty">1</span>
            <button onclick="changeDetailQty(1)">+</button>
          </div>
          <button class="btn-primary" onclick="addToCart('${product.id}', '${product.name.replace(/'/g, "\\'")}', ${product.price}, '${product.image}', parseInt(document.getElementById('detail-qty').textContent))">
            Add to Cart
          </button>
        </div>
      </div>
    `;
  } catch (err) {
    container.innerHTML = `<div class="loading">Product not found.</div>`;
  }
}

function changeDetailQty(delta) {
  const el = document.getElementById("detail-qty");
  const current = parseInt(el.textContent);
  const newVal = Math.max(1, current + delta);
  el.textContent = newVal;
}
