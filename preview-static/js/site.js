/**
 * Shared header, footer and small behaviours for the preview site.
 * Company details live in SITE so they are changed in one place only.
 */
(function () {
  "use strict";

  var SITE = {
    name: "Aarav Telecom Solutions",
    tagline: "We do what we commit",
    phoneDisplay: "+91 78893 63199",
    phoneHref: "tel:+917889363199",
    email: "support@aaravtelecom.in",
    address: "#71, 1st Floor, opposite McDonald's, Sukh Enclave, Kharar",
    nav: [
      { href: "index.html", label: "Home" },
      { href: "digital.html", label: "Digital" },
      { href: "it.html", label: "IT" },
      { href: "telecom.html", label: "Telecom" },
      { href: "about.html", label: "About Us" },
      { href: "contact.html", label: "Contact", cta: true }
    ]
  };

  var LOGO_SVG =
    '<svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true" focusable="false">' +
    '<g fill="none" stroke="#0f4fa8" stroke-width="2">' +
    '<circle cx="18" cy="18" r="4"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="31" r="3"/>' +
    '<circle cx="5" cy="18" r="3"/><circle cx="31" cy="18" r="3"/>' +
    '<path d="M18 8v6M18 22v6M8 18h6M22 18h6"/></g></svg>';

  function currentPage() {
    var file = window.location.pathname.split("/").pop();
    return file || "index.html";
  }

  function renderHeader(target) {
    var page = currentPage();
    var links = SITE.nav.map(function (item) {
      var attrs = ' href="' + item.href + '"';
      if (item.href === page) { attrs += ' aria-current="page"'; }
      if (item.cta) { attrs += ' class="nav-cta"'; }
      return "<li><a" + attrs + ">" + item.label + "</a></li>";
    }).join("");

    target.innerHTML =
      '<p class="preview-strip">Preview draft for review. Items tagged <span class="tbc">To confirm</span> are waiting for details from you.</p>' +
      '<header class="site-header"><div class="wrap header-inner">' +
      '<a class="brand" href="index.html">' + LOGO_SVG +
      "<span>" + SITE.name + "<small>" + SITE.tagline + "</small></span></a>" +
      '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>' +
      '<nav class="site-nav" id="site-nav" aria-label="Main"><ul>' + links + "</ul></nav>" +
      "</div></header>";

    var toggle = target.querySelector(".nav-toggle");
    var nav = target.querySelector(".site-nav");
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  function renderFooter(target) {
    var links = SITE.nav.map(function (item) {
      return '<li><a href="' + item.href + '">' + item.label + "</a></li>";
    }).join("");

    target.innerHTML =
      '<footer class="site-footer"><div class="wrap">' +
      '<div class="footer-grid">' +
      "<div><h2>" + SITE.name + "</h2><p>" + SITE.tagline + ". Telecom, IT and digital solutions from one partner.</p></div>" +
      "<div><h2>Pages</h2><ul>" + links + "</ul></div>" +
      "<div><h2>Contact</h2><ul>" +
      '<li><a href="' + SITE.phoneHref + '">' + SITE.phoneDisplay + "</a></li>" +
      '<li><a href="mailto:' + SITE.email + '">' + SITE.email + "</a></li>" +
      "<li>" + SITE.address + "</li></ul></div>" +
      "</div>" +
      '<p class="footer-bottom">&copy; ' + new Date().getFullYear() + " " + SITE.name + ". All rights reserved.</p>" +
      "</div></footer>";
  }

  function fillContactDetails() {
    var map = {
      phone: '<a href="' + SITE.phoneHref + '">' + SITE.phoneDisplay + "</a>",
      email: '<a href="mailto:' + SITE.email + '">' + SITE.email + "</a>",
      address: SITE.address
    };
    document.querySelectorAll("[data-site]").forEach(function (el) {
      var key = el.getAttribute("data-site");
      if (map[key]) { el.innerHTML = map[key]; }
    });
  }

  function wirePreviewForm() {
    var form = document.querySelector("[data-preview-form]");
    if (!form) { return; }
    var note = form.querySelector(".form-note");
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      note.hidden = false;
      note.focus();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var header = document.getElementById("site-header");
    var footer = document.getElementById("site-footer");
    if (header) { renderHeader(header); }
    if (footer) { renderFooter(footer); }
    fillContactDetails();
    wirePreviewForm();
  });
})();
