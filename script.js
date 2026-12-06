/* =========================================================
   FoodieHub — Vanilla JavaScript Application Logic
   ========================================================= */

"use strict";

// ---------------------------------------------------------
// 1. Menu Data (12 Dishes across 6 Categories)
// ---------------------------------------------------------
const MENU_ITEMS = [
  {
    id: 1,
    name: "Classic Cheddar Burger",
    category: "Burgers",
    price: 199,
    description: "Seared patty layered with melted cheddar cheese, crisp lettuce, ripe tomato, and house burger sauce.",
    image: "https://images.pexels.com/photos/15953046/pexels-photo-15953046.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 2,
    name: "Double Smash Cheeseburger",
    category: "Burgers",
    price: 259,
    description: "Double grilled patties stacked with double cheddar slices, caramelized onions, and tangy tomato relish.",
    image: "https://images.pexels.com/photos/4080534/pexels-photo-4080534.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 3,
    name: "Classic Margherita Pizza",
    category: "Pizza",
    price: 299,
    description: "Hand-stretched crust topped with slow-simmered tomato sauce, fresh mozzarella, and sweet basil leaves.",
    image: "https://images.pexels.com/photos/31708263/pexels-photo-31708263.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 4,
    name: "Pepperoni Feast Pizza",
    category: "Pizza",
    price: 389,
    description: "Stone-baked thin crust loaded with savory pepperoni, melted mozzarella, and Italian herb seasoning.",
    image: "https://images.pexels.com/photos/27582711/pexels-photo-27582711.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 5,
    name: "Hyderabadi Dum Biryani",
    category: "Indian",
    price: 320,
    description: "Fragrant long-grain basmati rice slow-cooked with whole spices, saffron notes, and roasted onions.",
    image: "https://images.pexels.com/photos/30748997/pexels-photo-30748997.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 6,
    name: "Paneer Tikka Masala",
    category: "Indian",
    price: 280,
    description: "Char-grilled cottage cheese cubes simmered in a rich spiced tomato-cashew gravy with fresh herbs.",
    image: "https://images.pexels.com/photos/28674559/pexels-photo-28674559.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 7,
    name: "Hakka Noodles & Dumplings",
    category: "Chinese",
    price: 240,
    description: "Wok-tossed vegetable noodles in light soy-garlic sauce paired with steamed Asian dumplings.",
    image: "https://images.pexels.com/photos/5409026/pexels-photo-5409026.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 8,
    name: "Vegetable Fried Rice",
    category: "Chinese",
    price: 210,
    description: "Fluffy rice stir-fried on high heat with spring onions, crunchy carrots, sweet corn, and soy sauce.",
    image: "https://images.pexels.com/photos/343871/pexels-photo-343871.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 9,
    name: "Warm Chocolate Brownie",
    category: "Desserts",
    price: 149,
    description: "Rich dark chocolate fudge brownie with a crisp baked crust and soft, gooey center.",
    image: "https://images.pexels.com/photos/15580728/pexels-photo-15580728.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 10,
    name: "Dark Chocolate Berry Pastry",
    category: "Desserts",
    price: 179,
    description: "Moist chocolate sponge layered with smooth ganache and finished with a fresh seasonal berry.",
    image: "https://images.pexels.com/photos/11637945/pexels-photo-11637945.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 11,
    name: "Fresh Mint Lemonade",
    category: "Beverages",
    price: 99,
    description: "Chilled freshly squeezed lemon juice muddled with garden mint leaves, light sugar, and ice.",
    image: "https://images.pexels.com/photos/5472299/pexels-photo-5472299.jpeg?auto=compress&cs=tinysrgb&w=600"
  },
  {
    id: 12,
    name: "Chilled Mango Cooler",
    category: "Beverages",
    price: 129,
    description: "Refreshing iced mango drink crafted with ripe mango puree and served chilled over ice.",
    image: "https://images.pexels.com/photos/36402326/pexels-photo-36402326.jpeg?auto=compress&cs=tinysrgb&w=600"
  }
];

const STORAGE_KEY = "foodiehub_cart_v1";
const FREE_DELIVERY_THRESHOLD = 499;
const DELIVERY_FEE = 40;

// Fallback image data URI if an external photo fails to load offline
const FALLBACK_IMAGE =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">' +
      '<rect width="600" height="400" fill="#f3efe9"/>' +
      '<text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#7b8794" font-family="sans-serif" font-size="22">FoodieHub Dish</text>' +
    "</svg>"
  );

