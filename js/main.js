/* =========================
   Ahmet Kafe QR Menü
   JS: state + render + events
========================= */
const CAFE_PHONE = "905551440526";

const state = {
  currentSlide: 0,
  sliderTimer: null,
  selectedProduct: null,
  cart: [],
  isCategoryClickScrolling: false
};
const selectors = {
  menuContainer: "#menuContainer",
  searchInput: "#searchInput",
  categoryItems: ".category-item",
  emptyMessage: "#emptyMessage",
  darkModeBtn: "#darkModeBtn",
  topBtn: "#topBtn",
  scrollHint: "#scrollHint",
  mapBtn: "#mapBtn",
  menuBtn: "#menuBtn",
  brand: ".brand",
  mapSection: "#mapSection",
  menuStart: "#menuStart",
  slides: ".slide",
  prevBtn: "#prevBtn",
  nextBtn: "#nextBtn",

  productModal: "#productModal",
  closeModalBtn: "#closeModalBtn",
  modalImage: "#modalImage",
  modalBadge: "#modalBadge",
  modalTitle: "#modalTitle",
  modalDescription: "#modalDescription",
  modalPrice: "#modalPrice",
  modalAddBtn: "#modalAddBtn",

  cartBtn: "#cartBtn",
  cartCount: "#cartCount",
  cartDrawer: "#cartDrawer",
  closeCartBtn: "#closeCartBtn",
  drawerBackdrop: "#drawerBackdrop",
  cartItems: "#cartItems",
  cartEmpty: "#cartEmpty",
  cartTotal: "#cartTotal",
  checkoutBtn: "#checkoutBtn",
  clearCartBtn: "#clearCartBtn"
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const elements = {};

document.addEventListener("DOMContentLoaded", init);

function init() {
  cacheElements();
  loadCart();
  bindEvents();
  renderMenu();
  renderCart();
  initSlider();
  updateFloatingButtons();
}

function cacheElements() {
  Object.entries(selectors).forEach(([key, selector]) => {
    elements[key] = selector.startsWith(".") ? $$(selector) : $(selector);
  });
}

function bindEvents() {
  let searchTimeout = null;

  elements.searchInput?.addEventListener("input", () => {
    renderMenu();

    if (getSearchQuery() !== "") {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        const headerOffset = 190;
        const elementPosition = elements.menuContainer.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }, 500);
    }
  });

  elements.searchInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      elements.searchInput.blur();

      if (getSearchQuery() !== "") {
        clearTimeout(searchTimeout);
        const headerOffset = 190;
        const elementPosition = elements.menuContainer.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    }
  });

  elements.categoryItems?.forEach((item) => {
    item.addEventListener("click", () => handleCategoryClick(item));
  });

  elements.closeModalBtn?.addEventListener("click", closeProductModal);

  elements.productModal?.addEventListener("click", (event) => {
    if (event.target === elements.productModal) {
      closeProductModal();
    }
  });

  elements.modalAddBtn?.addEventListener("click", () => {
    if (!state.selectedProduct) return;

    addToCart(state.selectedProduct);
    closeProductModal();
    openCart();
  });

  elements.darkModeBtn?.addEventListener("click", toggleDarkMode);
  elements.topBtn?.addEventListener("click", scrollToTop);
  elements.brand?.forEach((brandEl) => {
    brandEl.addEventListener("click", (e) => {
      e.preventDefault();
      scrollToTop();
    });
  });
  elements.scrollHint?.addEventListener("click", scrollToBottom);
  elements.mapBtn?.addEventListener("click", () => scrollToElement(elements.mapSection));
  elements.menuBtn?.addEventListener("click", () => scrollToElement(elements.menuStart));
  elements.closeCartBtn?.addEventListener("click", closeCart);
  elements.drawerBackdrop?.addEventListener("click", closeCart);
  elements.clearCartBtn?.addEventListener("click", clearCart);
  elements.prevBtn?.addEventListener("click", previousSlide);
  elements.nextBtn?.addEventListener("click", nextSlide);
  elements.cartBtn?.addEventListener("click", openCart);

  window.addEventListener("scroll", updateFloatingButtons);
  window.addEventListener("resize", updateFloatingButtons);

  elements.categoryItems?.forEach((item) => {
    item.addEventListener("click", () => handleCategoryClick(item));
  });

  window.addEventListener("scroll", handleScrollSpy);

}

function handleCategoryClick(selectedItem) {
  const filter = selectedItem.dataset.filter || "all";

  elements.categoryItems.forEach((item) => item.classList.remove("active"));
  selectedItem.classList.add("active");

  selectedItem.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });

  state.isCategoryClickScrolling = true;

  if (filter === "all") {
    const headerOffset = 190;
    const elementPosition = elements.menuContainer.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth"
    });
  } else {
    const sectionEl = document.getElementById(`section-${filter}`);
    if (sectionEl) {
      const headerOffset = 190;
      const elementPosition = sectionEl.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  }

  setTimeout(() => {
    state.isCategoryClickScrolling = false;
  }, 800);
}

