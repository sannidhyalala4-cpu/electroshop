const products = [
  { id: 1, name: "Mobile", category: "mobile", price: 299, img: "images/mobile.webp", desc: "Latest 5G smartphone with 128 GB storage and smooth everyday performance." },
  { id: 2, name: "Laptop", category: "laptop", price: 899, img: "images/laptop.jpg", desc: "Slim, lightweight laptop with a sharp display and detachable keyboard for work and study." },
  { id: 3, name: "Fridge", category: "fridge", price: 649, img: "images/fridge.jpg", desc: "Spacious stainless-steel French door refrigerator with built-in water dispenser and freezer drawers." },
  { id: 4, name: "Cooler", category: "cooler", price: 129, img: "images/cooler.jpg", desc: "Portable standing tower air cooler with wide louvers and caster wheels for fast room cooling." },
  { id: 5, name: "Air Conditioner", category: "air-conditioner", price: 529, img: "images/air-conditioner.jpg", desc: "Built-in inverter split air conditioner for fast cooling and lower electricity bills." },
  { id: 6, name: "TV", category: "tv", price: 449, img: "images/tv.jpg", desc: "44-inch 4K Ultra HD smart TV with crisp picture quality and Dolby Atmos sound." },
  { id: 7, name: "Tab", category: "tab", price: 329, img: "images/tab.jpg", desc: "Sleek, lightweight tablet with a crisp display and long battery life for reading and media." },
  { id: 8, name: "Headphones", category: "headphones", price: 79, img: "images/headphones.jpg", desc: "Studio-style over-ear headphones with wide frequency response and Dolby Atmos support." },
  { id: 10, name: "Hard Disk", category: "hard-disk", price: 89, img: "images/hard-disk.jpg", desc: "Portable 1 TB external hard disk drive with USB connectivity and up to 100 MB/s transfer speed." },
  { id: 11, name: "Pen Drive", category: "pen-drive", price: 90, img: "images/pen-drive.jpg", desc: "Compact 64 GB USB flash drive for quick file transfers and everyday portable storage." },
  { id: 12, name: "MacBooks", category: "macbooks", price: 1299, img: "images/macbooks.jpg", desc: "MacBook with 512 GB SSD, 16 GB RAM, and an Apple M-series chip for fast performance." },
];

let activeFilter = "";
let lastFocusedCard = null;

function setActiveFilterButton(filter) {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach(btn => {
    const isActive = (btn.dataset.category || "") === filter;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });
}

function renderCategoryFilters() {
  const container = document.querySelector(".category-filters");
  if (!container) return;

  container.innerHTML = "";
  const items = [{ label: "All", category: "" }];
  const seen = new Set();

  products.forEach(p => {
    if (!seen.has(p.category)) {
      seen.add(p.category);
      items.push({ label: p.name, category: p.category });
    }
  });

  items.forEach(item => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-btn";
    btn.dataset.category = item.category;
    btn.textContent = item.label;
    const isActive = item.category === activeFilter;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
    btn.addEventListener("click", () => {
      activeFilter = item.category;
      setActiveFilterButton(activeFilter);
      renderProducts(activeFilter);
    });
    container.appendChild(btn);
  });
}

function openProductModal(product, triggerEl = null) {
  const modal = document.getElementById("product-modal");
  if (!modal) return;

  const imgBox = modal.querySelector(".modal-img");
  const title = document.getElementById("modal-title");
  const category = document.getElementById("modal-category");
  const desc = document.getElementById("modal-desc");
  const price = document.getElementById("modal-price");
  const closeBtn = modal.querySelector(".modal-close");

  if (imgBox) {
    imgBox.innerHTML = "";
    if (product.img) {
      const img = document.createElement("img");
      img.id = "modal-image";
      img.src = product.img;
      img.alt = product.name;
      img.addEventListener("error", () => {
        imgBox.textContent = product.name;
      });
      imgBox.appendChild(img);
    } else {
      imgBox.textContent = product.name;
    }
  }

  if (category) category.textContent = product.category.replace(/-/g, " ");
  if (title) title.textContent = product.name;
  if (desc) desc.textContent = product.desc || "";
  if (price) price.textContent = `$${product.price}`;

  lastFocusedCard = triggerEl;
  modal.hidden = false;
  document.body.classList.add("modal-open");
  if (closeBtn) closeBtn.focus();
}

