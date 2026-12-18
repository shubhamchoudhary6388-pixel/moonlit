/**
 * MOONLIT CAFÉ — CENTRAL CONFIGURATION & INTERACTIVE CONTROLLERS
 * Pure Vanilla JavaScript (ES Module)
 *
 * Update CAFE_CONFIG below to customize business details, WhatsApp recipient,
 * opening hours, Google Maps links, reservation limits, and menu items.
 */

const CAFE_CONFIG = {
  name: "MoonLit Café",
  tagline: "Where Every Moment Glows.",
  // Digits only with country code (no +, spaces, brackets, or dashes). Example: "919876543210"
  whatsappNumber: "91XXXXXXXXXX",
  phoneNumber: "+91XXXXXXXXXX",
  email: "your-email@example.com",
  address: "Add actual café address",
  instagram: "https://instagram.com/your-account",
  instagramHandle: "@your-account",
  mapsUrl: "ADD_GOOGLE_MAPS_URL",
  mapsEmbedUrl: "ADD_GOOGLE_MAPS_EMBED_URL",
  openingHours: [
    { day: "Monday – Thursday", hours: "Add opening hours" },
    { day: "Friday – Sunday", hours: "Add opening hours" },
  ],
  reservation: {
    maxGuests: 10,
    timeSlots: [
      "11:00 AM",
      "12:30 PM",
      "02:00 PM",
      "04:00 PM",
      "05:30 PM",
      "07:00 PM",
      "08:30 PM",
      "10:00 PM",
    ],
  },
  sampleTestimonials: [
    {
      quote:
        "The warm lighting and calm music make it effortless to lose track of time over a cup of coffee.",
      author: "Sample Guest Note — Evening Visitor",
      label: "Sample Testimonial · Replace with genuine feedback",
    },
    {
      quote:
        "A peaceful corner to unwind after work, share dessert, and actually hear the conversation across the table.",
      author: "Sample Guest Note — Weekend Table",
      label: "Sample Testimonial · Replace with genuine feedback",
    },
    {
      quote:
        "Thoughtfully plated desserts and attentive warmth without ever feeling rushed.",
      author: "Sample Guest Note — Coffee Regular",
      label: "Sample Testimonial · Replace with genuine feedback",
    },
  ],
  menuItems: [
    {
      id: "classic-cappuccino",
      name: "Classic Cappuccino",
      category: "Coffee",
      price: 220,
      description: "Double-shot espresso balanced with steamed milk and velvety microfoam.",
      isVeg: true,
      badge: "Bestseller",
      featured: true,
      image: "./src/assets/images/signature_coffee_pour_1797574202614.jpg",
      alt: "Classic Cappuccino with rosetta microfoam art in a ceramic cup",
    },
    {
      id: "spanish-latte",
      name: "Spanish Latte",
      category: "Coffee",
      price: 260,
      description: "Rich espresso layered over lightly sweetened milk with a smooth caramel-like finish.",
      isVeg: true,
      badge: "Bestseller",
      featured: false,
      image: "./src/assets/images/signature_coffee_pour_1797574202614.jpg",
      alt: "Spanish Latte served warm in a matte stoneware cup",
    },
    {
      id: "caramel-macchiato",
      name: "Caramel Macchiato",
      category: "Coffee",
      price: 270,
      description: "Steamed milk marked with espresso and finished with golden caramel drizzle.",
      isVeg: true,
      badge: "",
      featured: false,
      image: "./src/assets/images/hero_moonlit_interior_1797574199821.jpg",
      alt: "Caramel Macchiato on a warm dark walnut table",
    },
    {
      id: "cold-coffee",
      name: "Cold Coffee",
      category: "Coffee",
      price: 240,
      description: "Chilled house-blended coffee shaken smooth for warm afternoons and relaxed evenings.",
      isVeg: true,
      badge: "",
      featured: false,
      image: "./src/assets/images/signature_special_drink_1797574203833.jpg",
      alt: "Chilled Cold Coffee served in tall fluted glass",
    },
    {
      id: "iced-mocha",
      name: "Iced Mocha",
      category: "Coffee",
      price: 265,
      description: "Espresso poured over dark cocoa and chilled milk on crystal ice.",
      isVeg: true,
      badge: "",
      featured: false,
      image: "./src/assets/images/signature_special_drink_1797574203833.jpg",
      alt: "Iced Mocha with layered dark cocoa and espresso",
    },
    {
      id: "matcha-latte",
      name: "Matcha Latte",
      category: "Non-Coffee",
      price: 290,
      description: "Whisked green tea poured gently into warm or iced silky milk.",
      isVeg: true,
      badge: "Bestseller",
      featured: true,
      image: "./src/assets/images/story_evening_lounge_1797574201990.jpg",
      alt: "Matcha Latte in a handcrafted ceramic cup",
    },
    {
      id: "velvet-hot-chocolate",
      name: "Spiced Velvet Hot Chocolate",
      category: "Non-Coffee",
      price: 250,
      description: "Slow-melted dark chocolate whisked with warm milk and a whisper of spice.",
      isVeg: true,
      badge: "",
      featured: false,
      image: "./src/assets/images/story_evening_lounge_1797574201990.jpg",
      alt: "Warm dark hot chocolate served at an evening café table",
    },
    {
      id: "chocolate-brownie",
      name: "Chocolate Brownie",
      category: "Desserts",
      price: 210,
      description: "Warm, fudgy dark chocolate square served fresh from our bakery counter.",
      isVeg: true,
      badge: "Bestseller",
      featured: true,
      image: "./src/assets/images/bakery_artisan_desserts_1797574203185.jpg",
      alt: "Rich dark chocolate brownie plated on stoneware",
    },
    {
      id: "blueberry-cheesecake",
      name: "Blueberry Cheesecake",
      category: "Desserts",
      price: 310,
      description: "Creamy baked cheesecake topped with jewel-toned blueberry compote.",
      isVeg: true,
      badge: "",
      featured: false,
      image: "./src/assets/images/bakery_artisan_desserts_1797574203185.jpg",
      alt: "Blueberry Cheesecake slice glazed with berry compote",
    },
    {
      id: "tiramisu",
      name: "Tiramisu",
      category: "Desserts",
      price: 320,
      description: "Espresso-soaked layers folded with whipped cream and dusted with dark cocoa.",
      isVeg: true,
      badge: "Signature",
      featured: true,
      image: "./src/assets/images/bakery_artisan_desserts_1797574203185.jpg",
      alt: "Layered artisanal Tiramisu dusted with cocoa powder",
    },
    {
      id: "garlic-bread",
      name: "Garlic Bread",
      category: "Snacks",
      price: 190,
      description: "Toasted artisan loaf brushed with roasted garlic butter and herbs.",
      isVeg: true,
      badge: "",
      featured: true,
      image: "./src/assets/images/gallery_conversations_table_1797574202434.jpg",
      alt: "Golden toasted Garlic Bread served warm",
    },
    {
      id: "grilled-sandwich",
      name: "Grilled Sandwich",
      category: "Snacks",
      price: 260,
      description: "Crisp golden sourdough pressed with melted cheese and seasonal café fillings.",
      isVeg: true,
      badge: "Bestseller",
      featured: false,
      image: "./src/assets/images/gallery_conversations_table_1797574202434.jpg",
      alt: "Crisp Grilled Sandwich served on a ceramic plate",
    },
    {
      id: "moonlit-velvet-cold-brew",
      name: "MoonLit Velvet Cold Brew",
      category: "Signature Specials",
      price: 310,
      description: "Slow-steeped house cold brew crowned with lightly spiced sweet cream.",
      isVeg: true,
      badge: "Signature",
      featured: true,
      image: "./src/assets/images/signature_special_drink_1797574203833.jpg",
      alt: "MoonLit Velvet Cold Brew in a fluted crystal glass",
    },
    {
      id: "saffron-cardamom-cortado",
      name: "Saffron Cardamom Cortado",
      category: "Signature Specials",
      price: 280,
      description: "Balanced espresso and warm textured milk infused with aromatic cardamom and saffron.",
      isVeg: true,
      badge: "Signature",
      featured: false,
      image: "./src/assets/images/signature_coffee_pour_1797574202614.jpg",
      alt: "Saffron Cardamom Cortado served in dark stoneware",
    },
    {
      id: "midnight-hazelnut-affogato",
      name: "Midnight Hazelnut Affogato",
      category: "Signature Specials",
      price: 330,
      description: "Fresh espresso poured tableside over chilled cream and toasted hazelnut crumble.",
      isVeg: true,
      badge: "Signature",
      featured: false,
      image: "./src/assets/images/bakery_artisan_desserts_1797574203185.jpg",
      alt: "Midnight Hazelnut Affogato dessert pour",
    },
  ],
  galleryItems: [
    {
      src: "./src/assets/images/hero_moonlit_interior_1797574199821.jpg",
      alt: "Warm tungsten evening interior of MoonLit Café with dark walnut tables",
      caption: "Warm Evening Sanctuary",
      layoutClass: "gallery-item--wide",
    },
    {
      src: "./src/assets/images/signature_special_drink_1797574203833.jpg",
      alt: "MoonLit Velvet Cold Brew topped with spiced cream cascade",
      caption: "MoonLit Velvet Cold Brew",
      layoutClass: "gallery-item--tall",
    },
    {
      src: "./src/assets/images/signature_coffee_pour_1797574202614.jpg",
      alt: "Barista pouring delicate latte art into matte black stoneware",
      caption: "Crafted Pour & Crema",
      layoutClass: "gallery-item--medium",
    },
    {
      src: "./src/assets/images/bakery_artisan_desserts_1797574203185.jpg",
      alt: "Artisanal tiramisu, chocolate brownie, and blueberry cheesecake on dark oak",
      caption: "Freshly Plated Desserts",
      layoutClass: "gallery-item--medium",
    },
    {
      src: "./src/assets/images/story_evening_lounge_1797574201990.jpg",
      alt: "Cozy corner seating lit by a warm brass lamp with ceramic coffee cups",
      caption: "Unhurried Conversations",
      layoutClass: "gallery-item--medium",
    },
    {
      src: "./src/assets/images/gallery_conversations_table_1797574202434.jpg",
      alt: "Window-side table overlooking twilight city streets with coffee and pastries",
      caption: "Twilight Window Seating",
      layoutClass: "gallery-item--wide",
    },
  ],
};