function handleScrollSpy() {
  if (state.isCategoryClickScrolling || getSearchQuery() !== "") return;

  const scrollPosition = window.scrollY + 195;
  const sections = document.querySelectorAll(".menu-section");
  if (!sections.length) return;

  let currentFilter = "all";
  const firstSectionTop = sections[0].getBoundingClientRect().top + window.pageYOffset;

  if (scrollPosition >= firstSectionTop) {
    sections.forEach(section => {
      const sectionTop = section.getBoundingClientRect().top + window.pageYOffset;
      if (scrollPosition >= sectionTop - 5) {
        currentFilter = section.id.replace("section-", "");
      }
    });
  }

  elements.categoryItems.forEach(item => {
    if (item.dataset.filter === currentFilter) {
      if (!item.classList.contains("active")) {
        elements.categoryItems.forEach(i => i.classList.remove("active"));
        item.classList.add("active");
        item.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      }
    }
  });
}

function renderMenu() {
  const query = getSearchQuery();
  let totalVisibleItems = 0;

  elements.menuContainer.innerHTML = "";

  menuData.forEach((section) => {
    const filteredItems = section.items.filter((item) => matchesSearch(item, query));

    if (!filteredItems.length) return;

    totalVisibleItems += filteredItems.length;
    elements.menuContainer.appendChild(createSection(section, filteredItems));
  });

  elements.emptyMessage.style.display = totalVisibleItems ? "none" : "block";
  updateFloatingButtons();
}

function getSearchQuery() {
  return elements.searchInput.value.trim().toLocaleLowerCase("tr");
}

function matchesSearch(item, query) {
  if (!query) return true;

  const [name] = item;

  return name.toLocaleLowerCase("tr").includes(query);
}

function createSection(section, items) {
  const sectionElement = document.createElement("section");
  sectionElement.className = "menu-section";
  sectionElement.id = `section-${section.id}`;

  const title = document.createElement("h2");
  title.className = "section-title";
  title.textContent = section.title;

  const grid = document.createElement("div");
  grid.className = "menu-grid";

  items.forEach((item) => {
    grid.appendChild(createMenuItem(item));
  });

  sectionElement.append(title, grid);

  return sectionElement;
}

function createMenuItem(item) {
  const [name, description, price, badge, badgeClass, imageUrl] = item;

  const article = document.createElement("article");
  article.className = "menu-item";

  article.innerHTML = `
        <div class="item-image">
            <img src="${imageUrl}" alt="${name}" loading="lazy">
        </div>

        <div class="item-info">
            <div class="item-title-row">
                <h3>${name}</h3>
                ${badge ? `<span class="badge ${badgeClass}">${badge}</span>` : ""}
            </div>
            <p>${description}</p>

            <div class="item-bottom">
                <span class="price">${price}</span>
                <button class="add-cart-btn" type="button">Sepete Ekle</button>
            </div>
        </div>
    `;

  article.addEventListener("click", () => openProductModal(item));

  article.querySelector(".add-cart-btn").addEventListener("click", (event) => {
    event.stopPropagation();
    addToCart(item);
    openCart();
  });

  return article;
}

function toggleDarkMode() {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");
  elements.darkModeBtn.textContent = isDark ? "☀️" : "🌙";
}

function scrollToElement(element) {
  element?.scrollIntoView({ behavior: "smooth" });
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function scrollToBottom() {
  window.scrollTo({
    top: document.documentElement.scrollHeight,
    behavior: "smooth"
  });
}

function updateFloatingButtons() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const windowHeight = window.innerHeight;
  const fullHeight = Math.max(
    document.body.scrollHeight,
    document.documentElement.scrollHeight
  );

  const nearBottom = scrollTop + windowHeight >= fullHeight - 120;

  if (elements.topBtn) {
    elements.topBtn.style.display = scrollTop > 500 ? "block" : "none";
  }

  if (elements.scrollHint) {
    elements.scrollHint.classList.toggle("hide", nearBottom);
  }
}

function initSlider() {
  showSlide(state.currentSlide);
  state.sliderTimer = window.setInterval(nextSlide, 4500);
}

function showSlide(index) {
  elements.slides.forEach((slide) => slide.classList.remove("active"));
  elements.slides[index]?.classList.add("active");
}

function nextSlide() {
  state.currentSlide = (state.currentSlide + 1) % elements.slides.length;
  showSlide(state.currentSlide);
}

function previousSlide() {
  state.currentSlide =
    (state.currentSlide - 1 + elements.slides.length) % elements.slides.length;

  showSlide(state.currentSlide);
}

function openProductModal(product) {
  const [name, description, price, badge, badgeClass, imageUrl] = product;

  state.selectedProduct = product;

  elements.modalImage.src = imageUrl;
  elements.modalImage.alt = name;
  elements.modalTitle.textContent = name;
  elements.modalDescription.textContent = description;
  elements.modalPrice.textContent = price;
  elements.modalBadge.innerHTML = badge
    ? `<span class="${badgeClass}">${badge}</span>`
    : "";

  elements.productModal.classList.add("show");

  if (elements.scrollHint) {
    elements.scrollHint.style.display = "none";
  }
}

