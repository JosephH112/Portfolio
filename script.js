function toggleMenu(force) {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  const open = typeof force === "boolean" ? force : !menu.classList.contains("open");
  menu.classList.toggle("open", open);
  icon.classList.toggle("open", open);
  icon.setAttribute("aria-expanded", String(open));
}
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && document.querySelector(".menu-links.open")) {
    toggleMenu(false);
    document.querySelector(".hamburger-icon").focus();
  }
});
document.addEventListener("click", event => {
  if (!event.target.closest(".hamburger-menu")) toggleMenu(false);
});
document.querySelectorAll(".demo-details").forEach(details => {
  details.addEventListener("toggle", () => { if (!details.open) details.querySelector("video").pause(); });
});
