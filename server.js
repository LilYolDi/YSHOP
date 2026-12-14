
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "100kb" }));
app.use(express.static(path.join(__dirname, "public")));

const orders = [];

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    shop: "PINK SHOP"
  });
});

app.post("/api/orders", (req, res) => {
  const { customer, items } = req.body || {};

  if (
    !customer ||
    !customer.name ||
    !customer.phone ||
    !Array.isArray(items) ||
    items.length === 0
  ) {
    return res.status(400).json({
      error: "Заполните имя, телефон и добавьте товары."
    });
  }

  const safeItems = items.map(item => ({
    id: String(item.id || ""),
    name: String(item.name || "").slice(0, 100),
    price: Number(item.price),
    quantity: Math.max(
      1,
      Math.min(99, Number(item.quantity) || 1)
    )
  }));

  if (safeItems.some(item =>
    !item.id ||
    !item.name ||
    !Number.isFinite(item.price) ||
    item.price < 0
  )) {
    return res.status(400).json({
      error: "Некорректные данные товара."
    });
  }

  const total = safeItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const order = {
    id: "PS-" + Date.now().toString(36).toUpperCase(),

    customer: {
      name: String(customer.name).trim(),
      phone: String(customer.phone).trim(),
      email: String(customer.email || "").trim(),
      address: String(customer.address || "").trim()
    },

    items: safeItems,
    total,
    createdAt: new Date().toISOString()
  };

  orders.push(order);

  console.log("Новый заказ:", order);

  res.status(201).json({
    ok: true,
    orderId: order.id,
    message: "Заказ принят."
  });
});

app.get("*", (req, res) => {
  res.sendFile(
    path.join(__dirname, "public", "index.html")
  );
});

app.listen(PORT, () => {
  console.log(`PINK SHOP запущен: ${PORT}`);
});
