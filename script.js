// Mobile navigation, live cheat-sheet search, and automatic footer year.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", isOpen);
  });
}

const searchInput = document.querySelector(".filter-input");
const cheatItems = document.querySelectorAll(".cheat-item");
const emptyMessage = document.querySelector(".empty-message");

if (searchInput) {
  searchInput.addEventListener("input", () => {
    const searchText = searchInput.value.toLowerCase().trim();
    let visibleCount = 0;

    cheatItems.forEach((item) => {
      const matches = item.textContent.toLowerCase().includes(searchText);
      item.hidden = !matches;
      if (matches) visibleCount++;
    });

    if (emptyMessage) {
      emptyMessage.hidden = visibleCount !== 0;
    }
  });
}

document.querySelectorAll(".year").forEach((element) => {
  element.textContent = new Date().getFullYear();
});
