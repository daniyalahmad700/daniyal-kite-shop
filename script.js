/* Daniyal Kite Shop — single source of truth for WhatsApp */
const WHATSAPP_NUMBER = "923000000000";

document.documentElement.classList.add("js");

/* ---------- Data ---------- */
const products = [
  {
    id: "classic-patang",
    name: "Classic Patang – Large",
    category: "Patang",
    description: "An everyday favourite with a balanced frame and rich, lasting colour.",
    price: 450,
    art: "kite",
    c1: "#ef5b52",
    c2: "#ffb14e"
  },
  {
    id: "designer-patang",
    name: "Designer Patang – Dual Tone",
    category: "Patang",
    description: "Eye-catching two-tone design that stands out beautifully in the sky.",
    price: 650,
    art: "kite",
    c1: "#5bbded",
    c2: "#ef5b52"
  },
  {
    id: "champion-patang",
    name: "Champion Patang – Competition",
    category: "Patang",
    description: "Carefully finished kite for flyers who want extra control and stability.",
    price: 900,
    art: "kite",
    c1: "#D4AF37",
    c2: "#ff9f45"
  },
  {
    id: "cotton-dor-100",
    name: "Cotton Dor – 100 m Spool",
    category: "Dor",
    description: "Smooth, strong cotton thread wound neatly for an easy, tangle-free fly.",
    price: 350,
    art: "dor",
    c1: "#f2d98a",
    c2: "#D4AF37"
  },
  {
    id: "cotton-dor-500",
    name: "Premium Cotton Dor – 500 m",
    category: "Dor",
    description: "Long-lasting cotton dor for longer flying sessions with friends and family.",
    price: 950,
    art: "dor",
    c1: "#8fd3ff",
    c2: "#5bbded"
  },
  {
    id: "charkhi",
    name: "Charkhi / Firkee – Wooden",
    category: "Accessories",
    description: "Sturdy wooden charkhi that keeps your dor organized while you fly.",
    price: 550,
    art: "spool",
    c1: "#ff9f45",
    c2: "#ef5b52"
  },
  {
    id: "kite-tail",
    name: "Patang Tail – Ribbon Pack",
    category: "Accessories",
    description: "Colourful ribbon tails that add movement and charm to any kite.",
    price: 250,
    art: "tail",
    c1: "#ef5b52",
    c2: "#5bbded"
  },
  {
    id: "care-kit",
    name: "Kite Care Kit",
    category: "Accessories",
    description: "A handy kit with tails, spool and small essentials for a ready-to-fly day.",
    price: 700,
    art: "kit",
    c1: "#D4AF37",
    c2: "#8fd3ff"
  }
];

/* ---------- Helpers ---------- */
function whatsappUrl(message) {
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, function (char) {
    const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return map[char];
  });
}