/* ==========================================================================
   HELPERS
   ========================================================================== */

function getCleanWhatsAppNumber(raw) {
  return String(raw || "").replace(/[\s+\-()]/g, "");
}

function buildWhatsAppUrl(message) {
  const number = getCleanWhatsAppNumber(CAFE_CONFIG.whatsappNumber);
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${number}?text=${encoded}`;
}

function getTodayLocalISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatReadableDate(isoDate) {
  if (!isoDate) return "";
  const [year, month, day] = isoDate.split("-").map(Number);
  const parsed = new Date(year, month - 1, day);
  return parsed.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = String(text);
  return div.innerHTML;
}

function isConfiguredValue(value, placeholderPrefix) {
  return Boolean(value) && !String(value).startsWith(placeholderPrefix) && !String(value).includes("XXXXXXXX");
}

function attachImageFallback(imgElement, label) {
  imgElement.addEventListener("error", () => {
    const frame = imgElement.closest(".media-frame");
    if (frame) {
      frame.classList.add("is-broken");
      frame.setAttribute("data-fallback-label", label || imgElement.alt || CAFE_CONFIG.name);
    }
    imgElement.style.opacity = "0";
  });
}

/* ==========================================================================
   INITIALIZATION & CONFIG HYDRATION
   ========================================================================== */

function hydrateSeoAndSchema() {
  const currentUrl = window.location.origin + window.location.pathname;
  const canonical = document.getElementById("canonical-link");
  const ogUrl = document.getElementById("og-url-meta");
  if (canonical) canonical.setAttribute("href", currentUrl);
  if (ogUrl) ogUrl.setAttribute("content", currentUrl);

  const schemaEl = document.getElementById("cafe-schema");
  if (schemaEl) {
    const schemaData = {
      "@context": "https://schema.org",
      "@type": "CafeOrCoffeeShop",
      name: CAFE_CONFIG.name,
      description:
        "An intimate evening sanctuary for crafted coffee, freshly baked desserts, and unhurried conversations.",
      url: currentUrl,
      servesCuisine: ["Coffee", "Desserts", "Artisanal Café Fare"],
    };

    if (isConfiguredValue(CAFE_CONFIG.phoneNumber, "+91XXXX")) {
      schemaData.telephone = CAFE_CONFIG.phoneNumber;
    }
    if (isConfiguredValue(CAFE_CONFIG.address, "Add actual")) {
      schemaData.address = {
        "@type": "PostalAddress",
        streetAddress: CAFE_CONFIG.address,
      };
    }
    if (isConfiguredValue(CAFE_CONFIG.instagram, "https://instagram.com/your-account")) {
      schemaData.sameAs = [CAFE_CONFIG.instagram];
    }

    schemaEl.textContent = JSON.stringify(schemaData, null, 2);
  }
}

function hydrateContactAndFooter() {
  const defaultWaUrl = buildWhatsAppUrl(
    `Hello ${CAFE_CONFIG.name}! I would like to know more about visiting or reserving a table.`
  );

  // Contact Section
  const contactAddress = document.getElementById("contact-address");
  const contactHours = document.getElementById("contact-hours");
  const contactPhoneLink = document.getElementById("contact-phone-link");
  const contactEmailLink = document.getElementById("contact-email-link");
  const contactInstaLink = document.getElementById("contact-instagram-link");
  const directionsBtn = document.getElementById("btn-get-directions");
  const callNowBtn = document.getElementById("btn-call-now");
  const contactWaBtn = document.getElementById("btn-contact-whatsapp");
  const directWaBtn = document.getElementById("direct-whatsapp-btn");
  const floatingWaBtn = document.getElementById("floating-whatsapp-btn");

  if (contactAddress) contactAddress.textContent = CAFE_CONFIG.address;

  if (contactHours) {
    contactHours.innerHTML = `<div class="hours-list">${CAFE_CONFIG.openingHours
      .map(
        (entry) =>
          `<div class="hours-row"><span>${escapeHtml(entry.day)}</span><span>${escapeHtml(
            entry.hours
          )}</span></div>`
      )
      .join("")}</div>`;
  }

  const telHref = `tel:${CAFE_CONFIG.phoneNumber.replace(/\s+/g, "")}`;
  if (contactPhoneLink) {
    contactPhoneLink.textContent = CAFE_CONFIG.phoneNumber;
    contactPhoneLink.setAttribute("href", telHref);
  }
  if (callNowBtn) {
    callNowBtn.setAttribute("href", telHref);
  }

  if (contactEmailLink) {
    contactEmailLink.textContent = CAFE_CONFIG.email;
    contactEmailLink.setAttribute("href", `mailto:${CAFE_CONFIG.email}`);
  }

  if (contactInstaLink) {
    contactInstaLink.textContent = CAFE_CONFIG.instagramHandle;
    contactInstaLink.setAttribute("href", CAFE_CONFIG.instagram);
  }

  const validMapsUrl = isConfiguredValue(CAFE_CONFIG.mapsUrl, "ADD_")
    ? CAFE_CONFIG.mapsUrl
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        isConfiguredValue(CAFE_CONFIG.address, "Add actual")
          ? `${CAFE_CONFIG.name} ${CAFE_CONFIG.address}`
          : CAFE_CONFIG.name
      )}`;

  if (directionsBtn) directionsBtn.setAttribute("href", validMapsUrl);
  if (contactWaBtn) contactWaBtn.setAttribute("href", defaultWaUrl);
  if (directWaBtn) directWaBtn.setAttribute("href", defaultWaUrl);
  if (floatingWaBtn) floatingWaBtn.setAttribute("href", defaultWaUrl);

  // Embedded Map or Configurable Placeholder
  const mapContainer = document.getElementById("contact-map-container");
  if (mapContainer) {
    if (
      isConfiguredValue(CAFE_CONFIG.mapsEmbedUrl, "ADD_") &&
      CAFE_CONFIG.mapsEmbedUrl.startsWith("https://")
    ) {
      mapContainer.innerHTML = `<iframe
        class="map-iframe"
        src="${escapeHtml(CAFE_CONFIG.mapsEmbedUrl)}"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        title="${escapeHtml(CAFE_CONFIG.name)} Location Map"
        allowfullscreen
      ></iframe>`;
    } else {
      mapContainer.innerHTML = `
        <div class="map-placeholder">
          <p class="eyebrow">Google Maps Location</p>
          <h3 class="map-placeholder-title">${escapeHtml(CAFE_CONFIG.name)}</h3>
          <p class="map-placeholder-text">${escapeHtml(CAFE_CONFIG.address)}</p>
          <a href="${escapeHtml(validMapsUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-light">
            Open in Google Maps
          </a>
        </div>
      `;
    }
  }

  // Footer
  const footerAddress = document.getElementById("footer-address");
  const footerHours = document.getElementById("footer-hours");
  const footerPhoneLink = document.getElementById("footer-phone-link");
  const footerInstaLink = document.getElementById("footer-instagram-link");
  const footerWaLink = document.getElementById("footer-whatsapp-link");
  const footerCopyright = document.getElementById("footer-copyright");

  if (footerAddress) footerAddress.textContent = CAFE_CONFIG.address;
  if (footerHours) {
    footerHours.textContent = CAFE_CONFIG.openingHours
      .map((item) => `${item.day}: ${item.hours}`)
      .join(" · ");
  }
  if (footerPhoneLink) {
    footerPhoneLink.textContent = CAFE_CONFIG.phoneNumber;
    footerPhoneLink.setAttribute("href", telHref);
  }
  if (footerInstaLink) footerInstaLink.setAttribute("href", CAFE_CONFIG.instagram);
  if (footerWaLink) footerWaLink.setAttribute("href", defaultWaUrl);
  if (footerCopyright) {
    footerCopyright.textContent = `© ${new Date().getFullYear()} ${CAFE_CONFIG.name}. All Rights Reserved.`;
  }
}

