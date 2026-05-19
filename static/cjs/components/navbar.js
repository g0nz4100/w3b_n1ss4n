const navToggle = document.getElementById("navToggle");
const siteNav = document.getElementById("siteNav");
const navToggleAbout = document.getElementById("navToggleAbout");
const siteNavAbout = document.getElementById("siteNavAbout");

function initNav(toggle, nav) {
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });
}

initNav(navToggle, siteNav);
initNav(navToggleAbout, siteNavAbout);
