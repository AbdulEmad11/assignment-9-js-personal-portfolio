var html = document.documentElement;
var body = document.body;

var navLinks = document.querySelectorAll(".nav-links a");

function setActiveLink() {
  var position = window.scrollY + 150;
  var current = "";

  for (var i = 0; i < navLinks.length; i++) {
    var id = navLinks[i].getAttribute("href");
    var section = document.querySelector(id);
    var top = section.getBoundingClientRect().top + window.scrollY;
    if (position >= top) {
      current = id;
    }
  }

  for (var j = 0; j < navLinks.length; j++) {
    if (navLinks[j].getAttribute("href") == current) {
      navLinks[j].classList.add("active");
    } else {
      navLinks[j].classList.remove("active");
    }
  }
}

var themeButton = document.getElementById("theme-toggle-button");

function setTheme(mode) {
  if (mode == "dark") {
    html.classList.add("dark");
    themeButton.setAttribute("aria-pressed", "true");
  } else {
    html.classList.remove("dark");
    themeButton.setAttribute("aria-pressed", "false");
  }
  localStorage.setItem("theme", mode);
}

themeButton.addEventListener("click", function () {
  if (html.classList.contains("dark")) {
    setTheme("light");
  } else {
    setTheme("dark");
  }
});

var filterButtons = document.querySelectorAll(".portfolio-filter");
var portfolioItems = document.querySelectorAll(".portfolio-item");

var activeClasses = ["active", "bg-linear-to-r", "from-primary", "to-secondary", "text-white"];
var normalClasses = ["bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300", "hover:bg-slate-100", "dark:hover:bg-slate-700", "border", "border-slate-300", "dark:border-slate-700"];

function changeClasses(button, removeList, addList) {
  for (var i = 0; i < removeList.length; i++) {
    button.classList.remove(removeList[i]);
  }
  for (var j = 0; j < addList.length; j++) {
    button.classList.add(addList[j]);
  }
}

function filterProjects(clickedButton) {
  var filter = clickedButton.getAttribute("data-filter");

  for (var i = 0; i < filterButtons.length; i++) {
    if (filterButtons[i] == clickedButton) {
      changeClasses(filterButtons[i], normalClasses, activeClasses);
      filterButtons[i].setAttribute("aria-pressed", "true");
    } else {
      changeClasses(filterButtons[i], activeClasses, normalClasses);
      filterButtons[i].setAttribute("aria-pressed", "false");
    }
  }

  for (var j = 0; j < portfolioItems.length; j++) {
    var item = portfolioItems[j];
    var category = item.getAttribute("data-category");
    if (filter == "all" || filter == category) {
      item.classList.remove("hidden");
      item.classList.remove("reveal");
      item.classList.remove("in-view");
      item.classList.remove("filter-pop");
      void item.offsetWidth;
      item.classList.add("filter-pop");
    } else {
      item.classList.add("hidden");
    }
  }
}

for (var f = 0; f < filterButtons.length; f++) {
  filterButtons[f].addEventListener("click", function () {
    filterProjects(this);
  });
}

var carousel = document.getElementById("testimonials-carousel");
var cards = document.querySelectorAll(".testimonial-card");
var nextButton = document.getElementById("next-testimonial");
var prevButton = document.getElementById("prev-testimonial");
var dots = document.querySelectorAll(".carousel-indicator");
var index = 0;
var timer;

function cardsPerView() {
  if (window.innerWidth >= 1024) {
    return 3;
  } else if (window.innerWidth >= 640) {
    return 2;
  } else {
    return 1;
  }
}

function lastIndex() {
  return cards.length - cardsPerView();
}

function showSlide() {
  var move = index * (100 / cardsPerView());
  carousel.style.transform = "translateX(" + move + "%)";

  var activeDot = index;
  if (activeDot > dots.length - 1) {
    activeDot = dots.length - 1;
  }

  for (var i = 0; i < dots.length; i++) {
    if (i == activeDot) {
      dots[i].classList.remove("bg-slate-400");
      dots[i].classList.remove("dark:bg-slate-600");
      dots[i].classList.add("bg-accent");
      dots[i].setAttribute("aria-selected", "true");
    } else {
      dots[i].classList.remove("bg-accent");
      dots[i].classList.add("bg-slate-400");
      dots[i].classList.add("dark:bg-slate-600");
      dots[i].setAttribute("aria-selected", "false");
    }
  }
}