/* ==========================================================================
   NAVIGATION & MOBILE DRAWER
   ========================================================================== */

function initNavigation() {
  const header = document.getElementById("site-header");
  const heroSection = document.getElementById("home");
  const themedSections = Array.from(document.querySelectorAll("[data-header-section]"));
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const backToTopBtn = document.getElementById("back-to-top-btn");

  const updateHeaderAppearance = () => {
    if (!header || !heroSection) return;
    const scrollY = window.scrollY;
    const heroHeight = heroSection.offsetHeight;

    if (scrollY < Math.max(120, heroHeight - 90)) {
      header.setAttribute("data-nav-theme", "hero");
    } else {
      const probeY = header.offsetHeight + 16;
      const activeSection = themedSections.find((sec) => {
        const rect = sec.getBoundingClientRect();
        return rect.top <= probeY && rect.bottom > probeY;
      });
      const theme = activeSection?.getAttribute("data-header-section");
      header.setAttribute("data-nav-theme", theme === "ivory" ? "ivory" : "dark");
    }

    // Active nav link indicator
    let currentId = "home";
    for (const sec of themedSections) {
      if (!sec.id) continue;
      const rect = sec.getBoundingClientRect();
      if (rect.top <= 140) {
        currentId = sec.id;
      }
    }
    navLinks.forEach((link) => {
      const target = link.getAttribute("href")?.replace("#", "");
      link.classList.toggle("is-active", target === currentId);
    });

    if (backToTopBtn) {
      backToTopBtn.hidden = scrollY < 500;
    }
  };

  window.addEventListener("scroll", updateHeaderAppearance, { passive: true });
  window.addEventListener("resize", updateHeaderAppearance, { passive: true });
  updateHeaderAppearance();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Mobile Drawer
  const menuToggle = document.getElementById("mobile-menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const drawerClose = document.getElementById("mobile-drawer-close");
  const drawerLinks = Array.from(document.querySelectorAll("[data-drawer-link], [data-close-drawer]"));

  const setDrawerOpen = (open) => {
    if (!drawer || !menuToggle) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    menuToggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    if (open && drawerClose) {
      drawerClose.focus();
    } else if (!open) {
      menuToggle.focus();
    }
  };

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      setDrawerOpen(!isExpanded);
    });
  }

  if (drawerClose) {
    drawerClose.addEventListener("click", () => setDrawerOpen(false));
  }

  drawerLinks.forEach((el) => {
    el.addEventListener("click", () => setDrawerOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && drawer?.classList.contains("is-open")) {
      setDrawerOpen(false);
    }
  });
}

