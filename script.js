const PRODUCTS = [
  {
    id: "ose-dudu",
    name: "Ose Dudu Black Soap Cleanser",
    category: "Cleansers",
    origin: "Ibadan Botanicals",
    description:
      "Traditional African black soap infused with wild honey, aloe vera, and camwood for clear, balanced skin.",
    price: 12500,
    image:
      "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "pawpaw-oat",
    name: "Pawpaw & Oat Gentle Gel Wash",
    category: "Cleansers",
    origin: "Lagos Enzyme Blend",
    description:
      "Soft papaya enzyme and colloidal oat cleanser that melts away excess oil while keeping skin calm.",
    price: 14000,
    image:
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "aloe-neem",
    name: "Aloe & Neem Purifying Wash",
    category: "Cleansers",
    origin: "Ogun Leaf Extract",
    description:
      "Refreshing daily gel wash with Nigerian neem leaf and fresh aloe to unclog pores and soothe blemishes.",
    price: 11500,
    image:
      "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "zobo-serum",
    name: "Zobo & Vitamin C Glow Serum",
    category: "Serums",
    origin: "Lagos Lab Blend",
    description:
      "Brightening hibiscus flower and stabilized vitamin C serum to fade dark spots and boost natural radiance.",
    price: 24000,
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "niacinamide-licorice",
    name: "Niacinamide & Licorice Serum",
    category: "Serums",
    origin: "Tone-Evening Actives",
    description:
      "Silky 5% niacinamide and licorice root serum formulated to refine texture and calm hyperpigmentation.",
    price: 22500,
    image:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "rosehip-baobab",
    name: "Rosehip & Baobab Barrier Drops",
    category: "Serums",
    origin: "Cold-Pressed Actives",
    description:
      "Nutrient-rich facial oil serum with baobab and rosehip seed to restore bounce and overnight glow.",
    price: 25000,
    image:
      "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "ori-shea",
    name: "Ori Whipped Shea Moisturizer",
    category: "Moisturizers",
    origin: "Kwara Unrefined Shea",
    description:
      "Pure unrefined Nigerian shea butter whipped with baobab oil for rich, non-greasy daily hydration.",
    price: 16500,
    image:
      "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "turmeric-honey",
    name: "Turmeric & Honey Night Cream",
    category: "Moisturizers",
    origin: "Jos Highland Roots",
    description:
      "Restorative evening cream with Nigerian turmeric root and raw honey to calm and even skin tone.",
    price: 18000,
    image:
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "coconut-marula",
    name: "Coconut & Marula Dewy Cream",
    category: "Moisturizers",
    origin: "Lightweight Hydration",
    description:
      "Breathable gel-cream moisturizer with virgin coconut water and marula oil for humid days.",
    price: 17500,
    image:
      "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "moringa-elixir",
    name: "Moringa & Baobab Body Elixir",
    category: "Body Care",
    origin: "Cold-Pressed Oils",
    description:
      "Fast-absorbing moringa seed and baobab body oil that locks in moisture with a warm, silky finish.",
    price: 19500,
    image:
      "https://images.unsplash.com/photo-1600428853876-fb5a850b444f?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "shea-cocoa-butter",
    name: "Raw Shea & Cocoa Body Butter",
    category: "Body Care",
    origin: "Ondo Cocoa & Shea",
    description:
      "Velvety whipped body butter blending Ondo cocoa butter and raw shea for deeply nourished skin.",
    price: 15500,
    image:
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "sun-veil-spf",
    name: "Lagos Sun Veil SPF 50",
    category: "Sunscreens",
    origin: "Melanin-Safe Formula",
    description:
      "Zero-white-cast, lightweight broad-spectrum sunscreen designed for humid Nigerian weather.",
    price: 21000,
    image:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80",
  },
];

const GLOW_TRIO = {
  id: "lagos-glow-trio",
  name: "The Lagos Glow Trio",
  category: "Routine Set",
  price: 45000,
  image:
    "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=80",
};