// ---------------------------------------------------------
// 2. Application State
// ---------------------------------------------------------
let activeCategory = "All";
let searchQuery = "";
let cart = loadCartFromStorage();
let toastTimer = null;

// ---------------------------------------------------------
// 3. DOM Element References
// ---------------------------------------------------------
const menuGrid = document.getElementById("menu-grid");
const menuEmptyState = document.getElementById("menu-empty-state");
const categoryBar = document.getElementById("category-bar");
const searchInput = document.getElementById("search-input");
const clearSearchBtn = document.getElementById("clear-search-btn");
const resetFiltersBtn = document.getElementById("reset-filters-btn");

const navLinks = document.getElementById("nav-links");
const menuToggle = document.getElementById("menu-toggle");

const openCartBtn = document.getElementById("open-cart-btn");
const closeCartBtn = document.getElementById("close-cart-btn");
const cartDrawer = document.getElementById("cart-drawer");
const cartCountBadge = document.getElementById("cart-count");
const cartHeaderCount = document.getElementById("cart-header-count");
const cartItemsContainer = document.getElementById("cart-items-container");
const cartFooter = document.getElementById("cart-footer");
const cartSubtotalEl = document.getElementById("cart-subtotal");
const cartDeliveryEl = document.getElementById("cart-delivery");
const cartTotalEl = document.getElementById("cart-total");
const clearCartBtn = document.getElementById("clear-cart-btn");
const proceedCheckoutBtn = document.getElementById("proceed-checkout-btn");

const overlay = document.getElementById("overlay");
const checkoutModal = document.getElementById("checkout-modal");
const closeCheckoutBtn = document.getElementById("close-checkout-btn");
const checkoutFormView = document.getElementById("checkout-form-view");
const orderConfirmationView = document.getElementById("order-confirmation-view");
const checkoutItemsList = document.getElementById("checkout-items-list");
const checkoutSubtotalEl = document.getElementById("checkout-subtotal");
const checkoutDeliveryEl = document.getElementById("checkout-delivery");
const checkoutTotalEl = document.getElementById("checkout-total");
const checkoutForm = document.getElementById("checkout-form");
const continueShoppingBtn = document.getElementById("continue-shopping-btn");

const confirmOrderIdEl = document.getElementById("confirm-order-id");
const confirmCustomerNameEl = document.getElementById("confirm-customer-name");
const confirmCustomerAddressEl = document.getElementById("confirm-customer-address");
const confirmOrderTotalEl = document.getElementById("confirm-order-total");

const contactForm = document.getElementById("contact-form");
const contactSuccessEl = document.getElementById("contact-success");
const toastEl = document.getElementById("toast");
const footerYearEl = document.getElementById("footer-year");

// ---------------------------------------------------------
// 4. LocalStorage Helpers
// ---------------------------------------------------------
function loadCartFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Keep only valid items that exist in MENU_ITEMS
    return parsed
      .filter((entry) => entry && typeof entry.id === "number" && entry.qty > 0)
      .filter((entry) => MENU_ITEMS.some((item) => item.id === entry.id));
  } catch (err) {
    return [];
  }
}

function saveCartToStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch (err) {
    // Ignore storage quota / privacy mode errors gracefully
  }
}

// ---------------------------------------------------------
// 5. Formatting & Calculation Helpers
// ---------------------------------------------------------
function formatRupees(amount) {
  return "₹" + Number(amount).toLocaleString("en-IN");
}

function getCartTotals() {
  let subtotal = 0;
  let itemCount = 0;

  cart.forEach((entry) => {
    const dish = MENU_ITEMS.find((item) => item.id === entry.id);
    if (dish) {
      subtotal += dish.price * entry.qty;
      itemCount += entry.qty;
    }
  });

  const deliveryFee =
    subtotal === 0 ? 0 : subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const total = subtotal + deliveryFee;

  return { subtotal, deliveryFee, total, itemCount };
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.hidden = false;

  if (toastTimer) {
    clearTimeout(toastTimer);
  }
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2400);
}

// ---------------------------------------------------------
// 6. Menu Rendering & Filtering
// ---------------------------------------------------------
function getFilteredMenu() {
  const query = searchQuery.trim().toLowerCase();

  return MENU_ITEMS.filter((item) => {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;
    const matchesSearch =
      query === "" ||
      item.name.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });
}