/* ==========================================================================
   INTERACTIVE MENU
   ========================================================================== */

function initMenu() {
  const menuGrid = document.getElementById("menu-grid");
  const filterButtons = Array.from(document.querySelectorAll(".filter-tab"));
  const toggleFullBtn = document.getElementById("toggle-full-menu-btn");
  const jumpSpecialsBtn = document.getElementById("jump-to-specials-btn");
  const footerMenuLinks = Array.from(document.querySelectorAll("[data-footer-menu]"));

  let activeCategory = "all";
  let showFullMenu = false;

  const renderMenu = () => {
    if (!menuGrid) return;

    let items = CAFE_CONFIG.menuItems;
    if (activeCategory !== "all") {
      items = items.filter((item) => item.category === activeCategory);
    } else if (!showFullMenu) {
      items = items.filter((item) => item.featured);
    }

    menuGrid.innerHTML = items
      .map((item) => {
        const metaParts = [
          `<span class="veg-mark"><span class="veg-symbol" aria-hidden="true"></span><span>${
            item.isVeg ? "Veg" : "Non-Veg"
          }</span></span>`,
          `<span>${escapeHtml(item.category)}</span>`,
        ];
        if (item.badge) {
          metaParts.push(`<span class="menu-item-highlight">${escapeHtml(item.badge)}</span>`);
        }

        return `
          <article class="menu-card">
            <div class="media-frame menu-card-thumb" data-fallback-label="${escapeHtml(item.name)}">
              <img
                src="${escapeHtml(item.image)}"
                alt="${escapeHtml(item.alt)}"
                loading="lazy"
                referrerpolicy="no-referrer"
              />
            </div>
            <div class="menu-card-body">
              <div class="menu-card-top">
                <h3 class="menu-item-name">${escapeHtml(item.name)}</h3>
                <span class="menu-item-price">₹${escapeHtml(item.price)}</span>
              </div>
              <div class="menu-item-meta">
                ${metaParts.join('<span aria-hidden="true">·</span>')}
              </div>
              <p class="menu-item-desc">${escapeHtml(item.description)}</p>
            </div>
          </article>
        `;
      })
      .join("");

    menuGrid.querySelectorAll("img").forEach((img) => attachImageFallback(img, img.alt));

    if (toggleFullBtn) {
      if (activeCategory === "all") {
        toggleFullBtn.hidden = false;
        toggleFullBtn.setAttribute("aria-expanded", String(showFullMenu));
        toggleFullBtn.textContent = showFullMenu ? "Show Curated Highlights" : "View Full Menu";
      } else {
        toggleFullBtn.hidden = true;
      }
    }
  };

  const selectCategory = (category) => {
    activeCategory = category;
    filterButtons.forEach((btn) => {
      const isMatch = btn.getAttribute("data-category") === category;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });
    renderMenu();
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.getAttribute("data-category") || "all";
      selectCategory(category);
    });
  });

  if (toggleFullBtn) {
    toggleFullBtn.addEventListener("click", () => {
      showFullMenu = !showFullMenu;
      renderMenu();
    });
  }

  if (jumpSpecialsBtn) {
    jumpSpecialsBtn.addEventListener("click", () => {
      selectCategory("Signature Specials");
    });
  }

  footerMenuLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const category = link.getAttribute("data-footer-menu");
      if (category) selectCategory(category);
    });
  });

  renderMenu();
}

