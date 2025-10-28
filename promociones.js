
function currency(n) {
  return new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(n);
}

function getItems() {
  return Array.from(document.querySelectorAll("#items .item")).map((el) => {
    const name = el.dataset.name;
    const price = Number(el.dataset.price);
    const eligible = el.dataset.eligible === "true";
    const qty = Number(el.querySelector(".qty").value || 0);
    return { name, price, eligible, qty };
  });
}

function subtotal(items) {
  return items.reduce((acc, it) => acc + it.price * it.qty, 0);
}

function descuento_2x50(items) {
  let desc = 0;
  for (const it of items) {
    const pares = Math.floor(it.qty / 2);
    desc += pares * (it.price * 0.5);
  }
  return desc;
}

function descuento_3x2(items) {
  let desc = 0;
  for (const it of items) {
    if (!it.eligible) continue;
    const trios = Math.floor(it.qty / 3);
    desc += trios * it.price;
  }
  return desc;
}

function descuento_10mas30k(items) {
  const sub = subtotal(items);
  return sub >= 30000 ? sub * 0.10 : 0;
}

function calcular() {
  const items = getItems();
  const promo = document.querySelector('input[name="promo"]:checked')?.value;

  const sub = subtotal(items);
  let desc = 0;

  switch (promo) {
    case "2x50":
      desc = descuento_2x50(items);
      break;
    case "3x2":
      desc = descuento_3x2(items);
      break;
    case "10mas30k":
      desc = descuento_10mas30k(items);
      break;
  }

  const total = Math.max(0, sub - desc);

  document.getElementById("total-sin").textContent = currency(sub);
  document.getElementById("descuento").textContent = "-" + currency(desc);
  document.getElementById("total-final").textContent = currency(total);
}

document.getElementById("btn-calcular").addEventListener("click", calcular);
document.querySelectorAll('input[name="promo"], .qty').forEach((el) => {
  el.addEventListener("input", calcular);
});
calcular();