function renderMenu() {
  const items = getFilteredMenu();
  menuGrid.innerHTML = "";

  if (items.length === 0) {
    menuEmptyState.hidden = false;
    return;
  }

  menuEmptyState.hidden = true;

  items.forEach((item) => {
    const cartEntry = cart.find((c) => c.id === item.id);
    const btnText = cartEntry ? "Add More (" + cartEntry.qty + ")" : "Add to Cart";

    const card = document.createElement("article");
    card.className = "food-card";

    card.innerHTML =
      '<div class="food-card-image-wrap">' +
        '<img class="food-card-image" src="' + item.image + '" alt="' + item.name + '" loading="lazy" />' +
        '<span class="food-category-tag">' + item.category + "</span>" +
      "</div>" +
      '<div class="food-card-body">' +
        '<h3 class="food-card-title">' + item.name + "</h3>" +
        '<p class="food-card-desc">' + item.description + "</p>" +
        '<div class="food-card-footer">' +
          '<span class="food-price">' + formatRupees(item.price) + "</span>" +
          '<button type="button" class="add-to-cart-btn" data-add-id="' + item.id + '">' + btnText + "</button>" +
        "</div>" +
      "</div>";

    const imgEl = card.querySelector(".food-card-image");
    imgEl.addEventListener("error", () => {
      imgEl.src = FALLBACK_IMAGE;
    });

    menuGrid.appendChild(card);
  });
}

// ---------------------------------------------------------
// 7. Shopping Cart Operations & Rendering
// ---------------------------------------------------------
function addToCart(itemId) {
  const dish = MENU_ITEMS.find((item) => item.id === itemId);
  if (!dish) return;

  const existing = cart.find((entry) => entry.id === itemId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: itemId, qty: 1 });
  }

  saveCartToStorage();
  renderCart();
  renderMenu();
  showToast(dish.name + " added to cart");
}

function updateItemQuantity(itemId, delta) {
  const index = cart.findIndex((entry) => entry.id === itemId);
  if (index === -1) return;

  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }

  saveCartToStorage();
  renderCart();
  renderMenu();
}

function removeFromCart(itemId) {
  cart = cart.filter((entry) => entry.id !== itemId);
  saveCartToStorage();
  renderCart();
  renderMenu();
}

function clearCart() {
  cart = [];
  saveCartToStorage();
  renderCart();
  renderMenu();
}

function renderCart() {
  const { subtotal, deliveryFee, total, itemCount } = getCartTotals();

  cartCountBadge.textContent = String(itemCount);
  cartHeaderCount.textContent = String(itemCount);
  cartSubtotalEl.textContent = formatRupees(subtotal);
  cartDeliveryEl.textContent =
    subtotal === 0 ? "₹0" : deliveryFee === 0 ? "Free" : formatRupees(deliveryFee);
  cartTotalEl.textContent = formatRupees(total);

  cartItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    cartItemsContainer.innerHTML =
      '<div class="cart-empty">' +
        "<p><strong>Your cart is empty.</strong></p>" +
        "<small>Add delicious dishes from the menu to get started.</small>" +
      "</div>";
    cartFooter.hidden = true;
    return;
  }

  cartFooter.hidden = false;

  cart.forEach((entry) => {
    const dish = MENU_ITEMS.find((item) => item.id === entry.id);
    if (!dish) return;

    const itemRow = document.createElement("div");
    itemRow.className = "cart-item";

    itemRow.innerHTML =
      '<img class="cart-item-img" src="' + dish.image + '" alt="' + dish.name + '" />' +
      '<div class="cart-item-info">' +
        '<div class="cart-item-top">' +
          '<span class="cart-item-name">' + dish.name + "</span>" +
          '<button type="button" class="remove-item-btn" data-remove-id="' + dish.id + '" aria-label="Remove ' + dish.name + '">Remove</button>' +
        "</div>" +
        '<div class="cart-item-unit-price">' + formatRupees(dish.price) + " each</div>" +
        '<div class="cart-item-controls">' +
          '<div class="qty-stepper">' +
            '<button type="button" class="qty-btn" data-dec-id="' + dish.id + '" aria-label="Decrease quantity">&minus;</button>' +
            '<span class="qty-value">' + entry.qty + "</span>" +
            '<button type="button" class="qty-btn" data-inc-id="' + dish.id + '" aria-label="Increase quantity">+</button>' +
          "</div>" +
          '<span class="cart-item-subtotal">' + formatRupees(dish.price * entry.qty) + "</span>" +
        "</div>" +
      "</div>";

    const thumbEl = itemRow.querySelector(".cart-item-img");
    thumbEl.addEventListener("error", () => {
      thumbEl.src = FALLBACK_IMAGE;
    });

    cartItemsContainer.appendChild(itemRow);
  });
}

