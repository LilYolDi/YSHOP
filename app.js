
const products = [
  {
    id: "p1",
    name: "Мягкий худи Cloud",
    category: "Одежда",
    price: 1290,
    badge: "ХИТ",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: "p2",
    name: "Сумка Mini Rose",
    category: "Аксессуары",
    price: 890,
    badge: "NEW",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: "p3",
    name: "Увлажняющий уход",
    category: "Красота",
    price: 540,
    badge: "ПОПУЛЯРНО",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: "p4",
    name: "Беспроводные наушники",
    category: "Электроника",
    price: 1890,
    badge: "",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: "p5",
    name: "Ароматическая свеча",
    category: "Для дома",
    price: 390,
    badge: "NEW",
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: "p6",
    name: "Очки Soft Mood",
    category: "Аксессуары",
    price: 620,
    badge: "",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: "p7",
    name: "Базовая футболка",
    category: "Одежда",
    price: 490,
    badge: "",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: "p8",
    name: "Настольная лампа",
    category: "Для дома",
    price: 1150,
    badge: "",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: "p9",
    name: "Мини-колонка",
    category: "Электроника",
    price: 990,
    badge: "",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: "p10",
    name: "Набор кистей",
    category: "Красота",
    price: 450,
    badge: "",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: "p11",
    name: "Украшение Pearl",
    category: "Аксессуары",
    price: 760,
    badge: "NEW",
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: "p12",
    name: "Декоративная ваза",
    category: "Для дома",
    price: 680,
    badge: "",
    image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=700&q=85"
  }
];

const $ = (selector, root = document) =>
  root.querySelector(selector);

const $$ = (selector, root = document) =>
  [...root.querySelectorAll(selector)];

const money = value =>
  `${Number(value).toLocaleString("uk-UA")} ₴`;

let cart = JSON.parse(localStorage.getItem("pinkCart") || "[]");
let favorites = JSON.parse(
  localStorage.getItem("pinkFavorites") || "[]"
);

let category = "Все";
let search = "";
let sort = "featured";
let toastTimer;

function save() {
  localStorage.setItem("pinkCart", JSON.stringify(cart));
  localStorage.setItem(
    "pinkFavorites",
    JSON.stringify(favorites)
  );

  updateCounts();
}

function updateCounts() {
  $("#cartCount").textContent = cart.reduce(
    (n, item) => n + item.quantity,
    0
  );

  $("#favCount").textContent = favorites.length;

  $("#drawerCount").textContent =
    `(${cart.reduce((n, item) => n + item.quantity, 0)})`;
}

function showToast(message) {
  const el = $("#toast");

  el.textContent = message;
  el.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    el.classList.remove("show");
  }, 2200);
}

function renderProducts() {
  let list = products.filter(product => {
    const matchesCategory =
      category === "Все" || product.category === category;

    const matchesSearch =
      (product.name + " " + product.category)
        .toLowerCase()
        .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  if (sort === "price-low") {
    list.sort((a, b) => a.price - b.price);
  }

  if (sort === "price-high") {
    list.sort((a, b) => b.price - a.price);
  }

  if (sort === "name") {
    list.sort((a, b) =>
      a.name.localeCompare(b.name, "ru")
    );
  }

  $("#productTotal").textContent =
    `${list.length} товаров`;

  $("#emptyState").classList.toggle(
    "hidden",
    list.length > 0
  );

  $("#productGrid").innerHTML = list.map(product => `
    <article class="product-card">

      <div class="product-image">
        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
          onerror="this.src='https://placehold.co/600x600/ffe6f0/c65b8b?text=PINK+SHOP'"
        >

        ${
          product.badge
            ? `<span class="product-badge">${product.badge}</span>`
            : ""
        }

        <button
          class="heart-btn ${
            favorites.includes(product.id) ? "active" : ""
          }"
          data-fav="${product.id}"
          aria-label="В избранное"
        >
          ${favorites.includes(product.id) ? "♥" : "♡"}
        </button>
      </div>

      <div class="product-info">

        <span class="product-category">
          ${product.category.toUpperCase()}
        </span>

        <h3>${product.name}</h3>

        <div class="product-bottom">
          <span class="price">
            ${money(product.price)}
          </span>

          <button
            class="add-btn"
            data-add="${product.id}"
            aria-label="Добавить в корзину"
          >+</button>
        </div>

      </div>
    </article>
  `).join("");
}

function setCategory(value) {
  category = value;

  $$("#filterChips .chip").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.category === value
    );
  });

  $$("#categoryGrid .category-card").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.category === value
    );
  });

  renderProducts();
}