/* ==========================================================================
   GALLERY & ACCESSIBLE LIGHTBOX
   ========================================================================== */

function initGallery() {
  const galleryGrid = document.getElementById("gallery-grid");
  const lightbox = document.getElementById("gallery-lightbox");
  const lightboxImg = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close-btn");
  const prevBtn = document.getElementById("lightbox-prev-btn");
  const nextBtn = document.getElementById("lightbox-next-btn");
  const backdrop = lightbox?.querySelector("[data-lightbox-close]");

  if (!galleryGrid) return;

  let activeIndex = 0;
  let lastTrigger = null;

  galleryGrid.innerHTML = CAFE_CONFIG.galleryItems
    .map(
      (item, index) => `
      <article class="gallery-item ${escapeHtml(item.layoutClass)} reveal">
        <button
          type="button"
          class="gallery-trigger"
          data-gallery-index="${index}"
          aria-label="Enlarge photograph: ${escapeHtml(item.caption)}"
        >
          <img
            src="${escapeHtml(item.src)}"
            alt="${escapeHtml(item.alt)}"
            loading="lazy"
            referrerpolicy="no-referrer"
          />
          <div class="gallery-overlay">
            <span class="gallery-caption">${escapeHtml(item.caption)}</span>
            <span class="gallery-expand-label">View</span>
          </div>
        </button>
      </article>
    `
    )
    .join("");

  const renderLightboxSlide = (index) => {
    const total = CAFE_CONFIG.galleryItems.length;
    activeIndex = (index + total) % total;
    const item = CAFE_CONFIG.galleryItems[activeIndex];
    if (lightboxImg) {
      lightboxImg.src = item.src;
      lightboxImg.alt = item.alt;
    }
    if (lightboxCaption) {
      lightboxCaption.textContent = `${item.caption} (${activeIndex + 1} / ${total})`;
    }
  };

  const openLightbox = (index, triggerEl) => {
    if (!lightbox) return;
    lastTrigger = triggerEl || null;
    renderLightboxSlide(index);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn?.focus();
  };

  const closeLightbox = () => {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger instanceof HTMLElement) {
      lastTrigger.focus();
    }
  };

  galleryGrid.querySelectorAll("[data-gallery-index]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-gallery-index") || 0);
      openLightbox(idx, btn);
    });
  });

  closeBtn?.addEventListener("click", closeLightbox);
  backdrop?.addEventListener("click", closeLightbox);
  prevBtn?.addEventListener("click", () => renderLightboxSlide(activeIndex - 1));
  nextBtn?.addEventListener("click", () => renderLightboxSlide(activeIndex + 1));

  document.addEventListener("keydown", (event) => {
    if (!lightbox || lightbox.hidden) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") renderLightboxSlide(activeIndex - 1);
    if (event.key === "ArrowRight") renderLightboxSlide(activeIndex + 1);
  });
}