// ---------------------------------------------------------
// 8. Drawer & Modal Controls
// ---------------------------------------------------------
function openCartDrawer() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  overlay.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeCartDrawer() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  if (checkoutModal.hidden) {
    overlay.hidden = true;
    document.body.style.overflow = "";
  }
}

function openCheckoutModal() {
  if (cart.length === 0) {
    showToast("Add at least one item before checkout");
    return;
  }

  closeCartDrawer();
  populateCheckoutSummary();

  checkoutFormView.hidden = false;
  orderConfirmationView.hidden = true;
  clearFormErrors(checkoutForm);

  checkoutModal.hidden = false;
  overlay.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeCheckoutModal() {
  checkoutModal.hidden = true;
  overlay.hidden = true;
  document.body.style.overflow = "";
}

function populateCheckoutSummary() {
  const { subtotal, deliveryFee, total } = getCartTotals();
  checkoutItemsList.innerHTML = "";

  cart.forEach((entry) => {
    const dish = MENU_ITEMS.find((item) => item.id === entry.id);
    if (!dish) return;

    const li = document.createElement("li");
    li.innerHTML =
      "<span>" + dish.name + " &times; " + entry.qty + "</span>" +
      "<strong>" + formatRupees(dish.price * entry.qty) + "</strong>";
    checkoutItemsList.appendChild(li);
  });

  checkoutSubtotalEl.textContent = formatRupees(subtotal);
  checkoutDeliveryEl.textContent = deliveryFee === 0 ? "Free" : formatRupees(deliveryFee);
  checkoutTotalEl.textContent = formatRupees(total);
}

// ---------------------------------------------------------
// 9. Form Validation Helpers
// ---------------------------------------------------------
function setFieldError(inputId, errorId, message) {
  const inputEl = document.getElementById(inputId);
  const errorEl = document.getElementById(errorId);
  if (!inputEl || !errorEl) return;

  if (message) {
    inputEl.classList.add("invalid");
    errorEl.textContent = message;
  } else {
    inputEl.classList.remove("invalid");
    errorEl.textContent = "";
  }
}

function clearFormErrors(formEl) {
  formEl.querySelectorAll(".invalid").forEach((el) => el.classList.remove("invalid"));
  formEl.querySelectorAll(".error-msg").forEach((el) => {
    el.textContent = "";
  });
}

function validateCheckoutForm() {
  const nameVal = document.getElementById("customer-name").value.trim();
  const phoneVal = document.getElementById("customer-phone").value.trim();
  const addressVal = document.getElementById("customer-address").value.trim();

  let isValid = true;

  if (nameVal.length < 2) {
    setFieldError("customer-name", "customer-name-error", "Please enter your full name (at least 2 characters).");
    isValid = false;
  } else {
    setFieldError("customer-name", "customer-name-error", "");
  }

  if (!/^\d{10}$/.test(phoneVal)) {
    setFieldError("customer-phone", "customer-phone-error", "Please enter a valid 10-digit mobile number.");
    isValid = false;
  } else {
    setFieldError("customer-phone", "customer-phone-error", "");
  }

  if (addressVal.length < 10) {
    setFieldError("customer-address", "customer-address-error", "Please enter a complete delivery address.");
    isValid = false;
  } else {
    setFieldError("customer-address", "customer-address-error", "");
  }

  return isValid ? { name: nameVal, phone: phoneVal, address: addressVal } : null;
}

function validateContactForm() {
  const nameVal = document.getElementById("contact-name").value.trim();
  const emailVal = document.getElementById("contact-email").value.trim();
  const messageVal = document.getElementById("contact-message").value.trim();

  let isValid = true;

  if (nameVal.length < 2) {
    setFieldError("contact-name", "contact-name-error", "Please enter your name.");
    isValid = false;
  } else {
    setFieldError("contact-name", "contact-name-error", "");
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
    setFieldError("contact-email", "contact-email-error", "Please enter a valid email address.");
    isValid = false;
  } else {
    setFieldError("contact-email", "contact-email-error", "");
  }

  if (messageVal.length < 10) {
    setFieldError("contact-message", "contact-message-error", "Please write a message of at least 10 characters.");
    isValid = false;
  } else {
    setFieldError("contact-message", "contact-message-error", "");
  }

  return isValid;
}

// ---------------------------------------------------------
// 10. Event Listeners
// ---------------------------------------------------------
function setupEventListeners() {
  // Mobile navbar toggle
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close mobile menu when a link is clicked
  navLinks.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Category filter clicks
  categoryBar.addEventListener("click", (event) => {
    const btn = event.target.closest(".category-btn");
    if (!btn) return;

    activeCategory = btn.dataset.category;
    categoryBar.querySelectorAll(".category-btn").forEach((b) => {
      const selected = b === btn;
      b.classList.toggle("active", selected);
      b.setAttribute("aria-selected", String(selected));
    });

    renderMenu();
  });

  // Search input
  searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value;
    clearSearchBtn.hidden = searchQuery.length === 0;
    renderMenu();
  });

  clearSearchBtn.addEventListener("click", () => {
    searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.hidden = true;
    searchInput.focus();
    renderMenu();
  });

  // Reset filters from empty state
  resetFiltersBtn.addEventListener("click", () => {
    activeCategory = "All";
    searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.hidden = true;

    categoryBar.querySelectorAll(".category-btn").forEach((b) => {
      const isAll = b.dataset.category === "All";
      b.classList.toggle("active", isAll);
      b.setAttribute("aria-selected", String(isAll));
    });

    renderMenu();
  });

  // Add to cart (delegated on menu grid)
  menuGrid.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-add-id]");
    if (!btn) return;
    const itemId = Number(btn.dataset.addId);
    addToCart(itemId);
  });

  // Cart drawer controls
  openCartBtn.addEventListener("click", openCartDrawer);
  closeCartBtn.addEventListener("click", closeCartDrawer);

  // Cart item quantity & remove buttons (delegated)
  cartItemsContainer.addEventListener("click", (event) => {
    const incBtn = event.target.closest("[data-inc-id]");
    if (incBtn) {
      updateItemQuantity(Number(incBtn.dataset.incId), 1);
      return;
    }

    const decBtn = event.target.closest("[data-dec-id]");
    if (decBtn) {
      updateItemQuantity(Number(decBtn.dataset.decId), -1);
      return;
    }

    const removeBtn = event.target.closest("[data-remove-id]");
    if (removeBtn) {
      removeFromCart(Number(removeBtn.dataset.removeId));
    }
  });

  clearCartBtn.addEventListener("click", () => {
    clearCart();
    showToast("Cart cleared");
  });

  // Checkout modal controls
  proceedCheckoutBtn.addEventListener("click", openCheckoutModal);
  closeCheckoutBtn.addEventListener("click", closeCheckoutModal);

  continueShoppingBtn.addEventListener("click", () => {
    closeCheckoutModal();
    document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
  });

  // Overlay click closes active drawer/modal
  overlay.addEventListener("click", () => {
    if (!checkoutModal.hidden) {
      closeCheckoutModal();
    } else if (cartDrawer.classList.contains("open")) {
      closeCartDrawer();
    }
  });

  // Escape key closes drawer/modal
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (!checkoutModal.hidden) {
      closeCheckoutModal();
    } else if (cartDrawer.classList.contains("open")) {
      closeCartDrawer();
    }
  });

  // Restrict phone field to digits
  const phoneInput = document.getElementById("customer-phone");
  phoneInput.addEventListener("input", () => {
    phoneInput.value = phoneInput.value.replace(/\D/g, "").slice(0, 10);
  });

  // Checkout form submission (simulated order)
  checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const customer = validateCheckoutForm();
    if (!customer) return;

    const { total } = getCartTotals();
    const orderId = "FH-" + Math.floor(100000 + Math.random() * 900000);

    confirmOrderIdEl.textContent = orderId;
    confirmCustomerNameEl.textContent = customer.name;
    confirmCustomerAddressEl.textContent = customer.address;
    confirmOrderTotalEl.textContent = formatRupees(total);

    clearCart();
    checkoutForm.reset();

    checkoutFormView.hidden = true;
    orderConfirmationView.hidden = false;
  });

  // Contact form submission with validation
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    contactSuccessEl.hidden = true;

    if (!validateContactForm()) return;

    contactForm.reset();
    clearFormErrors(contactForm);
    contactSuccessEl.hidden = false;
    showToast("Message sent successfully");
  });
}

// ---------------------------------------------------------
// 11. Initialize Application
// ---------------------------------------------------------
function init() {
  if (footerYearEl) {
    footerYearEl.textContent = String(new Date().getFullYear());
  }

  // Fallback for hero image if offline
  const heroImg = document.querySelector(".hero-image");
  if (heroImg) {
    heroImg.addEventListener("error", () => {
      heroImg.src = FALLBACK_IMAGE;
    });
  }

  setupEventListeners();
  renderMenu();
  renderCart();
}

document.addEventListener("DOMContentLoaded", init);