function addToCart(id) {
  const item = cart.find(product => product.id === id);

  if (item) {
    item.quantity++;
  } else {
    cart.push({
      id,
      quantity: 1
    });
  }

  save();
  renderCart();
  showToast("Добавлено в корзину ♡");
}

function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter(item => item !== id);
  } else {
    favorites.push(id);
  }

  save();
  renderProducts();
  renderFavorites();

  showToast(
    favorites.includes(id)
      ? "Добавлено в избранное"
      : "Удалено из избранного"
  );
}

function renderCart() {
  const host = $("#cartItems");

  if (!cart.length) {
    host.innerHTML = `
      <div class="drawer-empty">
        <b>♡</b>
        Корзина пока пустая.<br>
        Самое время найти что-нибудь красивое!
      </div>
    `;
  } else {
    host.innerHTML = cart.map(row => {
      const product = products.find(
        item => item.id === row.id
      );

      if (!product) return "";

      return `
        <div class="cart-row">

          <img src="${product.image}" alt="">

          <div>
            <h4>${product.name}</h4>
            <small>${money(product.price)}</small>

            <div class="qty">
              <button
                data-qty="${product.id}"
                data-delta="-1"
              >−</button>

              <span>${row.quantity}</span>

              <button
                data-qty="${product.id}"
                data-delta="1"
              >+</button>
            </div>
          </div>

          <button
            class="remove-btn"
            data-remove="${product.id}"
          >×</button>

        </div>
      `;
    }).join("");
  }

  const total = cart.reduce((sum, row) => {
    const product = products.find(
      item => item.id === row.id
    );

    return sum + product.price * row.quantity;
  }, 0);

  $("#cartTotal").textContent = money(total);
  $("#checkoutTotal").textContent = money(total);
}

function renderFavorites() {
  const host = $("#favoriteItems");

  const items = products.filter(
    product => favorites.includes(product.id)
  );

  if (!items.length) {
    host.innerHTML = `
      <div class="drawer-empty">
        <b>♡</b>
        Здесь пока ничего нет.
      </div>
    `;

    return;
  }

  host.innerHTML = items.map(product => `
    <div class="cart-row">

      <img src="${product.image}" alt="">

      <div>
        <h4>${product.name}</h4>
        <small>${money(product.price)}</small>

        <div class="qty">
          <button data-add="${product.id}">
            В корзину +
          </button>
        </div>
      </div>

      <button
        class="remove-btn"
        data-fav="${product.id}"
      >×</button>

    </div>
  `).join("");
}

function openDrawer(id) {
  closeModal();

  $("#overlay").classList.add("show");

  $$(".drawer").forEach(drawer => {
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
  });

  const drawer = $(id);

  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
}

function closeDrawers() {
  $$(".drawer").forEach(drawer => {
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
  });

  $("#overlay").classList.remove("show");
}

function openModal() {
  if (!cart.length) {
    showToast("Сначала добавь товары в корзину");
    return;
  }

  closeDrawers();
  renderCart();

  $("#checkoutModal").classList.add("show");
}

function closeModal() {
  $("#checkoutModal").classList.remove("show");
}

/* Обработка кнопок */