/* ==========================================================================
   TESTIMONIALS (CONFIGURABLE SAMPLE IMPRESSIONS)
   ========================================================================== */

function initTestimonials() {
  const grid = document.getElementById("testimonials-grid");
  if (!grid) return;

  grid.innerHTML = CAFE_CONFIG.sampleTestimonials
    .map(
      (item) => `
      <blockquote class="testimonial-card reveal">
        <p class="testimonial-quote">“${escapeHtml(item.quote)}”</p>
        <footer class="testimonial-meta">
          <cite class="testimonial-author">${escapeHtml(item.author)}</cite>
          <span class="testimonial-note">${escapeHtml(item.label)}</span>
        </footer>
      </blockquote>
    `
    )
    .join("");
}

/* ==========================================================================
   TABLE RESERVATION FORM & WHATSAPP INTEGRATION
   ========================================================================== */

function initReservationForm() {
  const form = document.getElementById("reservation-form");
  const handoff = document.getElementById("reservation-handoff");
  const handoffSummary = document.getElementById("handoff-summary");
  const handoffLink = document.getElementById("handoff-whatsapp-link");
  const editBtn = document.getElementById("handoff-edit-btn");
  const submitBtn = document.getElementById("reserve-submit-btn");

  const nameInput = document.getElementById("res-name");
  const phoneInput = document.getElementById("res-phone");
  const emailInput = document.getElementById("res-email");
  const dateInput = document.getElementById("res-date");
  const timeSelect = document.getElementById("res-time");
  const guestsSelect = document.getElementById("res-guests");
  const notesInput = document.getElementById("res-notes");

  if (!form || !dateInput || !timeSelect || !guestsSelect) return;

  // Populate configured time slots
  CAFE_CONFIG.reservation.timeSlots.forEach((slot) => {
    const option = document.createElement("option");
    option.value = slot;
    option.textContent = slot;
    timeSelect.appendChild(option);
  });

  // Populate configured guest limit
  for (let count = 1; count <= CAFE_CONFIG.reservation.maxGuests; count += 1) {
    const option = document.createElement("option");
    option.value = String(count);
    option.textContent = count === 1 ? "1 Guest" : `${count} Guests`;
    guestsSelect.appendChild(option);
  }

  // Enforce minimum date = today
  const todayISO = getTodayLocalISO();
  dateInput.setAttribute("min", todayISO);
  dateInput.value = todayISO;

  let isSubmitting = false;

  const setFieldError = (inputEl, errorId, message) => {
    const errorEl = document.getElementById(errorId);
    if (errorEl) errorEl.textContent = message;
    if (inputEl) {
      inputEl.setAttribute("aria-invalid", message ? "true" : "false");
    }
  };

  const clearErrors = () => {
    setFieldError(nameInput, "res-name-error", "");
    setFieldError(phoneInput, "res-phone-error", "");
    setFieldError(emailInput, "res-email-error", "");
    setFieldError(dateInput, "res-date-error", "");
    setFieldError(timeSelect, "res-time-error", "");
    setFieldError(guestsSelect, "res-guests-error", "");
  };

  const validate = () => {
    clearErrors();
    let firstInvalid = null;

    const nameVal = nameInput.value.trim();
    if (nameVal.length < 2) {
      setFieldError(nameInput, "res-name-error", "Please enter your full name.");
      firstInvalid = firstInvalid || nameInput;
    }

    const phoneVal = phoneInput.value.trim();
    const digitsOnly = phoneVal.replace(/\D/g, "");
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      setFieldError(
        phoneInput,
        "res-phone-error",
        "Please enter a valid 10 to 15 digit WhatsApp or mobile number."
      );
      firstInvalid = firstInvalid || phoneInput;
    }

    const emailVal = emailInput.value.trim();
    if (emailVal && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      setFieldError(emailInput, "res-email-error", "Please enter a valid email address or leave blank.");
      firstInvalid = firstInvalid || emailInput;
    }

    const dateVal = dateInput.value;
    if (!dateVal) {
      setFieldError(dateInput, "res-date-error", "Please select a reservation date.");
      firstInvalid = firstInvalid || dateInput;
    } else if (dateVal < getTodayLocalISO()) {
      setFieldError(dateInput, "res-date-error", "Reservation date cannot be in the past.");
      firstInvalid = firstInvalid || dateInput;
    }

    const timeVal = timeSelect.value;
    if (!timeVal || !CAFE_CONFIG.reservation.timeSlots.includes(timeVal)) {
      setFieldError(timeSelect, "res-time-error", "Please select a preferred time slot.");
      firstInvalid = firstInvalid || timeSelect;
    }

    const guestsVal = Number(guestsSelect.value);
    if (
      !guestsSelect.value ||
      Number.isNaN(guestsVal) ||
      guestsVal < 1 ||
      guestsVal > CAFE_CONFIG.reservation.maxGuests
    ) {
      setFieldError(
        guestsSelect,
        "res-guests-error",
        `Please select between 1 and ${CAFE_CONFIG.reservation.maxGuests} guests.`
      );
      firstInvalid = firstInvalid || guestsSelect;
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return null;
    }

    return {
      name: nameVal,
      phone: phoneVal,
      email: emailVal || "Not provided",
      date: formatReadableDate(dateVal),
      time: timeVal,
      guests: guestsVal === 1 ? "1 Guest" : `${guestsVal} Guests`,
      notes: notesInput.value.trim() || "None",
    };
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const details = validate();
    if (!details) return;

    isSubmitting = true;
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Preparing WhatsApp Request…";
    }

    const message = [
      `Hello ${CAFE_CONFIG.name}!`,
      "I would like to request a table reservation.",
      "",
      "Reservation Details:",
      `Name: ${details.name}`,
      `Phone: ${details.phone}`,
      `Email: ${details.email}`,
      `Date: ${details.date}`,
      `Time: ${details.time}`,
      `Guests: ${details.guests}`,
      `Special Requests: ${details.notes}`,
      "",
      "Please confirm my reservation.",
      "Thank you!",
    ].join("\n");

    const whatsappUrl = buildWhatsAppUrl(message);

    window.setTimeout(() => {
      if (handoffSummary) {
        handoffSummary.textContent = [
          `Name: ${details.name}`,
          `Phone: ${details.phone}`,
          `Email: ${details.email}`,
          `Date: ${details.date}`,
          `Time: ${details.time}`,
          `Guests: ${details.guests}`,
          `Special Requests: ${details.notes}`,
        ].join("\n");
      }

      if (handoffLink) {
        handoffLink.setAttribute("href", whatsappUrl);
      }

      form.hidden = true;
      if (handoff) handoff.hidden = false;

      // Trigger WhatsApp Click-to-Chat from user action; direct fallback link remains visible
      const tempAnchor = document.createElement("a");
      tempAnchor.href = whatsappUrl;
      tempAnchor.target = "_blank";
      tempAnchor.rel = "noopener noreferrer";
      tempAnchor.click();

      isSubmitting = false;
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Confirm Reservation on WhatsApp";
      }
    }, 320);
  });

  if (editBtn) {
    editBtn.addEventListener("click", () => {
      if (handoff) handoff.hidden = true;
      form.hidden = false;
      nameInput.focus();
    });
  }
}

/* ==========================================================================
   SCROLL REVEALS
   ========================================================================== */

function initScrollReveals() {
  const revealNodes = Array.from(document.querySelectorAll(".reveal"));
  if (!revealNodes.length) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealNodes.forEach((node) => node.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealNodes.forEach((node) => observer.observe(node));
}

/* ==========================================================================
   BOOT
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  hydrateSeoAndSchema();
  hydrateContactAndFooter();
  initNavigation();
  initMenu();
  initGallery();
  initTestimonials();
  initReservationForm();
  initScrollReveals();

  document.querySelectorAll("img").forEach((img) => {
    attachImageFallback(img, img.alt);
  });
});