function closeProductModal() {
  elements.productModal.classList.remove("show");
  state.selectedProduct = null;

  if (elements.scrollHint) {
    elements.scrollHint.style.display = "flex";
  }
}

function addToCart(product) {
  const [name, description, price, badge, badgeClass, imageUrl] = product;

  const existing = state.cart.find((item) => item.name === name);

  if (existing) {
    existing.quantity += 1;
  } else {
    state.cart.push({
      name,
      description,
      price,
      imageUrl,
      quantity: 1
    });
  }

  saveCart();
  renderCart();
}

function removeFromCart(productName) {
  state.cart = state.cart.filter((item) => item.name !== productName);

  saveCart();
  renderCart();
}

function updateQuantity(productName, change) {
  const item = state.cart.find((cartItem) => cartItem.name === productName);

  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    removeFromCart(productName);
    return;
  }

  saveCart();
  renderCart();
}

function clearCart() {
  state.cart = [];

  saveCart();
  renderCart();
}

function renderCart() {
  elements.cartItems.innerHTML = "";

  state.cart.forEach((item) => {
    elements.cartItems.appendChild(createCartItem(item));
  });

  const itemCount = getCartItemCount();
  const total = getCartTotal();

  elements.cartCount.textContent = itemCount;
  elements.cartTotal.textContent = `${total} ₺`;
  elements.cartEmpty.classList.toggle("show", itemCount === 0);
  elements.checkoutBtn.classList.toggle("disabled", itemCount === 0);
  elements.checkoutBtn.href = createWhatsappOrderUrl();
}

function createCartItem(item) {
  const element = document.createElement("div");
  element.className = "cart-item";

  element.innerHTML = `
        <img src="${item.imageUrl}" alt="${item.name}">

        <div>
            <h3>${item.name}</h3>
            <small>${item.price}</small>

            <div class="cart-item-actions">
                <div class="qty-control">
                    <button type="button">−</button>
                    <strong>${item.quantity}</strong>
                    <button type="button">+</button>
                </div>

                <button class="remove-btn" type="button">Sil</button>
            </div>
        </div>
    `;

  const [decreaseBtn, increaseBtn] = element.querySelectorAll(".qty-control button");

  decreaseBtn.addEventListener("click", () => updateQuantity(item.name, -1));
  increaseBtn.addEventListener("click", () => updateQuantity(item.name, 1));

  element.querySelector(".remove-btn").addEventListener("click", () => {
    removeFromCart(item.name);
  });

  return element;
}

function openCart() {
  elements.cartDrawer.classList.add("show");
  elements.drawerBackdrop.classList.add("show");

  // 👇/// sepet açılınc aaşağı kaydırı gizle 
  if (elements.scrollHint) {
    elements.scrollHint.style.display = "none";
  }
}

function closeCart() {
  elements.cartDrawer.classList.remove("show");
  elements.drawerBackdrop.classList.remove("show");

  // 👇 sepet kapanınca aşağı kaydırı tekrar göster
  if (elements.scrollHint) {
    elements.scrollHint.style.display = "flex";
  }
}

function getCartItemCount() {
  return state.cart.reduce((total, item) => total + item.quantity, 0);
}

function getCartTotal() {
  return state.cart.reduce((total, item) => {
    return total + parsePrice(item.price) * item.quantity;
  }, 0);
}

function parsePrice(price) {
  return Number(String(price).replace(/[^\d]/g, "")) || 0;
}

function createWhatsappOrderUrl() {
  if (!state.cart.length) return "#";

  const lines = [
    "Merhaba Ahmet Kafe, sipariş vermek istiyorum:",
    "",
    ...state.cart.map((item) => `• ${item.quantity} x ${item.name} - ${item.price}`),
    "",
    `Toplam: ${getCartTotal()} ₺`
  ];

  return `https://wa.me/${CAFE_PHONE}?text=${encodeURIComponent(lines.join("\n"))}`;
}

function saveCart() {
  localStorage.setItem("ahmetKafeCart", JSON.stringify(state.cart));
}

function loadCart() {
  try {
    state.cart = JSON.parse(localStorage.getItem("ahmetKafeCart")) || [];
  } catch {
    state.cart = [];
  }
}

function enableMobileDrawerSwipe() {
  if (!elements.cartDrawer) return;

  let startY = 0;
  let currentY = 0;
  let isDragging = false;

  elements.cartDrawer.addEventListener("touchstart", (event) => {
    startY = event.touches[0].clientY;
    isDragging = true;
  });

  elements.cartDrawer.addEventListener("touchmove", (event) => {
    if (!isDragging) return;

    currentY = event.touches[0].clientY;
    const diff = currentY - startY;

    if (diff > 0) {
      elements.cartDrawer.style.transition = "none";
      elements.cartDrawer.style.transform = `translateY(${diff}px)`;
    }
  });

  elements.cartDrawer.addEventListener("touchend", () => {
    if (!isDragging) return;

    const diff = currentY - startY;

    elements.cartDrawer.style.transition = "";
    elements.cartDrawer.style.transform = "";

    if (diff > 120) {
      closeCart();
    }

    isDragging = false;
    startY = 0;
    currentY = 0;
  });
}