function nextSlide() {
  if (index >= lastIndex()) {
    index = 0;
  } else {
    index = index + 1;
  }
  showSlide();
}

function prevSlide() {
  if (index <= 0) {
    index = lastIndex();
  } else {
    index = index - 1;
  }
  showSlide();
}

function startTimer() {
  clearInterval(timer);
  timer = setInterval(nextSlide, 5000);
}

nextButton.addEventListener("click", function () {
  nextSlide();
  startTimer();
});

prevButton.addEventListener("click", function () {
  prevSlide();
  startTimer();
});

for (var d = 0; d < dots.length; d++) {
  dots[d].addEventListener("click", function () {
    index = Number(this.getAttribute("data-index"));
    if (index > lastIndex()) {
      index = lastIndex();
    }
    showSlide();
    startTimer();
  });
}

carousel.addEventListener("mouseenter", function () {
  clearInterval(timer);
});

carousel.addEventListener("mouseleave", function () {
  startTimer();
});

var startX = 0;

carousel.addEventListener("touchstart", function (e) {
  startX = e.touches[0].clientX;
});

carousel.addEventListener("touchend", function (e) {
  var diff = e.changedTouches[0].clientX - startX;
  if (diff < -50) {
    nextSlide();
    startTimer();
  } else if (diff > 50) {
    prevSlide();
    startTimer();
  }
});

window.addEventListener("resize", function () {
  if (index > lastIndex()) {
    index = lastIndex();
  }
  showSlide();
});

var settingsButton = document.getElementById("settings-toggle");
var sidebar = document.getElementById("settings-sidebar");
var closeButton = document.getElementById("close-settings");
var resetButton = document.getElementById("reset-settings");
var fontButtons = document.querySelectorAll(".font-option");
var colorsGrid = document.getElementById("theme-colors-grid");
var themeMeta = document.querySelector('meta[name="theme-color"]');

settingsButton.style.transition = "right 0.3s, background-color 0.3s cubic-bezier(.22,1,.36,1)";

function openSidebar() {
  sidebar.classList.remove("translate-x-full");
  sidebar.setAttribute("aria-hidden", "false");
  settingsButton.setAttribute("aria-expanded", "true");
  settingsButton.style.right = sidebar.offsetWidth + "px";
}

function closeSidebar() {
  sidebar.classList.add("translate-x-full");
  sidebar.setAttribute("aria-hidden", "true");
  settingsButton.setAttribute("aria-expanded", "false");
  settingsButton.style.right = "0px";
}

settingsButton.addEventListener("click", function () {
  if (settingsButton.getAttribute("aria-expanded") == "true") {
    closeSidebar();
  } else {
    openSidebar();
  }
});

closeButton.addEventListener("click", closeSidebar);

document.addEventListener("keydown", function (e) {
  if (e.key == "Escape") {
    closeSidebar();
  }
});

var colors = [
  { name: "blue", primary: "#0ea5e9", secondary: "#3b82f6", accent: "#06b6d4" },
  { name: "green", primary: "#10b981", secondary: "#14b8a6", accent: "#22c55e" },
  { name: "red", primary: "#f43f5e", secondary: "#f97316", accent: "#ec4899" },
  { name: "purple", primary: "#6366f1", secondary: "#8b5cf6", accent: "#a855f7" },
  { name: "orange", primary: "#f97316", secondary: "#f59e0b", accent: "#eab308" },
  { name: "crimson", primary: "#ef4444", secondary: "#dc2626", accent: "#f43f5e" }
];

var currentColor = colors[3];

function changeFont(fontName) {
  body.classList.remove("font-alexandria");
  body.classList.remove("font-tajawal");
  body.classList.remove("font-cairo");
  body.classList.add("font-" + fontName);

  for (var i = 0; i < fontButtons.length; i++) {
    var button = fontButtons[i];
    if (button.getAttribute("data-font") == fontName) {
      button.classList.add("active");
      button.setAttribute("aria-checked", "true");
      button.style.borderColor = currentColor.primary;
      button.style.backgroundColor = currentColor.primary + "1a";
    } else {
      button.classList.remove("active");
      button.setAttribute("aria-checked", "false");
      button.style.borderColor = "";
      button.style.backgroundColor = "";
    }
  }

  localStorage.setItem("font", fontName);
}

