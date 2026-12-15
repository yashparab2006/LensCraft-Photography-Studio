(() => {
  const bagToggle = document.getElementById("bagToggle");
  const bagCount = document.getElementById("bagCount");
  const cartDrawer = document.getElementById("cartDrawer");
  const cartClose = document.getElementById("cartClose");
  const cartItemsEl = document.getElementById("cartItems");
  const cartTotalEl = document.getElementById("cartTotal");
  const cartCheckout = document.getElementById("cartCheckout");
  const cartStatus = document.getElementById("cartStatus");
  const storeButtons = document.querySelectorAll(".store_btn");

  if (!cartDrawer || !cartItemsEl || !cartTotalEl || !bagCount) return;

  let cart = [];

  function openCart() {
    cartDrawer.classList.add("open");
    cartDrawer.setAttribute("aria-hidden", "false");
  }

  function closeCart() {
    cartDrawer.classList.remove("open");
    cartDrawer.setAttribute("aria-hidden", "true");
  }

  function renderCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    bagCount.textContent = String(totalItems);
    cartTotalEl.textContent = `$${totalPrice}`;

    if (!cart.length) {
      cartItemsEl.innerHTML =
        '<p class="cart_empty">Your bag is empty. Add a print or session from the Store.</p>';
      return;
    }

    cartItemsEl.innerHTML = cart
      .map(
        (item) => `
      <div class="cart_item" data-id="${item.id}">
        <div class="cart_item_info">
          <h4>${item.name}</h4>
          <span>$${item.price} each</span>
        </div>
        <div class="cart_item_controls">
          <button type="button" class="qty_btn" data-action="dec" aria-label="Decrease quantity">-</button>
          <span>${item.qty}</span>
          <button type="button" class="qty_btn" data-action="inc" aria-label="Increase quantity">+</button>
          <button type="button" class="remove_btn" data-action="remove" aria-label="Remove item">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>
      </div>`
      )
      .join("");
  }

  storeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const name = btn.dataset.name;
      const price = Number(btn.dataset.price || 0);
      if (!id || !name) return;

      const existing = cart.find((item) => item.id === id);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ id, name, price, qty: 1 });
      }

      if (cartStatus) cartStatus.textContent = "";
      renderCart();
      openCart();
      if (window.showToast) window.showToast(`Added "${name}" to bag`);
    });
  });

  cartItemsEl.addEventListener("click", (event) => {
    const actionBtn = event.target.closest("button[data-action]");
    if (!actionBtn) return;
    const itemEl = actionBtn.closest(".cart_item");
    if (!itemEl) return;
    const id = itemEl.dataset.id;
    const item = cart.find((entry) => entry.id === id);
    if (!item) return;

    const action = actionBtn.dataset.action;
    if (action === "inc") {
      item.qty += 1;
    } else if (action === "dec") {
      item.qty -= 1;
      if (item.qty <= 0) {
        cart = cart.filter((entry) => entry.id !== id);
      }
    } else if (action === "remove") {
      cart = cart.filter((entry) => entry.id !== id);
    }
    renderCart();
  });

  if (bagToggle) {
    bagToggle.addEventListener("click", openCart);
  }
  if (cartClose) {
    cartClose.addEventListener("click", closeCart);
  }
  if (cartCheckout) {
    cartCheckout.addEventListener("click", () => {
      if (!cart.length) {
        if (cartStatus) cartStatus.textContent = "Add at least one item before requesting.";
        return;
      }
      if (cartStatus) {
        cartStatus.textContent = "Request sent! We will email your booking/print details.";
      }
      cart = [];
      renderCart();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && cartDrawer.classList.contains("open")) {
      closeCart();
    }
  });
})();
