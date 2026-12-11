// Update cart on load
const products = document.querySelectorAll(".product");
products?.forEach((p) => {
  const title = p.querySelector(".product__title div p").textContent;
  updateView(p, localStorage.getItem(title));
});

// Add to Cart Event Listener
document.querySelector(".add_to_cart")?.addEventListener("click", (e) => {
  const parent = e.target.parentElement;
  const name = parent.querySelector("h1").textContent;

  addItem(name);
});

// Increse by one item
document.querySelectorAll(".plus__button")?.forEach((b) => {
  b.addEventListener("click", (e) => {
    const productInfo = e.target.parentElement.parentElement.parentElement;
    const title = productInfo.querySelector(
      ".product__title div p",
    ).textContent;
    addItem(title);
    updateView(productInfo, localStorage.getItem(title));
  });
});

// Decrese by one item
document.querySelectorAll(".minus__button")?.forEach((b) => {
  b.addEventListener("click", (e) => {
    const productInfo = e.target.parentElement.parentElement.parentElement;
    const title = productInfo.querySelector(
      ".product__title div p",
    ).textContent;
    removeOneItem(title);
    updateView(productInfo, localStorage.getItem(title));
  });
});

// Remove item
document.querySelectorAll(".x__button")?.forEach((x) => {
  x.addEventListener("click", (e) => {
    const product = e.target.parentElement.parentElement;
    const title = product.querySelector(".product__title div p").textContent;
    removeAllItems(title);
    updateView(product, 0);
  });
});

// FUNCTIONS //
function addItem(name) {
  const item = localStorage.getItem(name);

  if (!item) {
    localStorage.setItem(name, 1);
  } else {
    localStorage.setItem(name, Number(item) + 1);
  }
}

function removeOneItem(name) {
  const item = localStorage.getItem(name);

  if (!item || item <= 1) {
    localStorage.setItem(name, 0);
  } else {
    localStorage.setItem(name, Number(item) - 1);
  }
}

function removeAllItems(name) {
  localStorage.setItem(name, 0);
}

function updateView(parent, number) {
  if (number == 0) {
    parent.style.display = "none";
    return;
  }

  const amount = parent.querySelector(".amount");
  const price = parent.querySelector(".product__price div span").textContent;

  amount.textContent = number;
}