function changeColor(colorName) {
  for (var i = 0; i < colors.length; i++) {
    if (colors[i].name == colorName) {
      currentColor = colors[i];
    }
  }

  html.style.setProperty("--color-primary", currentColor.primary);
  html.style.setProperty("--color-secondary", currentColor.secondary);
  html.style.setProperty("--color-accent", currentColor.accent);
  themeMeta.setAttribute("content", currentColor.primary);

  var circles = colorsGrid.querySelectorAll("button");
  for (var j = 0; j < circles.length; j++) {
    if (circles[j].getAttribute("data-color") == colorName) {
      circles[j].style.outline = "2px solid " + currentColor.primary;
      circles[j].setAttribute("aria-pressed", "true");
    } else {
      circles[j].style.outline = "none";
      circles[j].setAttribute("aria-pressed", "false");
    }
  }

  var activeFont = document.querySelector(".font-option.active");
  if (activeFont) {
    activeFont.style.borderColor = currentColor.primary;
    activeFont.style.backgroundColor = currentColor.primary + "1a";
  }

  localStorage.setItem("color", colorName);
}

for (var c = 0; c < colors.length; c++) {
  var circle = document.createElement("button");
  circle.type = "button";
  circle.setAttribute("data-color", colors[c].name);
  circle.setAttribute("aria-label", "لون " + colors[c].name);
  circle.style.width = "2.5rem";
  circle.style.height = "2.5rem";
  circle.style.borderRadius = "50%";
  circle.style.margin = "0 auto";
  circle.style.outlineOffset = "3px";
  circle.style.background = "linear-gradient(135deg, " + colors[c].primary + ", " + colors[c].secondary + ")";
  circle.addEventListener("click", function () {
    changeColor(this.getAttribute("data-color"));
  });
  colorsGrid.appendChild(circle);
}

for (var k = 0; k < fontButtons.length; k++) {
  fontButtons[k].addEventListener("click", function () {
    changeFont(this.getAttribute("data-font"));
  });
}

resetButton.addEventListener("click", function () {
  changeColor("purple");
  changeFont("tajawal");
  localStorage.removeItem("color");
  localStorage.removeItem("font");
});

var scrollTopButton = document.getElementById("scroll-to-top");

function checkScrollButton() {
  if (window.scrollY > 400) {
    scrollTopButton.classList.remove("opacity-0");
    scrollTopButton.classList.remove("invisible");
    scrollTopButton.classList.add("opacity-100");
    scrollTopButton.classList.add("visible");
  } else {
    scrollTopButton.classList.remove("opacity-100");
    scrollTopButton.classList.remove("visible");
    scrollTopButton.classList.add("opacity-0");
    scrollTopButton.classList.add("invisible");
  }
}

scrollTopButton.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

var selects = document.querySelectorAll(".custom-select-wrapper");

function closeAllSelects() {
  for (var i = 0; i < selects.length; i++) {
    selects[i].querySelector(".custom-options").classList.add("hidden");
    selects[i].querySelector(".custom-select").setAttribute("aria-expanded", "false");
    selects[i].querySelector(".custom-select i").style.transform = "";
  }
}

function setupSelect(wrapper) {
  var select = wrapper.querySelector(".custom-select");
  var options = wrapper.querySelector(".custom-options");
  var text = wrapper.querySelector(".selected-text");
  var arrow = select.querySelector("i");
  var items = wrapper.querySelectorAll(".custom-option");

  function toggle() {
    var wasHidden = options.classList.contains("hidden");
    closeAllSelects();
    if (wasHidden) {
      options.classList.remove("hidden");
      select.setAttribute("aria-expanded", "true");
      arrow.style.transform = "rotate(180deg)";
    }
  }

  select.addEventListener("click", function (e) {
    e.stopPropagation();
    toggle();
  });

  select.addEventListener("keydown", function (e) {
    if (e.key == "Enter" || e.key == " ") {
      e.preventDefault();
      toggle();
    }
  });

  for (var i = 0; i < items.length; i++) {
    items[i].addEventListener("click", function (e) {
      e.stopPropagation();
      text.textContent = this.getAttribute("data-value");
      text.classList.remove("text-slate-500");
      text.classList.remove("dark:text-slate-400");
      text.classList.add("text-slate-800");
      text.classList.add("dark:text-white");
      closeAllSelects();
    });
  }
}

