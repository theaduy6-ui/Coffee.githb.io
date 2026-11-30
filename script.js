const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");
const cartCount = document.querySelector(".cart-count");
const orderMessage = document.querySelector(".order-message");
const filterButtons = document.querySelectorAll(".filter-button");
const menuCards = document.querySelectorAll(".menu-card");

let itemCount = 0;
let messageTimer;

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  navigation.classList.toggle("is-open", !isOpen);
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });

    menuCards.forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});

document.querySelectorAll(".add-button").forEach((button) => {
  button.addEventListener("click", () => {
    itemCount += 1;
    cartCount.textContent = String(itemCount);
    cartCount.setAttribute(
      "aria-label",
      `${itemCount} ${itemCount === 1 ? "item" : "items"} in your cart`
    );

    orderMessage.textContent = `${button.dataset.item} added to your order.`;
    window.clearTimeout(messageTimer);
    messageTimer = window.setTimeout(() => {
      orderMessage.textContent = "";
    }, 3000);
  });
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