/* Inline SVG artwork for each product, with unique gradient ids */
function productArtwork(product) {
  const top = "artTop-" + product.id;
  const side = "artSide-" + product.id;

  let shapes = "";
  if (product.art === "kite") {
    shapes = `
      <path d="M120 118 C 100 136, 140 144, 120 158" fill="none" stroke="${product.c2}" stroke-width="2" stroke-linecap="round"/>
      <path d="M110 132 l-12 -6 2 12 10 -6z M130 132 l12 -6 -2 12 -10 -6z" fill="${product.c1}"/>
      <polygon points="120,10 202,72 120,124 38,72" fill="url(#${top})" stroke="#ffe9a8" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="120,10 202,72 120,72" fill="${product.c1}" opacity=".82"/>
      <polygon points="120,10 38,72 120,72" fill="${product.c2}" opacity=".72"/>
      <polygon points="38,72 120,72 120,124" fill="${product.c2}" opacity=".55"/>
      <polygon points="202,72 120,72 120,124" fill="${product.c1}" opacity=".6"/>
      <path d="M120 10 L120 124 M38 72 L202 72" stroke="#0B1026" stroke-width="1.6" opacity=".35"/>`;
  } else if (product.art === "dor") {
    shapes = `
      <path d="M164 80 C 196 64, 198 116, 228 104" fill="none" stroke="url(#${side})" stroke-width="2.4" stroke-linecap="round"/>
      <ellipse cx="112" cy="80" rx="68" ry="52" fill="url(#${top})" stroke="#ffe9a8" stroke-width="2"/>
      <ellipse cx="112" cy="80" rx="50" ry="38" fill="none" stroke="${product.c2}" stroke-width="5" opacity=".65"/>
      <ellipse cx="112" cy="80" rx="34" ry="26" fill="none" stroke="${product.c1}" stroke-width="4" opacity=".65"/>
      <ellipse cx="112" cy="80" rx="17" ry="13" fill="#0B1026" opacity=".75"/>
      <path d="M112 28 L112 132 M44 80 L180 80" stroke="#0B1026" stroke-width="1.5" opacity=".28"/>`;
  } else if (product.art === "spool") {
    shapes = `
      <rect x="62" y="44" width="116" height="72" rx="18" fill="url(#${top})" stroke="#ffe9a8" stroke-width="2"/>
      <path d="M62 62 h116 M62 98 h116" stroke="${product.c2}" stroke-width="7" opacity=".7"/>
      <ellipse cx="120" cy="80" rx="24" ry="26" fill="#0B1026" opacity=".7" stroke="#ffe9a8" stroke-width="2"/>
      <circle cx="120" cy="80" r="8" fill="${product.c1}"/>
      <path d="M178 80 h26 M204 80 v22" stroke="#ffe9a8" stroke-width="4" stroke-linecap="round"/>`;
  } else if (product.art === "tail") {
    shapes = `
      <path d="M46 30 C 100 24, 60 74, 120 78 C 180 82, 140 130, 196 132" fill="none" stroke="url(#${top})" stroke-width="9" stroke-linecap="round"/>
      <path d="M76 42 l-16 -12 2 18 14 -6z M92 42 l16 -12 -2 18 -14 -6z" fill="${product.c1}"/>
      <path d="M148 116 l-16 -12 2 18 14 -6z M164 116 l16 -12 -2 18 -14 -6z" fill="${product.c2}"/>
      <circle cx="46" cy="30" r="6" fill="#ffe9a8"/>`;
  } else {
    shapes = `
      <rect x="52" y="32" width="136" height="96" rx="16" fill="url(#${top})" stroke="#ffe9a8" stroke-width="2"/>
      <polygon points="104,52 130,72 104,94 78,72" fill="${product.c1}" opacity=".9" stroke="#ffe9a8" stroke-width="1.5"/>
      <circle cx="158" cy="82" r="19" fill="none" stroke="${product.c2}" stroke-width="5"/>
      <circle cx="158" cy="82" r="6" fill="#0B1026" opacity=".7"/>
      <path d="M158 63 v-10" stroke="#ffe9a8" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M66 116 h108" stroke="#0B1026" stroke-width="2" opacity=".3"/>`;
  }

  return `
    <svg viewBox="0 0 240 160" role="img" aria-label="${escapeHtml(product.name)} illustration">
      <defs>
        <linearGradient id="${top}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${product.c2}"/><stop offset="1" stop-color="${product.c1}"/>
        </linearGradient>
        <linearGradient id="${side}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${product.c1}"/><stop offset="1" stop-color="${product.c2}"/>
        </linearGradient>
      </defs>
      ${shapes}
    </svg>`;
}

/* ---------- Product rendering + filters ---------- */
const productGrid = document.getElementById("productGrid");
const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));

