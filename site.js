(() => {
  // Common Toast Notification helper
  const toast = (message) => {
    let node = document.getElementById("site-toast");
    if (!node) {
      node = document.createElement("div");
      node.id = "site-toast";
      node.setAttribute("role", "status");
      Object.assign(node.style, {
        position: "fixed",
        left: "50%",
        bottom: "28px",
        zIndex: "9999",
        maxWidth: "calc(100vw - 32px)",
        transform: "translate(-50%, 20px)",
        padding: "13px 18px",
        borderRadius: "10px",
        background: "#001b3d",
        color: "#fff",
        boxShadow: "0 12px 35px rgba(0, 27, 61, .28)",
        font: "600 14px/1.4 Inter, system-ui, sans-serif",
        opacity: "0",
        transition: "opacity .2s ease, transform .2s ease"
      });
      document.body.appendChild(node);
    }
    node.textContent = message;
    node.style.opacity = "1";
    node.style.transform = "translate(-50%, 0)";
    clearTimeout(window.__siteToastTimer);
    window.__siteToastTimer = setTimeout(() => {
      node.style.opacity = "0";
      node.style.transform = "translate(-50%, 20px)";
    }, 2800);
  };

  // Search logic
  const handleSearch = () => {
    const query = window.prompt("Search Secure Drive solutions:");
    if (!query) return;
    const q = query.toLowerCase();
    
    if (q.includes("taxi")) {
      if (q.includes("detail") || q.includes("monitor")) {
        window.location.href = "taxi-detail.html";
      } else if (q.includes("ai") || q.includes("mdvr")) {
        window.location.href = "taxi-ai.html";
      } else {
        window.location.href = "taxi.html";
      }
    } else if (q.includes("bus")) {
      if (q.includes("detail") || q.includes("surveillance")) {
        window.location.href = "bus-detail.html";
      } else if (q.includes("monitor")) {
        window.location.href = "bus-monitoring.html";
      } else {
        window.location.href = "bus.html";
      }
    } else if (q.includes("truck") || q.includes("logistics")) {
      if (q.includes("detail") || q.includes("mdvr") || q.includes("protect")) {
        window.location.href = "truck-detail.html";
      } else if (q.includes("online") || q.includes("surveillance")) {
        window.location.href = "surveillance.html";
      } else {
        window.location.href = "truck.html";
      }
    } else if (q.includes("ai") || q.includes("tech") || q.includes("adas") || q.includes("dsm")) {
      window.location.href = "ai.html";
    } else if (q.includes("about") || q.includes("team") || q.includes("company")) {
      window.location.href = "about.html";
    } else if (q.includes("contact") || q.includes("quote") || q.includes("sales") || q.includes("demo")) {
      window.location.href = "contact.html";
    } else {
      toast(`No direct matches found for "${query}". Try searching "truck", "taxi", or "bus".`);
    }
  };

  // Setup Event Listeners
  document.addEventListener("DOMContentLoaded", () => {
    // 1. Mobile Menu Toggle
    const menuToggle = document.getElementById("mobile-menu-toggle");
    const mobileMenu = document.getElementById("mobile-menu");
    
    if (menuToggle && mobileMenu) {
      menuToggle.addEventListener("click", () => {
        const isHidden = mobileMenu.classList.contains("hidden");
        if (isHidden) {
          mobileMenu.classList.remove("hidden");
          menuToggle.querySelector(".material-symbols-outlined").textContent = "close";
        } else {
          mobileMenu.classList.add("hidden");
          menuToggle.querySelector(".material-symbols-outlined").textContent = "menu";
        }
      });
    }

    // 2. Search Button Handler
    const searchBtn = document.getElementById("site-search-btn");
    if (searchBtn) {
      searchBtn.addEventListener("click", (e) => {
        e.preventDefault();
        handleSearch();
      });
    }

    // 3. Language Button Handler
    const langBtn = document.getElementById("site-lang-btn");
    if (langBtn) {
      langBtn.addEventListener("click", (e) => {
        e.preventDefault();
        toast("English is currently selected.");
      });
    }

    // 4. Form Submit Listener
    document.querySelectorAll("form").forEach((form) => {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!form.checkValidity()) {
          form.reportValidity();
          return;
        }
        toast("Thanks! Your details are ready to be sent once the site backend is connected.");
        form.reset();
      });
    });

    // 5. Handle standard buttons or links with stub coming-soon warnings
    document.body.addEventListener("click", (event) => {
      const control = event.target.closest("a, button");
      if (!control) return;
      const href = control.getAttribute("href");
      const label = (control.innerText || control.textContent || "").trim().toLowerCase();
      
      const ctaPhrases = [
        "request demo", "request a demo", "contact sales", "get a quote", "get started",
        "request a quote", "talk to a fleet expert", "contact us", "talk to an ai expert",
        "free quote", "inquire now", "request quote", "contact our fleet experts",
        "request technical consultation"
      ];
      
      // Redirect CTA buttons/links to contact.html
      if (ctaPhrases.some(phrase => label.includes(phrase))) {
        window.location.href = "contact.html";
        event.preventDefault();
        return;
      }

      // Special case for "explore solution" or "explore solutions"
      if (label.includes("explore solution")) {
        if (!href || href === "#" || href.startsWith("javascript:")) {
          window.location.href = "contact.html";
          event.preventDefault();
          return;
        }
      }

      // WhatsApp trigger
      if (label.includes("whatsapp")) {
        window.open("https://wa.me/", "_blank", "noopener");
        event.preventDefault();
        return;
      }
      
      // Email trigger
      if (label.includes("send inquiry") || label === "mail") {
        window.location.href = "mailto:info@mediavisioninfo.com";
        event.preventDefault();
        return;
      }

      // Download/Datasheet trigger
      if (label.includes("download") || label.includes("datasheet") || label.includes("technical spec") || label.includes("catalog") || label.includes("brochure") || label.includes("documentation")) {
        if (href && href !== "#" && !href.startsWith("javascript:") && !href.startsWith("#")) {
          // Allow valid navigation links (e.g. Explore Technical Specs card link to bus-detail.html) to proceed
          return;
        }
        toast("Technical resources are being prepared. Contact us for the latest document.");
        event.preventDefault();
        return;
      }

      // Privacy/Terms/Policy triggers
      if (label.includes("privacy policy") || label.includes("terms of service") || label.includes("cookie policy") || label.includes("security compliance") || label.includes("warranty")) {
        if (href && href !== "#" && !href.startsWith("javascript:") && !href.startsWith("#")) {
          return;
        }
        toast("This policy page is coming soon.");
        event.preventDefault();
        return;
      }

      // Navigation helpers for unmapped hrefs
      if (href === "#") {
        event.preventDefault();
        toast("This section is coming soon.");
      }
    });

    // 6. Simple scroll effect for navbar styling
    window.addEventListener("scroll", () => {
      const nav = document.querySelector("nav");
      if (!nav) return;
      if (window.scrollY > 50) {
        nav.classList.add("shadow-md", "py-1");
        nav.classList.remove("shadow-sm", "py-0");
      } else {
        nav.classList.add("shadow-sm", "py-0");
        nav.classList.remove("shadow-md", "py-1");
      }
    });
  });
})();