const CART_KEY = "boma_beauty_cart";

function formatNaira(amount) {
  return `₦${Number(amount).toLocaleString("en-NG")}`;
}

function getCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(item) {
  const cart = getCart();
  const existing = cart.find((entry) => entry.id === item.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: item.id,
      name: item.name,
      category: item.category,
      price: item.price,
      image: item.image,
      qty: 1,
    });
  }
  saveCart(cart);
}

function updateCartBadge() {
  const cart = getCart();
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll(".cart-count").forEach((badge) => {
    badge.textContent = totalItems;
  });
}

// Mobile hamburger menu
const menuToggle = document.querySelector(".menu-toggle");
const navContent = document.querySelector(".nav-content");
if (menuToggle && navContent) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navContent.classList.toggle("open");
    menuToggle.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
  });

  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      navContent.classList.remove("open");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Global search bar behavior
const searchForm = document.querySelector(".search-bar");
const searchInput = document.querySelector(".search-bar input");

// Shop page rendering
const shopGrid = document.getElementById("shopGrid");
if (shopGrid) {
  const filterButtons = document.querySelectorAll(".filter-btn");
  let activeCategory = "All";

  const params = new URLSearchParams(window.location.search);
  const initialQuery = params.get("q");
  if (initialQuery && searchInput) {
    searchInput.value = initialQuery;
  }

  function renderShop() {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    const filtered = PRODUCTS.filter((item) => {
      const matchesCat =
        activeCategory === "All" || item.category === activeCategory;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });

    if (filtered.length === 0) {
      shopGrid.innerHTML =
        '<p class="shop-empty">No skincare products match your search. Try another keyword or category.</p>';
      return;
    }

    shopGrid.innerHTML = filtered
      .map(
        (item) => `
          <article class="product-card">
            <div class="product-media">
              <img src="${item.image}" alt="${item.name}" loading="lazy" />
              <span class="price-tag">${formatNaira(item.price)}</span>
            </div>
            <div class="product-body">
              <div class="product-meta">
                <span class="product-category">${item.category}</span>
                <span class="product-origin">${item.origin}</span>
              </div>
              <h3>${item.name}</h3>
              <p>${item.description}</p>
              <div class="product-footer">
                <span class="product-price">${formatNaira(item.price)}</span>
                <button class="add-to-cart" type="button" data-id="${item.id}">
                  <i class="fa-solid fa-bag-shopping"></i> Add to Cart
                </button>
              </div>
            </div>
          </article>
        `,
      )
      .join("");

    shopGrid.querySelectorAll(".add-to-cart").forEach((btn) => {
      btn.addEventListener("click", () => {
        const product = PRODUCTS.find((p) => p.id === btn.dataset.id);
        if (!product) return;
        addToCart(product);
        btn.classList.add("added");
        btn.innerHTML = '<i class="fa-solid fa-check"></i> Added';
        setTimeout(() => {
          btn.classList.remove("added");
          btn.innerHTML =
            '<i class="fa-solid fa-bag-shopping"></i> Add to Cart';
        }, 1200);
      });
    });
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      button.classList.add("active");
      activeCategory = button.dataset.category;
      renderShop();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", renderShop);
  }
  if (searchForm) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      renderShop();
    });
  }

  renderShop();
} else if (searchForm && searchInput) {
  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = searchInput.value.trim();
    window.location.href = q
      ? `shop.html?q=${encodeURIComponent(q)}`
      : "shop.html";
  });
}

// Featured Lagos Glow Trio button
const spotlightCta = document.querySelector(".spotlight-cta");
if (spotlightCta) {
  spotlightCta.addEventListener("click", () => {
    addToCart(GLOW_TRIO);
    spotlightCta.innerHTML = '<i class="fa-solid fa-check"></i> Routine Added';
    setTimeout(() => {
      spotlightCta.innerHTML =
        '<i class="fa-solid fa-bag-shopping"></i> Add Full Routine';
    }, 1400);
  });
}