function renderProducts(category) {
  const visible = category === "All" ? products : products.filter(function (product) {
    return product.category === category;
  });

  productGrid.innerHTML = visible.map(function (product, index) {
    const message = "Hello Daniyal Kite Shop! I would like to order: " + product.name +
      " (PKR " + product.price + "). Please confirm availability and delivery in Karachi.";
    return `
      <article class="product-card reveal" style="--delay:${(index % 4) * 0.06}s;--c1:${product.c1};--c2:${product.c2}">
        <div class="product-art">${productArtwork(product)}</div>
        <div class="product-body">
          <span class="product-tag">${escapeHtml(product.category)}</span>
          <h3 class="product-name">${escapeHtml(product.name)}</h3>
          <p class="product-desc">${escapeHtml(product.description)}</p>
          <div class="product-footer">
            <span class="price">PKR ${product.price}</span>
            <a class="order-btn" href="${whatsappUrl(message)}" target="_blank" rel="noopener noreferrer" aria-label="Order ${escapeHtml(product.name)} on WhatsApp">Order on WhatsApp <span aria-hidden="true">&rarr;</span></a>
          </div>
        </div>
      </article>`;
  }).join("");

  Array.from(productGrid.querySelectorAll(".reveal")).forEach(function (element) {
    if (revealObserver) {
      revealObserver.observe(element);
    } else {
      element.classList.add("is-visible");
    }
  });
}

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    filterButtons.forEach(function (other) {
      const active = other === button;
      other.classList.toggle("is-active", active);
      other.setAttribute("aria-pressed", String(active));
    });
    renderProducts(button.dataset.filter);
  });
});

/* ---------- Scroll reveal ---------- */
let revealObserver = null;
if ("IntersectionObserver" in window) {
  revealObserver = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

  document.querySelectorAll(".reveal").forEach(function (element) {
    revealObserver.observe(element);
  });
} else {
  document.querySelectorAll(".reveal").forEach(function (element) {
    element.classList.add("is-visible");
  });
}

renderProducts("All");

/* ---------- WhatsApp, phone and year ---------- */
const generalMessage = "Hello Daniyal Kite Shop! I would like to know more about your kites and place an order.";
document.getElementById("heroWhatsApp").href = whatsappUrl(generalMessage);
document.getElementById("contactWhatsApp").href = whatsappUrl(generalMessage);
document.getElementById("footerWhatsApp").href = whatsappUrl(generalMessage);
document.getElementById("floatingWhatsApp").href = whatsappUrl(generalMessage);

const phoneUrl = "tel:+" + WHATSAPP_NUMBER;
document.getElementById("phoneLink").href = phoneUrl;
document.getElementById("footerPhone").href = phoneUrl;
document.getElementById("year").textContent = String(new Date().getFullYear());

/* ---------- Mobile menu ---------- */
const navToggle = document.getElementById("navToggle");
const primaryNav = document.getElementById("primaryNav");

function setMenu(open) {
  primaryNav.classList.toggle("is-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
}

navToggle.addEventListener("click", function () {
  setMenu(navToggle.getAttribute("aria-expanded") !== "true");
});

document.addEventListener("click", function (event) {
  if (primaryNav.classList.contains("is-open") && !primaryNav.contains(event.target) && !navToggle.contains(event.target)) {
    setMenu(false);
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
    setMenu(false);
    navToggle.focus();
  }
});

window.addEventListener("resize", function () {
  if (window.innerWidth >= 768 && primaryNav.classList.contains("is-open")) {
    setMenu(false);
  }
});

/* ---------- Smooth scrolling and active nav link ---------- */
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
  const id = link.getAttribute("href");
  if (!id || id === "#") return;
  const target = document.getElementById(id.slice(1));
  if (!target) return;

  link.addEventListener("click", function (event) {
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    if (primaryNav.classList.contains("is-open")) setMenu(false);
  });
});

if ("IntersectionObserver" in window) {
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      navLinks.forEach(function (link) {
        link.classList.toggle("is-active", link.getAttribute("href") === "#" + entry.target.id);
      });
    });
  }, { rootMargin: "-35% 0px -60% 0px", threshold: 0 });

  document.querySelectorAll("main section[id]").forEach(function (section) {
    sectionObserver.observe(section);
  });
}

/* ---------- Gallery image fallback (works offline) ---------- */
document.querySelectorAll(".gallery-item img").forEach(function (image) {
  function useGradient() {
    image.style.display = "none";
    image.parentElement.classList.add("is-fallback");
  }
  image.addEventListener("error", useGradient);
  if (image.complete && image.naturalWidth === 0) useGradient();
});
