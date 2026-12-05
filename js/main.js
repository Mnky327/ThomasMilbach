(function () {
  "use strict";

  const projectData = {
    boegel: {
      title: "Umbau Reihenhaus „Auf’m Boegel“",
      place: "Essen-Haarzopf",
      category: "Umbau & Bestand",
      year: "2010",
      image: "./assets/images/projekt-boegel.jpg",
      gallery: ["./assets/images/projekt-boegel-02.jpg", "./assets/images/projekt-boegel-03.jpg"],
      description: "Umbau eines schmalen klassischen Reihenhauses von 5,50 m Breite aus den 1960er-Jahren. Durch den Dachausbau als Kinderebene, einen Anbau als Eingangsbereich und einen Wintergarten als Wohnebene wurde die alte Kleinteiligkeit in ein modernes, offenes Gebäude verwandelt."
    },
    platte: {
      title: "Energetische Sanierung „Weg zur Platte“",
      place: "Essen-Bredeney",
      category: "Sanierung & Barrierefreiheit",
      year: "2016–2019",
      image: "./assets/images/projekt-weg-zur-platte.jpg",
      gallery: ["./assets/images/projekt-weg-zur-platte-02.jpg", "./assets/images/projekt-weg-zur-platte-03.jpg"],
      description: "Energetische Sanierung und barrierefreie Nutzung des Dachgeschosses. Ziel war die maximale Wohnraumfläche und flexible Nutzbarkeit durch eine neue stützenfreie Dachkonstruktion sowie den Anbau eines Aufzuges."
    },
    "brucker-holt": {
      title: "Gartengestaltung „Brucker Holt“",
      place: "Essen-Bredeney",
      category: "Freiraumplanung",
      year: "2008",
      image: "./assets/images/projekt-brucker-holt.jpg",
      gallery: ["./assets/images/projekt-brucker-holt-02.jpg", "./assets/images/projekt-brucker-holt-03.jpg"],
      description: "Jeder individuell gestaltete Garten ist einzigartig und spiegelt die Lebensart seiner Bewohner wider. Im Fokus stand das harmonische Gesamtbild: Mit Pflanzen, Findlingen, Trittsteinen aus großen Natursteinplatten sowie kunstvoll angelegten Gartenteichen und Wasserläufen entstand ein ruhiger Lebensraum vor dem Haus."
    },
    stratmannshang: {
      title: "Neubau von zwei Zweifamilienhäusern „Stratmannshang“",
      place: "Essen-Gerschede",
      category: "Wohnungsbau Neubau",
      year: "2013",
      image: "./assets/images/projekt-stratmannshang.jpg",
      gallery: ["./assets/images/projekt-stratmannshang-02.jpg", "./assets/images/projekt-stratmannshang-03.jpg"],
      description: "Der Architekturanspruch der Auftraggeber zielte auf eine klassische, zeitlose Konzeption mit nachhaltiger Nutzbarkeit sowie Material- und Werktreue, die auf Dauerhaftigkeit in Form und Gestaltung setzt."
    },
    hatzperstrasse: {
      title: "Neubau Mehrfamilienhaus „Hatzperstraße“",
      place: "Essen-Haarzopf",
      category: "Wohnungsbau Neubau",
      year: "2010",
      image: "./assets/images/projekt-hatzperstrasse.jpg",
      gallery: ["./assets/images/projekt-hatzperstrasse-02.jpg", "./assets/images/projekt-hatzperstrasse-03.jpg"],
      description: "Zeitgemäßer Mehrfamilienhaus-Neubau mit klarer Struktur und nachhaltiger Wohnqualität im Essener Süden."
    },
    bunsenstrasse: {
      title: "Umbau Einfamilienhaus „Bunsenstraße“",
      place: "Mülheim an der Ruhr",
      category: "Umbau & Bestand",
      year: "2011",
      image: "./assets/images/projekt-bunsenstrasse.jpg",
      gallery: ["./assets/images/projekt-bunsenstrasse-02.jpg", "./assets/images/projekt-bunsenstrasse-03.jpg"],
      description: "Umfassender Umbau eines Einfamilienhauses mit Fokus auf zeitgemäße Raumaufteilung und Werterhalt."
    }
  };

  function initNavigation() {
    const header = document.querySelector("[data-header]");
    const toggle = document.querySelector("[data-menu-toggle]");
    const menu = document.querySelector("[data-mobile-menu]");
    const closeButton = document.querySelector("[data-menu-close]");
    if (!header || !toggle || !menu || !closeButton) return;

    const updateHeader = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });

    const closeMenu = function (restoreFocus) {
      if (menu.hidden) return;
      menu.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("no-scroll");
      if (restoreFocus) toggle.focus();
    };
    toggle.addEventListener("click", function () {
      menu.hidden = false;
      toggle.setAttribute("aria-expanded", "true");
      document.body.classList.add("no-scroll");
      closeButton.focus();
    });
    closeButton.addEventListener("click", function () { closeMenu(true); });
    menu.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu(false);
    });
    document.addEventListener("keydown", function (event) {
      if (menu.hidden) return;
      if (event.key === "Escape") {
        closeMenu(true);
      } else if (event.key === "Tab") {
        const focusable = menu.querySelectorAll("a[href], button");
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 650) closeMenu(false);
    });
  }

  function initReveal() {
    const items = document.querySelectorAll("[data-reveal]");
    if (!items.length || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("js-ready");
    const observer = new IntersectionObserver(function (entries, currentObserver) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    items.forEach(function (item) { observer.observe(item); });
  }

  function initImageFallbacks() {
    document.querySelectorAll(".image-frame img").forEach(function (image) {
      const markUnavailable = function () {
        image.hidden = true;
        const frame = image.closest(".image-frame");
        if (frame) frame.classList.add("image-unavailable");
      };
      image.addEventListener("error", markUnavailable, { once: true });
      if (image.getAttribute("src") && image.complete && image.naturalWidth === 0) markUnavailable();
    });
  }

  function initProjects() {
    const dialog = document.querySelector("[data-project-dialog]");
    if (!dialog || typeof dialog.showModal !== "function") return;
    const image = dialog.querySelector("[data-dialog-image]");
    const meta = dialog.querySelector("[data-dialog-meta]");
    const title = dialog.querySelector("[data-dialog-title]");
    const description = dialog.querySelector("[data-dialog-description]");
    const gallery = dialog.querySelector("[data-dialog-gallery]");

    document.querySelectorAll("[data-project]").forEach(function (card) {
      card.addEventListener("click", function () {
        const project = projectData[card.getAttribute("data-project")];
        if (!project) return;
        image.hidden = false;
        image.addEventListener("error", function () {
          image.hidden = true;
          image.closest(".image-frame").classList.add("image-unavailable");
        }, { once: true });
        image.src = project.image;
        image.alt = project.title;
        meta.textContent = project.category + " · " + project.year + " · " + project.place;
        title.textContent = project.title;
        description.textContent = project.description;
        gallery.replaceChildren();
        project.gallery.forEach(function (source, index) {
          const thumbnail = document.createElement("button");
          thumbnail.type = "button";
          thumbnail.setAttribute("aria-label", "Projektbild " + (index + 2) + " anzeigen");
          const thumbnailImage = document.createElement("img");
          thumbnailImage.src = source;
          thumbnailImage.alt = "";
          thumbnailImage.addEventListener("error", function () { thumbnail.hidden = true; }, { once: true });
          thumbnail.addEventListener("click", function () {
            image.src = source;
            image.alt = project.title + " – Bild " + (index + 2);
            gallery.querySelectorAll("button").forEach(function (item) { item.classList.remove("is-current"); });
            thumbnail.classList.add("is-current");
          });
          gallery.appendChild(thumbnail);
        });
        dialog.showModal();
      });
    });
    dialog.querySelector("[data-dialog-close]").addEventListener("click", function () { dialog.close(); });
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });
  }

  function initReferences() {
    const list = document.querySelector("[data-reference-list]");
    const filters = document.querySelector("[data-reference-filters]");
    const search = document.querySelector("[data-reference-search]");
    const count = document.querySelector("[data-reference-count]");
    const showAllButton = document.querySelector("[data-show-all]");
    const references = window.milbachReferences;
    if (!list || !filters || !search || !count || !showAllButton || !Array.isArray(references)) return;

    let activeFilter = "Alle";
    let showAll = false;
    const normalized = function (value) {
      return value.toLocaleLowerCase("de").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    };
    const render = function () {
      const query = normalized(search.value.trim());
      const matches = references.filter(function (reference) {
        const inCategory = activeFilter === "Alle" || reference.category === activeFilter;
        const text = normalized(reference.title + " " + reference.location + " " + reference.year);
        return inCategory && text.includes(query);
      });
      const visible = showAll || query || activeFilter !== "Alle" ? matches : matches.slice(0, 12);
      list.replaceChildren();
      visible.forEach(function (reference) {
        const row = document.createElement("article");
        row.className = "reference-row";
        const year = document.createElement("span");
        year.className = "reference-year";
        year.textContent = reference.year;
        const title = document.createElement("span");
        title.className = "reference-title";
        title.textContent = reference.title;
        const location = document.createElement("span");
        location.className = "reference-location";
        location.textContent = reference.location;
        const category = document.createElement("span");
        category.className = "reference-category";
        category.textContent = reference.category;
        row.append(year, title, location, category);
        list.appendChild(row);
      });
      count.textContent = matches.length === 1 ? "1 Referenz" : matches.length + " Referenzen";
      showAllButton.hidden = matches.length <= 12 || Boolean(query) || activeFilter !== "Alle";
      showAllButton.setAttribute("aria-expanded", String(showAll));
      showAllButton.innerHTML = showAll ? 'Weniger anzeigen <span aria-hidden="true">−</span>' : 'Alle Referenzen anzeigen <span aria-hidden="true">＋</span>';
      if (!matches.length) {
        const empty = document.createElement("p");
        empty.className = "reference-empty";
        empty.textContent = "Keine passenden Referenzen gefunden.";
        list.appendChild(empty);
      }
    };

    filters.addEventListener("click", function (event) {
      const button = event.target.closest("[data-filter]");
      if (!button) return;
      activeFilter = button.getAttribute("data-filter");
      filters.querySelectorAll("[data-filter]").forEach(function (tab) {
        const isActive = tab === button;
        tab.classList.toggle("is-active", isActive);
        tab.setAttribute("aria-pressed", String(isActive));
      });
      showAll = false;
      render();
    });
    search.addEventListener("input", function () {
      showAll = false;
      render();
    });
    showAllButton.addEventListener("click", function () {
      showAll = !showAll;
      render();
    });
    render();
  }

  function initContactForm() {
    const form = document.querySelector("[data-contact-form]");
    const status = document.querySelector("[data-form-status]");
    if (!form || !status) return;
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const values = new FormData(form);
      const subject = "Anfrage über die Website – " + values.get("project-type");
      const body = [
        "Name: " + values.get("name"),
        "E-Mail: " + values.get("email"),
        "Telefon: " + (values.get("phone") || "Nicht angegeben"),
        "Bauvorhaben: " + values.get("project-type"),
        "",
        "Nachricht:",
        values.get("message")
      ].join("\n");
      window.location.href = "mailto:architekt@thomas-milbach.de?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      status.textContent = "Ihr E-Mail-Entwurf wird geöffnet. Sie können ihn dort prüfen und absenden.";
    });
  }

  function initYear() {
    const year = document.querySelector("[data-current-year]");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  initNavigation();
  initReveal();
  initImageFallbacks();
  initProjects();
  initReferences();
  initContactForm();
  initYear();
}());