for (var s = 0; s < selects.length; s++) {
  setupSelect(selects[s]);
}

document.addEventListener("click", closeAllSelects);

var form = document.querySelector("form");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  alert("شكراً لتواصلك، هرد عليك في أقرب وقت");
  form.reset();
});

window.addEventListener("scroll", function () {
  setActiveLink();
  checkScrollButton();
});

if (localStorage.getItem("theme") == "light") {
  setTheme("light");
} else {
  setTheme("dark");
}

var savedColor = localStorage.getItem("color");
if (savedColor == null) {
  savedColor = "purple";
}
var savedFont = localStorage.getItem("font");
if (savedFont == null) {
  savedFont = "tajawal";
}

changeColor(savedColor);
changeFont(savedFont);
setActiveLink();
checkScrollButton();
showSlide();
startTimer();

var revealGroups = [
  [".text-center.mb-16", "up", 0],
  ["#about .container > .grid > div:first-child", "right", 0],
  ["#about .container > .grid > div:last-child", "left", 0],
  ["#about .grid .grid > div", "up", 3],
  ["#skills-section .container > .grid.grid-cols-1 > div", "up", 3],
  ["#skills-section .container > .grid.grid-cols-2 > div", "zoom", 4],
  ["#portfolio-filters", "up", 0],
  ["#portfolio-grid > .portfolio-item", "up", 3],
  ["#portfolio .container > .text-center.mt-16", "up", 0],
  [".timeline-card-left", "right", 0],
  [".timeline-card-right", "left", 0],
  [".experience-section .container > .grid > div", "up", 3],
  ["#testimonials .container > .relative", "up", 0],
  ["#testimonials .p-1.rounded-3xl", "zoom", 0],
  [".stat-item", "up", 4],
  ["#contact .container > .grid > div:first-child > *", "right", 4],
  ["#contact .container > .grid > div:last-child", "left", 0],
  ["#footer .container > .grid > div", "up", 4]
];

function runCounter(el) {
  var text = el.textContent.trim();
  var target = parseInt(text, 10);
  var suffix = text.replace(/[0-9]/g, "");
  var duration = 1600;
  var startTime = null;

  if (isNaN(target)) {
    return;
  }

  function step(now) {
    if (startTime === null) {
      startTime = now;
    }
    var progress = Math.min((now - startTime) / duration, 1);
    var eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(target * eased) + suffix;
    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }

  el.textContent = "0" + suffix;
  requestAnimationFrame(step);
}

function cleanReveal(e) {
  if (e.target !== this) {
    return;
  }
  this.classList.remove("reveal");
  this.classList.remove("in-view");
  this.removeAttribute("data-reveal");
  this.style.removeProperty("--reveal-delay");
}

function setupReveal() {
  var observer = new IntersectionObserver(
    function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          var el = entries[i].target;
          el.classList.add("in-view");
          if (el.querySelector('[role="progressbar"]')) {
            el.classList.add("bars-run");
          }
          if (el.classList.contains("stat-item")) {
            var number = el.querySelector(".text-5xl");
            if (number) {
              runCounter(number);
            }
          }
          observer.unobserve(el);
        }
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  for (var g = 0; g < revealGroups.length; g++) {
    var list = document.querySelectorAll(revealGroups[g][0]);
    for (var n = 0; n < list.length; n++) {
      var item = list[n];
      item.classList.add("reveal");
      item.setAttribute("data-reveal", revealGroups[g][1]);
      if (revealGroups[g][2] > 0) {
        var position = Array.prototype.indexOf.call(item.parentNode.children, item);
        item.style.setProperty("--reveal-delay", (position % revealGroups[g][2]) * 120 + "ms");
      }
      item.addEventListener("animationend", cleanReveal);
      observer.observe(item);
    }
  }
}

if ("IntersectionObserver" in window) {
  setupReveal();
}
