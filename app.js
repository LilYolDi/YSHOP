
const products = [
  {id:"p1",name:"Розовая сумка Cloud",category:"Аксессуары",price:1290,badge:"ХИТ",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=85"},
  {id:"p2",name:"Нежный уход Skin Set",category:"Красота",price:890,badge:"NEW",image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85"},
  {id:"p3",name:"Минималистичные наушники",category:"Электроника",price:1590,badge:"ТОП",image:"https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=700&q=85"},
  {id:"p4",name:"Ароматическая свеча",category:"Для дома",price:420,badge:"",image:"https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=85"},
  {id:"p5",name:"Мягкий розовый свитер",category:"Одежда",price:1450,badge:"NEW",image:"https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=700&q=85"},
  {id:"p6",name:"Золотистые серьги",category:"Аксессуары",price:590,badge:"",image:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=700&q=85"},
  {id:"p7",name:"Увлажняющий крем",category:"Красота",price:510,badge:"",image:"https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=700&q=85"},
  {id:"p8",name:"Декоративная ваза",category:"Для дома",price:760,badge:"",image:"https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=700&q=85"},
  {id:"p9",name:"Беспроводная колонка",category:"Электроника",price:1190,badge:"",image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=85"},
  {id:"p10",name:"Базовая футболка",category:"Одежда",price:690,badge:"",image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=85"},
  {id:"p11",name:"Очки Pink Mood",category:"Аксессуары",price:830,badge:"NEW",image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=85"},
  {id:"p12",name:"Настольная лампа",category:"Для дома",price:980,badge:"",image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=85"}
];

const $ = selector => document.querySelector(selector);
const money = value =>
  `${new Intl.NumberFormat("uk-UA").format(value)} ₴`;

let cart = JSON.parse(localStorage.getItem("pinkShopCart") || "[]");
let favorites = JSON.parse(localStorage.getItem("pinkShopFavorites") || "[]");
let activeCategory = "Все товары";
let toastTimer;

function saveState() {
  localStorage.setItem("pinkShopCart", JSON.stringify(cart));
  localStorage.setItem("pinkShopFavorites", JSON.stringify(favorites));
  updateCounters();
}

function updateCounters() {
  $("#cartCount").textContent =
    cart.reduce((sum, item) => sum + item.quantity, 0);

  $("#favoriteCount").textContent = favorites.length;
}

function toast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    el.classList.remove("show");
  }, 2200);
}

function filteredProducts() {
  const query = $("#searchInput").value.trim().toLowerCase();

  let list = products.filter(p =>
    (activeCategory === "Все товары" || p.category === activeCategory) &&
    `${p.name} ${p.category}`.toLowerCase().includes(query)
  );

  const sort = $("#sortSelect").value;

  if (sort === "cheap") list.sort((a,b) => a.price-b.price);
  if (sort === "expensive") list.sort((a,b) => b.price-a.price);
  if (sort === "name") {
    list.sort((a,b) => a.name.localeCompare(b.name, "ru"));
  }

  return list;
}

function renderProducts() {
  const list = filteredProducts();

  $("#emptyState").classList.toggle("hidden", list.length > 0);

  $("#productGrid").innerHTML = list.map(p => `
    <article class="product-card">
      <div class="product-image">
        <img src="${p.image}" alt="${p.name}" loading="lazy">

        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}

        <button
          class="favorite-button ${favorites.includes(p.id) ? "selected" : ""}"
          data-favorite="${p.id}"
          aria-label="В избранное"
        >
          ${favorites.includes(p.id) ? "♥" : "♡"}
        </button>
      </div>

      <div class="product-info">
        <span class="product-category">${p.category}</span>
        <h3>${p.name}</h3>

        <div class="product-bottom">
          <span class="price">${money(p.price)}</span>
          <button class="add-button" data-add="${p.id}">
            + В корзину
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

function addToCart(id) {
  const item = cart.find(x => x.id === id);

  if (item) {
    item.quantity = Math.min(99, item.quantity + 1);
  } else {
    cart.push({id, quantity:1});
  }

  saveState();
  renderCart();
  toast("Добавлено в корзину ♡");
}

function toggleFavorite(id) {
  favorites = favorites.includes(id)
    ? favorites.filter(x => x !== id)
    : [...favorites, id];

  saveState();
  renderProducts();
  renderFavorites();
}

function cartTotal() {
  return cart.reduce((sum, item) => {
    const p = products.find(x => x.id === item.id);
    return sum + (p ? p.price * item.quantity : 0);
  }, 0);
}

function renderCart() {
  const host = $("#cartItems");

  if (!cart.length) {
    host.innerHTML =
      '<p class="empty-state">Корзина пока пустая ♡</p>';
  } else {
    host.innerHTML = cart.map(item => {
      const p = products.find(x => x.id === item.id);
      if (!p) return "";

      return `
        <div class="drawer-item">
          <img src="${p.image}" alt="">

          <div>
            <h4>${p.name}</h4>
            <p>${money(p.price)}</p>

            <div class="quantity-controls">
              <button data-quantity="${p.id}" data-change="-1">−</button>
              <span>${item.quantity}</span>
              <button data-quantity="${p.id}" data-change="1">+</button>
            </div>
          </div>

          <button class="remove-item" data-remove="${p.id}">×</button>
        </div>
      `;
    }).join("");
  }

  $("#cartTotal").textContent = money(cartTotal());
  $("#orderTotal").textContent = money(cartTotal());
}

function renderFavorites() {
  const host = $("#favoriteItems");

  const list = favorites
    .map(id => products.find(p => p.id === id))
    .filter(Boolean);

  host.innerHTML = list.length
    ? list.map(p => `
      <div class="drawer-item">
        <img src="${p.image}" alt="">

        <div>
          <h4>${p.name}</h4>
          <p>${money(p.price)}</p>
          <button class="add-button" data-add="${p.id}">
            + В корзину
          </button>
        </div>

        <button class="remove-item" data-favorite="${p.id}">×</button>
      </div>
    `).join("")
    : '<p class="empty-state">Здесь пока ничего нет ♡</p>';
}

function openDrawer(id) {
  closePanels();
  $("#overlay").classList.add("visible");
  $(id).classList.add("open");
}

function closePanels() {
  document.querySelectorAll(".drawer").forEach(el =>
    el.classList.remove("open")
  );

  $("#orderModal").classList.remove("open");
  $("#overlay").classList.remove("visible");
}

$("#productGrid").addEventListener("click", event => {
  const add = event.target.closest("[data-add]");
  const fav = event.target.closest("[data-favorite]");

  if (add) addToCart(add.dataset.add);
  if (fav) toggleFavorite(fav.dataset.favorite);
});

$("#cartItems").addEventListener("click", event => {
  const qty = event.target.closest("[data-quantity]");
  const remove = event.target.closest("[data-remove]");

  if (qty) {
    const item = cart.find(x => x.id === qty.dataset.quantity);

    if (item) {
      item.quantity = Math.max(
        0,
        item.quantity + Number(qty.dataset.change)
      );
    }

    cart = cart.filter(x => x.quantity > 0);

    saveState();
    renderCart();
  }

  if (remove) {
    cart = cart.filter(x => x.id !== remove.dataset.remove);
    saveState();
    renderCart();
  }
});

$("#favoriteItems").addEventListener("click", event => {
  const add = event.target.closest("[data-add]");
  const fav = event.target.closest("[data-favorite]");

  if (add) addToCart(add.dataset.add);
  if (fav) toggleFavorite(fav.dataset.favorite);
});

$("#categoryList").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  activeCategory = button.dataset.category;

  document.querySelectorAll(".category-chip").forEach(el => {
    el.classList.toggle("active", el === button);
  });

  renderProducts();
});

$("#searchInput").addEventListener("input", renderProducts);
$("#sortSelect").addEventListener("change", renderProducts);

$("#cartOpen").addEventListener("click", () => {
  renderCart();
  openDrawer("#cartDrawer");
});

$("#favoritesOpen").addEventListener("click", () => {
  renderFavorites();
  openDrawer("#favoritesDrawer");
});

$("#overlay").addEventListener("click", closePanels);

document.querySelectorAll("[data-close]").forEach(el => {
  el.addEventListener("click", closePanels);
});

$("#checkoutButton").addEventListener("click", () => {
  if (!cart.length) {
    return toast("Сначала добавь товары в корзину");
  }

  closePanels();

  $("#formMessage").textContent = "";
  $("#orderModal").classList.add("open");
  $("#overlay").classList.add("visible");
});

$("#orderForm").addEventListener("submit", async event => {
  event.preventDefault();

  if (!cart.length) return;

  const form = new FormData(event.currentTarget);

  const payload = {
    customer: {
      name: form.get("name"),
      phone: form.get("phone"),
      comment: form.get("comment")
    },

    items: cart.map(item => {
      const p = products.find(x => x.id === item.id);

      return {
        id: p.id,
        name: p.name,
        price: p.price,
        quantity: item.quantity
      };
    })
  };

  const button = $("#submitOrder");

  button.disabled = true;
  button.textContent = "Отправляем...";
  $("#formMessage").textContent = "";

  try {
    const response = await fetch("/api/orders", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(payload)
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Не удалось отправить заказ");
    }

    cart = [];

    saveState();
    renderCart();
    renderProducts();

    event.currentTarget.reset();
    closePanels();

    toast(`Заказ ${result.orderId} отправлен ♡`);

  } catch (error) {
    $("#formMessage").textContent =
      error.message || "Ошибка соединения с сервером.";

  } finally {
    button.disabled = false;
    button.textContent = "Отправить заказ →";
  }
});

$("#menuToggle").addEventListener("click", () => {
  $("#mainNav").classList.toggle("open");
});

$("#mainNav").addEventListener("click", event => {
  if (event.target.closest("a")) {
    $("#mainNav").classList.remove("open");
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closePanels();
});

$("#year").textContent = new Date().getFullYear();

updateCounters();
renderProducts();
renderCart();
renderFavorites();
