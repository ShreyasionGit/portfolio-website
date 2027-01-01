// =========================================
// 1. MOBILE HAMBURGER MENU TOGGLE
// =========================================
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close mobile menu when a link is clicked
document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// =========================================
// 2. LIGHT / DARK THEME TOGGLE
// =========================================
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    const isDark = document.body.classList.contains("dark-theme");
    themeToggle.textContent = isDark ? "Light" : "Dark";
});

// =========================================
// 3. E-COMMERCE DEMO: PRODUCTS & FILTERING
// =========================================
const products = [
    { id: 1, name: "Minimalist Desk Mat", category: "Accessories", price: 499 },
    { id: 2, name: "Cable Organizer Clip Set", category: "Accessories", price: 249 },
    { id: 3, name: "HTML Portfolio Starter", category: "Templates", price: 299 },
    { id: 4, name: "Study Planner Sheet", category: "Templates", price: 149 },
    { id: 5, name: "Dot Grid Notebook", category: "Stationery", price: 199 },
    { id: 6, name: "Fine-Tip Gel Pen Pack", category: "Stationery", price: 179 }
];

let cart = [];

const productGrid = document.getElementById("productGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

// Render product cards based on selected category
function renderProducts(category = "all") {
    const filtered =
        category === "all"
            ? products
            : products.filter((item) => item.category === category);

    productGrid.innerHTML = filtered
        .map(
            (item) => `
      <article class="card product-card">
        <div>
          <span class="product-category">${item.category}</span>
          <h3>${item.name}</h3>
        </div>
        <div class="card-footer">
          <span class="product-price">&#8377;${item.price}</span>
          <button type="button" class="btn btn-primary" onclick="addToCart(${item.id})">
            Add to Cart
          </button>
        </div>
      </article>
    `
        )
        .join("");
}

// Attach click events to category filter buttons
filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        filterButtons.forEach((btn) => btn.classList.remove("active"));
        button.classList.add("active");
        renderProducts(button.dataset.category);
    });
});

// =========================================
// 4. E-COMMERCE DEMO: CART LOGIC
// =========================================
const cartCountEl = document.getElementById("cartCount");
const cartTotalEl = document.getElementById("cartTotal");
const panelCartTotalEl = document.getElementById("panelCartTotal");
const cartItemsEl = document.getElementById("cartItems");

function addToCart(productId) {
    const product = products.find((item) => item.id === productId);
    if (!product) return;

    cart.push(product);
    updateCartUI();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function updateCartUI() {
    const total = cart.reduce((sum, item) => sum + item.price, 0);

    // Update header badge and panel total
    cartCountEl.textContent = cart.length;
    cartTotalEl.textContent = total;
    panelCartTotalEl.textContent = total;

    // Render items inside slide-out cart panel
    if (cart.length === 0) {
        cartItemsEl.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
        return;
    }

    cartItemsEl.innerHTML = cart
        .map(
            (item, index) => `
      <div class="cart-item">
        <div class="cart-item-info">
          <strong>${item.name}</strong>
          <span>&#8377;${item.price}</span>
        </div>
        <button type="button" class="remove-btn" onclick="removeFromCart(${index})">
          Remove
        </button>
      </div>
    `
        )
        .join("");
}

// Open & close cart slide-out panel
const cartPanel = document.getElementById("cartPanel");
const cartOverlay = document.getElementById("cartOverlay");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const checkoutLink = document.getElementById("checkoutLink");

function openCart() {
    cartPanel.classList.add("open");
    cartOverlay.classList.add("open");
}

function closeCart() {
    cartPanel.classList.remove("open");
    cartOverlay.classList.remove("open");
}

openCartBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);
checkoutLink.addEventListener("click", closeCart);

// Initial render on page load
renderProducts();
updateCartUI();