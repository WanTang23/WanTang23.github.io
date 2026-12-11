/* ============================================================
   Personal portfolio - small interaction layer
   No framework: only the mobile menu and the footer year.
   ============================================================ */

(function () {
  "use strict";

  var nav = document.querySelector(".nav");
  var toggle = document.querySelector(".nav__toggle");
  var menu = document.getElementById("nav-menu");

  if (nav && toggle && menu) {
    // Keep the class on .nav and the ARIA state on the button in sync,
    // so the visual state and the state exposed to screen readers never drift.
    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    }

    toggle.addEventListener("click", function () {
      setOpen(!nav.classList.contains("is-open"));
    });

    // Choosing a section closes the menu instead of leaving it over the page.
    menu.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setOpen(false);
      }
    });

    // Keyboard users must be able to dismiss the menu and keep their focus.
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    // Resizing past the mobile breakpoint would otherwise leave the menu
    // in a hidden-but-focusable state.
    window.addEventListener("resize", function () {
      if (window.innerWidth > 720) {
        setOpen(false);
      }
    });
  }

  // Write the current year once, so the footer does not go stale.
  var year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
})();
