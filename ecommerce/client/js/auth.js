// ===== AUTH MANAGEMENT =====

function getCurrentUser() {
  return JSON.parse(localStorage.getItem("user") || "null");
}

function updateNavAuth() {
  const user = getCurrentUser();
  const navAuth = document.getElementById("nav-auth");
  const navUser = document.getElementById("nav-user");

  if (user) {
    navAuth.style.display = "none";
    navUser.style.display = "flex";
    navUser.querySelector("a").textContent = `📦 My Orders`;
  } else {
    navAuth.style.display = "flex";
    navUser.style.display = "none";
  }
}

async function login(event) {
  event.preventDefault();
  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;
  const errorEl = document.getElementById("login-error");
  errorEl.textContent = "";

  try {
    const data = await AuthAPI.login(email, password);
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    updateNavAuth();
    showToast(`Welcome back, ${data.user.name}!`, "success");
    showPage("home");
  } catch (err) {
    errorEl.textContent = err.message;
  }
}

async function register(event) {
  event.preventDefault();
  const name = document.getElementById("reg-name").value;
  const email = document.getElementById("reg-email").value;
  const password = document.getElementById("reg-password").value;
  const errorEl = document.getElementById("register-error");
  errorEl.textContent = "";

  try {
    const data = await AuthAPI.register(name, email, password);
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    updateNavAuth();
    showToast(`Welcome, ${data.user.name}!`, "success");
    showPage("home");
  } catch (err) {
    errorEl.textContent = err.message;
  }
}

function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  updateNavAuth();
  showToast("Logged out successfully");
  showPage("home");
}