function closeProductModal() {
  const modal = document.getElementById("product-modal");
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove("modal-open");
  if (lastFocusedCard && typeof lastFocusedCard.focus === "function") {
    lastFocusedCard.focus();
  }
  lastFocusedCard = null;
}

function renderProducts(filter = "") {
  const grid = document.querySelector(".product-grid");
  if (!grid) return;

  const filtered = filter
    ? products.filter(p => p.category === filter)
    : products;

  grid.innerHTML = "";

  if (!filtered.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No products found in this category.";
    grid.appendChild(empty);
    return;
  }

  filtered.forEach((p, idx) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", `View details for ${p.name}, $${p.price}`);

    const imgContainer = document.createElement("div");
    imgContainer.className = "product-img";
    if (p.img) {
      const img = document.createElement("img");
      img.src = p.img;
      img.alt = p.name;
      img.loading = idx < 2 ? "eager" : "lazy";
      img.decoding = "async";
      img.addEventListener("error", () => {
        imgContainer.textContent = p.name;
      });
      imgContainer.appendChild(img);
    } else {
      imgContainer.textContent = p.name;
    }

    const info = document.createElement("div");
    info.className = "product-info";

    const title = document.createElement("h3");
    title.textContent = p.name;
    info.appendChild(title);

    if (p.desc) {
      const desc = document.createElement("p");
      desc.className = "product-desc";
      desc.textContent = p.desc;
      info.appendChild(desc);
    }

    const footer = document.createElement("div");
    footer.className = "product-footer";

    const price = document.createElement("div");
    price.className = "price";
    price.textContent = `$${p.price}`;

    const viewLabel = document.createElement("span");
    viewLabel.className = "view-details";
    viewLabel.textContent = "View details";

    footer.appendChild(price);
    footer.appendChild(viewLabel);
    info.appendChild(footer);

    card.appendChild(imgContainer);
    card.appendChild(info);

    card.addEventListener("click", () => openProductModal(p, card));
    card.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProductModal(p, card);
      }
    });

    grid.appendChild(card);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderCategoryFilters();
  renderProducts(activeFilter);

  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");
  const header = document.querySelector(".page-header");
  const navLinks = document.querySelectorAll(".main-nav a");

  function setMenuOpen(open) {
    if (!menuToggle || !mainNav) return;
    mainNav.classList.toggle("active", open);
    menuToggle.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
  }

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = !mainNav.classList.contains("active");
      setMenuOpen(isOpen);
    });

    document.addEventListener("click", e => {
      if (header && !header.contains(e.target) && mainNav.classList.contains("active")) {
        setMenuOpen(false);
      }
    });
  }

  navLinks.forEach(link => {
    link.addEventListener("click", e => {
      const target = link.getAttribute("href")?.replace("#", "") || "";
      const hasCategory = products.some(p => p.category === target);
      if (hasCategory) {
        e.preventDefault();
        activeFilter = target;
        setActiveFilterButton(activeFilter);
        renderProducts(activeFilter);
      } else if (target === "products" || target === "home") {
        activeFilter = "";
        setActiveFilterButton(activeFilter);
        renderProducts("");
      }
      navLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
      setMenuOpen(false);
    });
  });

  const modal = document.getElementById("product-modal");
  if (modal) {
    const closeBtn = modal.querySelector(".modal-close");
    const backdrop = modal.querySelector(".modal-backdrop");
    if (closeBtn) closeBtn.addEventListener("click", closeProductModal);
    if (backdrop) backdrop.addEventListener("click", closeProductModal);
  }

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      closeProductModal();
      setMenuOpen(false);
    }
  });
});
