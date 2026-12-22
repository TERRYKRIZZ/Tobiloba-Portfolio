"use strict";
document.documentElement.classList.add("js");

const menu = document.querySelector(".menu-toggle");
const nav = document.getElementById("nav-links");
if (menu && nav) {
  menu.hidden = false;
  const closeMenu = () => {
    menu.setAttribute("aria-expanded", "false");
    nav.classList.remove("open");
  };
  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") !== "true";
    menu.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      closeMenu();
      menu.focus();
    }
  });
}

const mainImage = document.getElementById("gallery-main");
const caption = document.getElementById("gallery-caption");
const thumbs = [...document.querySelectorAll(".thumb")];
const dialog = document.getElementById("gallery-dialog");
const openButton = document.getElementById("gallery-open");
const closeButton = document.getElementById("gallery-close");
const dialogImage = document.getElementById("dialog-image");
const dialogCaption = document.getElementById("dialog-caption");

if (mainImage && caption) {
  thumbs.forEach(thumb => {
    thumb.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      mainImage.src = thumb.href;
      mainImage.alt = thumb.dataset.alt || thumb.textContent.trim();
      caption.textContent = thumb.dataset.caption;
      thumbs.forEach(item => {
        item.classList.toggle("active", item === thumb);
        if (item === thumb) item.setAttribute("aria-current", "true");
        else item.removeAttribute("aria-current");
      });
    });
  });
}
if (dialog && typeof dialog.showModal === "function" && openButton && closeButton && mainImage && caption && dialogImage && dialogCaption) {
  openButton.hidden = false;
  openButton.addEventListener("click", () => {
    dialogImage.src = mainImage.currentSrc || mainImage.src;
    dialogImage.alt = mainImage.alt;
    dialogCaption.textContent = caption.textContent;
    dialog.showModal();
  });
  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
}
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
