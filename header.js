const header = document.querySelector("[data-header]");
const menuButton = document.querySelector("[data-menu-button]");
const mobileMenu = document.querySelector("[data-mobile-menu]");

function setMenuState(isOpen) {
  header.classList.toggle("is-open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
}

menuButton.addEventListener("click", () => {
  setMenuState(!header.classList.contains("is-open"));
});

mobileMenu.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    setMenuState(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMenuState(false);
  }
});

window.matchMedia("(min-width: 981px)").addEventListener("change", (event) => {
  if (event.matches) {
    setMenuState(false);
  }
});

const carousel = document.querySelector("[data-carousel]");

if (carousel) {
  const slides = [...carousel.querySelectorAll("[data-slide]")];
  const dots = [...carousel.querySelectorAll("[data-carousel-dot]")];
  const previousButton = carousel.querySelector("[data-carousel-prev]");
  const nextButton = carousel.querySelector("[data-carousel-next]");
  let activeIndex = 0;

  function setActiveSlide(nextIndex) {
    activeIndex = (nextIndex + slides.length) % slides.length;

    slides.forEach((slide, index) => {
      slide.classList.toggle("is-active", index === activeIndex);
    });

    dots.forEach((dot, index) => {
      const isActive = index === activeIndex;
      dot.classList.toggle("is-active", isActive);
      dot.setAttribute("aria-current", isActive ? "true" : "false");
    });
  }

  previousButton.addEventListener("click", () => setActiveSlide(activeIndex - 1));
  nextButton.addEventListener("click", () => setActiveSlide(activeIndex + 1));

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => setActiveSlide(index));
  });
}

const adCarousel = document.querySelector("[data-ad-carousel]");

if (adCarousel) {
  const slides = [...adCarousel.querySelectorAll("[data-ad-slide]")];
  const dots = [...adCarousel.querySelectorAll("[data-ad-dot]")];
  const previousButton = adCarousel.querySelector("[data-ad-prev]");
  const nextButton = adCarousel.querySelector("[data-ad-next]");
  let activeIndex = 0;

  function setActiveAd(nextIndex) {
    activeIndex = (nextIndex + slides.length) % slides.length;

    slides.forEach((slide, index) => {
      slide.classList.toggle("is-active", index === activeIndex);
    });

    dots.forEach((dot, index) => {
      const isActive = index === activeIndex;
      dot.classList.toggle("is-active", isActive);
      dot.setAttribute("aria-current", isActive ? "true" : "false");
    });
  }

  previousButton.addEventListener("click", () => setActiveAd(activeIndex - 1));
  nextButton.addEventListener("click", () => setActiveAd(activeIndex + 1));

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => setActiveAd(index));
  });
}

const catalog = document.querySelector("[data-catalog]");

if (catalog) {
  const products = [...catalog.querySelectorAll("[data-product]")];
  const filterInputs = [...catalog.querySelectorAll("[data-filter]")];
  const queryInput = catalog.querySelector("[data-catalog-query]");
  const clearButton = catalog.querySelector("[data-clear-filters]");
  const resultsCount = catalog.querySelector("[data-results-count]");
  const emptyResults = catalog.querySelector("[data-empty-results]");

  function selectedValues(group) {
    return filterInputs
      .filter((input) => input.dataset.filter === group && input.checked)
      .map((input) => input.value);
  }

  function matchesGroup(product, group, values) {
    return values.length === 0 || values.includes(product.dataset[group]);
  }

  function updateCatalog() {
    const query = queryInput.value.trim().toLowerCase();
    const brands = selectedValues("brand");
    const families = selectedValues("family");
    const types = selectedValues("type");
    const stocks = selectedValues("stock");
    const statuses = selectedValues("status");
    let visibleCount = 0;

    products.forEach((product) => {
      const text = product.textContent.toLowerCase();
      const isVisible =
        matchesGroup(product, "brand", brands) &&
        matchesGroup(product, "family", families) &&
        matchesGroup(product, "type", types) &&
        matchesGroup(product, "stock", stocks) &&
        matchesGroup(product, "status", statuses) &&
        (!query || text.includes(query));

      product.classList.toggle("is-hidden", !isVisible);
      if (isVisible) {
        visibleCount += 1;
      }
    });

    resultsCount.textContent = `${visibleCount} ${visibleCount === 1 ? "produto" : "produtos"}`;
    emptyResults.classList.toggle("is-visible", visibleCount === 0);
  }

  filterInputs.forEach((input) => input.addEventListener("change", updateCatalog));
  queryInput.addEventListener("input", updateCatalog);

  catalog.querySelectorAll("[data-filter-more]").forEach((button) => {
    const group = button.closest("[data-expandable-filter]");
    const extraOptions = group.querySelector("[data-extra-options]");
    const symbol = button.querySelector("span:first-child");
    const label = button.querySelector("span:last-child");

    button.addEventListener("click", () => {
      const isExpanded = button.getAttribute("aria-expanded") === "true";
      const nextExpanded = !isExpanded;

      button.setAttribute("aria-expanded", String(nextExpanded));
      extraOptions.hidden = !nextExpanded;
      symbol.textContent = nextExpanded ? "-" : "+";
      label.textContent = nextExpanded ? button.dataset.lessLabel : button.dataset.moreLabel;
    });
  });

  clearButton.addEventListener("click", () => {
    filterInputs.forEach((input) => {
      input.checked = false;
    });
    queryInput.value = "";
    updateCatalog();
  });
}
