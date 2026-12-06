/* ==========================================================
   Gulf Bites — connect page
   1) Menu pop-up viewer (tabs + zoom)
   2) Placeholder links do nothing until you paste the real URL
   ========================================================== */
(function () {
  "use strict";

  /* ---------- Menu pages (files live in assets/menu/) ---------- */
  var PAGES = [
    { label: "Shawarma & Burgers", src: "assets/menu/menu-1.jpg" },
    { label: "Broast & Pizza", src: "assets/menu/menu-2.jpg" },
    { label: "Noodles & Starters", src: "assets/menu/menu-3.jpg" },
    { label: "Bukhari Rice", src: "assets/menu/menu-4.jpg" },
    { label: "Kunafa", src: "assets/menu/menu-5.jpg" }
  ];

  var modal = document.getElementById("menu-modal");
  var openBtn = document.getElementById("menu-open");
  var tabsEl = document.getElementById("mm-tabs");
  var body = document.getElementById("mm-body");
  var img = document.getElementById("mm-img");
  var zoomIn = document.getElementById("mm-in");
  var zoomOut = document.getElementById("mm-out");
  var levelEl = document.getElementById("mm-level");
  var closeBtn = modal ? modal.querySelector(".mm-close") : null;

  var ZOOMS = [1, 1.5, 2, 3];
  var zoomIdx = 0;
  var current = 0;
  var tabButtons = [];

  function setZoom(i) {
    zoomIdx = Math.max(0, Math.min(ZOOMS.length - 1, i));
    var z = ZOOMS[zoomIdx];
    var big = window.matchMedia("(min-width: 900px)").matches;
    if (z === 1) {
      img.style.width = "";
    } else {
      var base = big ? Math.min(body.clientWidth, 780) : body.clientWidth;
      img.style.width = Math.round(base * z) + "px";
    }
    body.classList.toggle("zoomed", z > 1);
    levelEl.textContent = z === 1 ? "Fit" : Math.round(z * 100) + "%";
    zoomOut.disabled = zoomIdx === 0;
    zoomIn.disabled = zoomIdx === ZOOMS.length - 1;
  }

  function showPage(i) {
    current = i;
    img.src = PAGES[i].src;
    img.alt = "Gulf Bites menu: " + PAGES[i].label;
    tabButtons.forEach(function (b, n) {
      b.setAttribute("aria-selected", n === i ? "true" : "false");
    });
    setZoom(0);
    body.scrollTo(0, 0);
    // warm up the next page
    if (PAGES[i + 1]) new Image().src = PAGES[i + 1].src;
  }

  function buildTabs() {
    PAGES.forEach(function (p, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "mm-tab";
      b.setAttribute("role", "tab");
      b.textContent = p.label;
      b.addEventListener("click", function () {
        showPage(i);
        b.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
      });
      tabsEl.appendChild(b);
      tabButtons.push(b);
    });
  }

  function openMenu() {
    if (typeof modal.showModal !== "function") {
      window.open(PAGES[0].src, "_blank", "noopener");
      return;
    }
    modal.showModal();
    document.body.classList.add("lock");
    showPage(current);
  }

  function closeMenu() {
    if (modal.open) modal.close();
  }

  if (modal && openBtn) {
    buildTabs();

    openBtn.addEventListener("click", function (e) {
      e.preventDefault();
      openMenu();
    });
    closeBtn.addEventListener("click", closeMenu);
    modal.addEventListener("close", function () {
      document.body.classList.remove("lock");
    });

    // tap the picture to zoom in / back out
    img.addEventListener("click", function () {
      setZoom(zoomIdx === 0 ? 2 : 0);
    });
    zoomIn.addEventListener("click", function () { setZoom(zoomIdx + 1); });
    zoomOut.addEventListener("click", function () { setZoom(zoomIdx - 1); });

    // arrow keys flip pages
    modal.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" && current < PAGES.length - 1) showPage(current + 1);
      if (e.key === "ArrowLeft" && current > 0) showPage(current - 1);
    });
  }

  /* ---------- Placeholder links ---------- */
  document.querySelectorAll("a[data-placeholder]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      var href = a.getAttribute("href");
      if (!href || href === "#" || href.indexOf("PLACE_ID") !== -1) e.preventDefault();
    });
  });
})();