document.addEventListener("click", event => {

  const add = event.target.closest("[data-add]");

  if (add) {
    addToCart(add.dataset.add);
    return;
  }

  const fav = event.target.closest("[data-fav]");

  if (fav) {
    toggleFavorite(fav.dataset.fav);
    return;
  }

  const qty = event.target.closest("[data-qty]");

  if (qty) {
    const row = cart.find(
      item => item.id === qty.dataset.qty
    );

    if (row) {
      row.quantity += Number(qty.dataset.delta);

      if (row.quantity <= 0) {
        cart = cart.filter(item => item.id !== row.id);
      }
    }

    save();
    renderCart();
    return;
  }

  const remove = event.target.closest("[data-remove]");

  if (remove) {
    cart = cart.filter(
      item => item.id !== remove.dataset.remove
    );

    save();
    renderCart();
    return;
  }

  const chip = event.target.closest("[data-category]");

  if (chip) {
    setCategory(chip.dataset.category);
    return;
  }

  if (event.target.closest("[data-close]")) {
    closeDrawers();
  }

  if (event.target.closest("[data-modal-close]")) {
    closeModal();
  }
});

/* Поиск и сортировка */

$("#searchInput").addEventListener("input", event => {
  search = event.target.value;
  renderProducts();
});

$("#sortSelect").addEventListener("change", event => {
  sort = event.target.value;
  renderProducts();
});

$("#resetFilters").addEventListener("click", () => {
  search = "";
  $("#searchInput").value = "";
  setCategory("Все");
});

/* Открытие корзины */

$("#cartBtn").addEventListener("click", () => {
  renderCart();
  openDrawer("#cartDrawer");
});

/* Открытие избранного */

$("#favoritesBtn").addEventListener("click", () => {
  renderFavorites();
  openDrawer("#favoritesDrawer");
});

$("#overlay").addEventListener("click", closeDrawers);

/* Оформление заказа */

$("#checkoutBtn").addEventListener("click", openModal);

$("#checkoutForm").addEventListener(
  "submit",
  async event => {

    event.preventDefault();

    const form = event.currentTarget;

    const button = form.querySelector(
      'button[type="submit"]'
    );

    const data = Object.fromEntries(
      new FormData(form).entries()
    );

    const items = cart.map(row => {
      const product = products.find(
        item => item.id === row.id
      );

      return {
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: row.quantity
      };
    });

    button.disabled = true;
    button.textContent = "Отправляем...";

    $("#formMessage").textContent = "";

    try {

      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          customer: data,
          items
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Не удалось оформить заказ"
        );
      }

      $("#formMessage").textContent =
        `Заказ ${result.orderId} создан. ` +
        "Это демонстрационный режим: оплата и доставка не подключены.";

      cart = [];

      save();
      renderCart();
      form.reset();

      setTimeout(() => {
        closeModal();
        showToast("Спасибо за заказ! ♡");
        $("#formMessage").textContent = "";
      }, 2600);

    } catch (error) {

      $("#formMessage").textContent = error.message;

    } finally {

      button.disabled = false;
      button.innerHTML =
        'Подтвердить заказ <span>♡</span>';
    }
  }
);

/* Мобильное меню */

$("#menuBtn").addEventListener("click", () => {

  const nav = $(".desktop-nav");

  const isOpen = nav.style.display === "flex";

  nav.style.display = isOpen ? "none" : "flex";
  nav.style.position = "absolute";
  nav.style.top = "65px";
  nav.style.left = "0";
  nav.style.right = "0";
  nav.style.padding = "20px";
  nav.style.background = "white";
  nav.style.flexDirection = "column";
  nav.style.gap = "18px";
});

/* Закрытие окон клавишей Escape */

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeDrawers();
    closeModal();
  }
});

/* Запуск */

$("#year").textContent = new Date().getFullYear();

updateCounts();
renderProducts();
renderCart();
renderFavorites();