// Cart page rendering & calculation
const cartItemsEl = document.getElementById("cartItems");
if (cartItemsEl) {
  const subtotalEl = document.getElementById("cartSubtotal");
  const deliveryEl = document.getElementById("cartDelivery");
  const totalEl = document.getElementById("cartTotal");
  const itemCountEl = document.getElementById("cartItemCount");
  const deliverySelect = document.getElementById("deliveryZone");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const checkoutBtn = document.getElementById("checkoutBtn");
  const whatsappOrderBtn = document.getElementById("whatsappOrderBtn");
  const checkoutMsg = document.getElementById("checkoutMsg");
  const paymentMethodEl = document.getElementById("paymentMethod");
  const bankBoxEl = document.getElementById("bankBox");
  const copyAcctBtn = document.getElementById("copyAcctBtn");
  const acctNumberEl = document.getElementById("acctNumber");
  const customerNameEl = document.getElementById("customerName");
  const customerPhoneEl = document.getElementById("customerPhone");
  const customerAddressEl = document.getElementById("customerAddress");

  function toggleBankBox() {
    if (!bankBoxEl || !paymentMethodEl) return;
    bankBoxEl.style.display =
      paymentMethodEl.value === "Bank Transfer" ? "block" : "none";
  }

  if (paymentMethodEl) {
    paymentMethodEl.addEventListener("change", toggleBankBox);
    toggleBankBox();
  }

  if (copyAcctBtn && acctNumberEl) {
    copyAcctBtn.addEventListener("click", () => {
      navigator.clipboard?.writeText(acctNumberEl.textContent.trim());
      copyAcctBtn.textContent = "Copied!";
      setTimeout(() => {
        copyAcctBtn.textContent = "Copy";
      }, 1400);
    });
  }

  function renderCart() {
    const cart = getCart();
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    if (itemCountEl) {
      itemCountEl.textContent = `${totalQty} ${totalQty === 1 ? "item" : "items"}`;
    }

    if (cart.length === 0) {
      cartItemsEl.innerHTML = `
        <div class="cart-empty">
          <i class="fa-solid fa-bag-shopping"></i>
          <h3>Your cart is empty</h3>
          <p>Explore our Nigerian botanical skincare collection to start your routine.</p>
          <a href="shop.html" class="btn btn-primary">Browse Skincare</a>
        </div>
      `;
      subtotalEl.textContent = formatNaira(0);
      deliveryEl.textContent = formatNaira(0);
      totalEl.textContent = formatNaira(0);
      if (checkoutBtn) checkoutBtn.disabled = true;
      if (whatsappOrderBtn) whatsappOrderBtn.disabled = true;
      if (clearCartBtn) clearCartBtn.style.display = "none";
      return;
    }

    if (checkoutBtn) checkoutBtn.disabled = false;
    if (whatsappOrderBtn) whatsappOrderBtn.disabled = false;
    if (clearCartBtn) clearCartBtn.style.display = "inline-flex";

    cartItemsEl.innerHTML = cart
      .map(
        (item) => `
          <article class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-img" />
            <div class="cart-item-info">
              <span class="cart-item-cat">${item.category}</span>
              <h3>${item.name}</h3>
              <p class="cart-item-unit">${formatNaira(item.price)} each</p>
            </div>
            <div class="cart-qty">
              <button type="button" class="qty-btn" data-action="dec" data-id="${item.id}" aria-label="Decrease quantity">-</button>
              <span>${item.qty}</span>
              <button type="button" class="qty-btn" data-action="inc" data-id="${item.id}" aria-label="Increase quantity">+</button>
            </div>
            <div class="cart-item-total">
              <strong>${formatNaira(item.price * item.qty)}</strong>
              <button type="button" class="remove-btn" data-id="${item.id}">
                <i class="fa-solid fa-trash-can"></i> Remove
              </button>
            </div>
          </article>
        `,
      )
      .join("");

    const zoneFee = deliverySelect ? Number(deliverySelect.value) : 2500;
    const deliveryFee = subtotal >= 50000 ? 0 : zoneFee;
    const grandTotal = subtotal + deliveryFee;

    subtotalEl.textContent = formatNaira(subtotal);
    deliveryEl.textContent =
      deliveryFee === 0 ? "Free (₦50,000+ order)" : formatNaira(deliveryFee);
    totalEl.textContent = formatNaira(grandTotal);

    cartItemsEl.querySelectorAll(".qty-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const updated = getCart();
        const target = updated.find((i) => i.id === btn.dataset.id);
        if (!target) return;
        if (btn.dataset.action === "inc") {
          target.qty += 1;
        } else {
          target.qty -= 1;
        }
        const cleaned = updated.filter((i) => i.qty > 0);
        saveCart(cleaned);
        renderCart();
      });
    });

    cartItemsEl.querySelectorAll(".remove-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cleaned = getCart().filter((i) => i.id !== btn.dataset.id);
        saveCart(cleaned);
        renderCart();
      });
    });
  }

  if (deliverySelect) {
    deliverySelect.addEventListener("change", renderCart);
  }

  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      saveCart([]);
      if (checkoutMsg) checkoutMsg.textContent = "";
      renderCart();
    });
  }

  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      const cart = getCart();
      if (cart.length === 0) return;

      const name = customerNameEl?.value.trim();
      const phone = customerPhoneEl?.value.trim();
      const address = customerAddressEl?.value.trim();

      if (!name || !phone || !address) {
        if (checkoutMsg) {
          checkoutMsg.classList.add("error");
          checkoutMsg.textContent =
            "Please enter your name, phone number, and delivery address to complete your order.";
        }
        return;
      }

      const method = paymentMethodEl ? paymentMethodEl.value : "Bank Transfer";
      const totalText = totalEl.textContent;
      const orderRef = `BB-${Math.floor(100000 + Math.random() * 900000)}`;

      saveCart([]);
      renderCart();

      if (checkoutMsg) {
        checkoutMsg.classList.remove("error");
        checkoutMsg.textContent = `Order ${orderRef} confirmed for ${name}! Total: ${totalText} (${method}). Our Lagos team will contact ${phone} shortly.`;
      }
    });
  }

  if (whatsappOrderBtn) {
    whatsappOrderBtn.addEventListener("click", () => {
      const cart = getCart();
      if (cart.length === 0) return;

      const lines = cart.map(
        (item, idx) =>
          `${idx + 1}. ${item.name} x${item.qty} — ${formatNaira(item.price * item.qty)}`,
      );
      const method = paymentMethodEl ? paymentMethodEl.value : "Bank Transfer";
      const name = customerNameEl?.value.trim() || "Not provided";
      const phone = customerPhoneEl?.value.trim() || "Not provided";
      const address = customerAddressEl?.value.trim() || "Not provided";

      const message = [
        "Hello Boma_Beauty! I would like to place an order:",
        "",
        ...lines,
        "",
        `Subtotal: ${subtotalEl.textContent}`,
        `Delivery: ${deliveryEl.textContent}`,
        `Total: ${totalEl.textContent}`,
        `Payment Method: ${method}`,
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Address: ${address}`,
      ].join("\n");

      const waUrl = `https://wa.me/2347068935590?text=${encodeURIComponent(message)}`;
      window.open(waUrl, "_blank", "noopener");
    });
  }

  renderCart();
}

// Newsletter form
const newsletterForm = document.getElementById("newsletterForm");
const newsletterNote = document.getElementById("newsletterNote");
if (newsletterForm && newsletterNote) {
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    newsletterNote.textContent =
      "Welcome to Boma_Beauty! Check your inbox for 10% off.";
    newsletterForm.reset();
  });
}

updateCartBadge();
