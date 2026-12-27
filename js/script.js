/* =========================================================
   Royal Bites — Interactive Functionality
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  // Fallback image in case any remote photo fails to load
  const FALLBACK_IMAGE =
    "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=900&q=80";

  // ---------------------------------------------------------
  // 1. Menu Data (6 Categories)
  // ---------------------------------------------------------
  const menuItems = [
    // Starters
    {
      name: "Smoked Paneer Tikka Angara",
      category: "starters",
      categoryLabel: "Starters",
      price: "₹340",
      veg: true,
      description:
        "Charcoal-grilled cottage cheese cubes marinated in hung curd, Kashmiri chilli, and roasted carom seeds.",
      image:
        "https://images.unsplash.com/photo-1737141499784-3d61670ec870?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Crispy Jodhpuri Samosa Trio",
      category: "starters",
      categoryLabel: "Starters",
      price: "₹210",
      veg: true,
      description:
        "Golden flaky pastry parcels stuffed with spiced potatoes, green peas, and roasted cashews with tamarind chutney.",
      image:
        "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Royal Murgh Roast 65",
      category: "starters",
      categoryLabel: "Starters",
      price: "₹380",
      veg: false,
      description:
        "Crisp spice-tossed chicken bites tempered with curry leaves, crushed black pepper, and fresh lime.",
      image:
        "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=800&q=80",
    },

    // Main Course
    {
      name: "Paneer Lababdar Royal",
      category: "main-course",
      categoryLabel: "Main Course",
      price: "₹390",
      veg: true,
      description:
        "Soft paneer simmered in a rich tomato, melon-seed, and cashew gravy finished with ginger juliennes and butter.",
      image:
        "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Old Delhi Butter Chicken",
      category: "main-course",
      categoryLabel: "Main Course",
      price: "₹440",
      veg: false,
      description:
        "Tandoor-charred chicken folded into a velvety tomato-butter makhani sauce with aromatic kasuri methi.",
      image:
        "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Mewari Royal Laal Maas",
      category: "main-course",
      categoryLabel: "Main Course",
      price: "₹580",
      veg: false,
      description:
        "Traditional Rajasthani slow-cooked mutton infused with smoked Mathania red chillies, garlic, and pure ghee.",
      image:
        "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
    },

    // Biryani
    {
      name: "Nawabi Zafrani Chicken Biryani",
      category: "biryani",
      categoryLabel: "Biryani",
      price: "₹460",
      veg: false,
      description:
        "Clay-pot dum cooked basmati rice layered with saffron, mint, fried onions, and tender spiced chicken.",
      image:
        "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Subz Royal Dum Biryani",
      category: "biryani",
      categoryLabel: "Biryani",
      price: "₹360",
      veg: true,
      description:
        "Fragrant aged basmati rice slow-steamed with seasonal vegetables, paneer, kewra essence, and burhani raita.",
      image:
        "https://images.unsplash.com/photo-1742599361498-79824d24e355?auto=format&fit=crop&w=800&q=80",
    },

    // Breads
    {
      name: "Charcoal Garlic Butter Naan",
      category: "breads",
      categoryLabel: "Breads",
      price: "₹95",
      veg: true,
      description:
        "Hand-stretched tandoori leavened bread brushed generously with roasted garlic butter and fresh coriander.",
      image:
        "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Tandoori Lachha & Roti Basket",
      category: "breads",
      categoryLabel: "Breads",
      price: "₹240",
      veg: true,
      description:
        "Assorted basket featuring flaky multi-layered Lachha Paratha, Butter Naan, and crisp Missi Roti.",
      image:
        "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=80",
    },

    // Desserts
    {
      name: "Kesar Pistachio Rasmalai",
      category: "desserts",
      categoryLabel: "Desserts",
      price: "₹190",
      veg: true,
      description:
        "Delicate poached milk dumplings soaked in chilled saffron-cardamom rabri topped with crushed pistachios.",
      image:
        "https://images.unsplash.com/photo-1590671909091-43ff144014fe?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Royal Matka Kulfi",
      category: "desserts",
      categoryLabel: "Desserts",
      price: "₹170",
      veg: true,
      description:
        "Slow-reduced creamy traditional Indian ice cream infused with green cardamom, saffron strands, and almonds.",
      image:
        "https://images.unsplash.com/photo-1711043484522-ad01c2bd769b?auto=format&fit=crop&w=800&q=80",
    },

    // Beverages
    {
      name: "Kulhad Royal Masala Chai",
      category: "beverages",
      categoryLabel: "Beverages",
      price: "₹110",
      veg: true,
      description:
        "Assam black tea brewed with crushed ginger, cardamom, cinnamon, and creamy milk served in an earthen cup.",
      image:
        "https://images.unsplash.com/photo-1528287942171-fbe365d1d9ac?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Roasted Hazelnut Cold Brew",
      category: "beverages",
      categoryLabel: "Beverages",
      price: "₹180",
      veg: true,
      description:
        "Velvety spiced espresso blend chilled over ice—crafted for coffee lovers and student catch-ups.",
      image:
        "https://images.unsplash.com/photo-1512568400610-62da28bc8a13?auto=format&fit=crop&w=800&q=80",
    },
  ];

  // Attach image fallback safety to all static images too
  document.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", () => {
      if (img.src !== FALLBACK_IMAGE) {
        img.src = FALLBACK_IMAGE;
      }
    });
  });

  // ---------------------------------------------------------
  // 2. Render & Filter Menu
  // ---------------------------------------------------------
  const menuGrid = document.getElementById("menuGrid");
  const filterButtons = document.querySelectorAll(".filter-btn");

  function renderMenu(category = "all") {
    const filtered =
      category === "all"
        ? menuItems
        : menuItems.filter((item) => item.category === category);

    menuGrid.innerHTML = filtered
      .map(
        (item) => `
      <article class="menu-card">
        <div class="menu-card-img">
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
          <span class="menu-category-pill">${item.categoryLabel}</span>
          <span class="menu-diet-badge ${item.veg ? "" : "non-veg"}" title="${item.veg ? "Vegetarian" : "Non-Vegetarian"}">
            <span></span>
          </span>
        </div>
        <div class="menu-card-body">
          <div class="menu-card-top">
            <h3>${item.name}</h3>
            <span class="menu-price">${item.price}</span>
          </div>
          <p>${item.description}</p>
        </div>
      </article>
    `
      )
      .join("");

    // Ensure dynamic menu images also have fallback protection
    menuGrid.querySelectorAll("img").forEach((img) => {
      img.addEventListener("error", () => {
        if (img.src !== FALLBACK_IMAGE) img.src = FALLBACK_IMAGE;
      });
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderMenu(btn.dataset.category);
    });
  });

  renderMenu("all");

  // ---------------------------------------------------------
  // 3. Theme Toggle (Light / Dark) with localStorage
  // ---------------------------------------------------------
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("royal-bites-theme") || "light";
  htmlEl.setAttribute("data-theme", savedTheme);

  themeToggle.addEventListener("click", () => {
    const nextTheme =
      htmlEl.getAttribute("data-theme") === "light" ? "dark" : "light";
    htmlEl.setAttribute("data-theme", nextTheme);
    localStorage.setItem("royal-bites-theme", nextTheme);
  });

  // ---------------------------------------------------------
  // 4. Mobile Navigation Menu
  // ---------------------------------------------------------
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  function closeMobileMenu() {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  // ---------------------------------------------------------
  // 5. Header Scroll State, Active Nav Link & Back-to-Top
  // ---------------------------------------------------------
  const header = document.getElementById("header");
  const backToTop = document.getElementById("backToTop");
  const sections = document.querySelectorAll("main section[id]");
  const navLinkItems = document.querySelectorAll(".nav-link");

  function handleScroll() {
    const scrollY = window.scrollY;
    header.classList.toggle("scrolled", scrollY > 30);
    backToTop.classList.toggle("visible", scrollY > 420);

    let currentId = "home";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (scrollY >= top) {
        currentId = sec.getAttribute("id");
      }
    });

    navLinkItems.forEach((link) => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === `#${currentId}`
      );
    });
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // ---------------------------------------------------------
  // 6. Gallery Lightbox
  // ---------------------------------------------------------
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  let currentGalleryIndex = 0;

  function openLightbox(index) {
    currentGalleryIndex = index;
    const item = galleryItems[index];
    lightboxImg.src = item.dataset.src;
    lightboxImg.alt = item.querySelector("img").alt;
    lightboxCaption.textContent = item.dataset.caption || "";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  function showGalleryStep(step) {
    currentGalleryIndex =
      (currentGalleryIndex + step + galleryItems.length) % galleryItems.length;
    openLightbox(currentGalleryIndex);
  }

  galleryItems.forEach((item, index) => {
    item.addEventListener("click", () => openLightbox(index));
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", () => showGalleryStep(-1));
  lightboxNext.addEventListener("click", () => showGalleryStep(1));

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showGalleryStep(-1);
    if (e.key === "ArrowRight") showGalleryStep(1);
  });

  // ---------------------------------------------------------
  // 7. Reservation Form Validation & Demo Confirmation Modal
  // ---------------------------------------------------------
  const form = document.getElementById("reservationForm");
  const resName = document.getElementById("resName");
  const resPhone = document.getElementById("resPhone");
  const resEmail = document.getElementById("resEmail");
  const resGuests = document.getElementById("resGuests");
  const resDate = document.getElementById("resDate");
  const resTime = document.getElementById("resTime");
  const resNotes = document.getElementById("resNotes");

  const reservationModal = document.getElementById("reservationModal");
  const reservationSummary = document.getElementById("reservationSummary");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const modalBackdrop = document.getElementById("modalBackdrop");

  // Prevent choosing past dates
  const todayISO = new Date().toISOString().split("T")[0];
  resDate.setAttribute("min", todayISO);

  function setError(input, errId, message) {
    const errEl = document.getElementById(errId);
    errEl.textContent = message;
    input.classList.toggle("invalid", Boolean(message));
  }

  function validateReservationForm() {
    let valid = true;

    const nameVal = resName.value.trim();
    if (nameVal.length < 2) {
      setError(resName, "errName", "Please enter your full name (at least 2 characters).");
      valid = false;
    } else {
      setError(resName, "errName", "");
    }

    const cleanPhone = resPhone.value.replace(/\D/g, "");
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setError(resPhone, "errPhone", "Enter a valid 10-digit Indian mobile number.");
      valid = false;
    } else {
      setError(resPhone, "errPhone", "");
    }

    const emailVal = resEmail.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      setError(resEmail, "errEmail", "Please enter a valid email address.");
      valid = false;
    } else {
      setError(resEmail, "errEmail", "");
    }

    if (!resGuests.value) {
      setError(resGuests, "errGuests", "Please select the number of guests.");
      valid = false;
    } else {
      setError(resGuests, "errGuests", "");
    }

    if (!resDate.value || resDate.value < todayISO) {
      setError(resDate, "errDate", "Please choose today or a future date.");
      valid = false;
    } else {
      setError(resDate, "errDate", "");
    }

    if (!resTime.value) {
      setError(resTime, "errTime", "Please select a preferred dining time slot.");
      valid = false;
    } else {
      setError(resTime, "errTime", "");
    }

    return valid;
  }

  function escapeHTML(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateReservationForm()) return;

    const notesText = resNotes.value.trim() || "None specified";

    reservationSummary.innerHTML = `
      <div><strong>Guest Name:</strong> ${escapeHTML(resName.value.trim())}</div>
      <div><strong>Phone:</strong> ${escapeHTML(resPhone.value.trim())}</div>
      <div><strong>Email:</strong> ${escapeHTML(resEmail.value.trim())}</div>
      <div><strong>Party Size:</strong> ${escapeHTML(resGuests.value)}</div>
      <div><strong>Date &amp; Time:</strong> ${escapeHTML(resDate.value)} · ${escapeHTML(resTime.value)}</div>
      <div><strong>Special Notes:</strong> ${escapeHTML(notesText)}</div>
    `;

    reservationModal.hidden = false;
    document.body.style.overflow = "hidden";
    form.reset();
  });

  function closeReservationModal() {
    reservationModal.hidden = true;
    document.body.style.overflow = "";
  }

  closeModalBtn.addEventListener("click", closeReservationModal);
  modalBackdrop.addEventListener("click", closeReservationModal);

  // ---------------------------------------------------------
  // 8. Scroll Reveal Observer & Footer Year
  // ---------------------------------------------------------
  document.getElementById("currentYear").textContent = new Date().getFullYear();

  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("revealed"));
  }
});