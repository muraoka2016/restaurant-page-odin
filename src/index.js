import "./styles.css";
import { loadHome } from "./home.js";
import { loadMenu } from "./menu.js";
import { loadAbout } from "./contact.js";

function initNavigation() {
  const homeBtn = document.getElementById("home-btn");
  const menuBtn = document.getElementById("menu-btn");
  const contactBtn = document.getElementById("contact-btn");

  homeBtn.addEventListener("click", () => loadHome());

  menuBtn.addEventListener("click", () => loadMenu());

  contactBtn.addEventListener("click", () => loadAbout());
}

document.addEventListener("DOMContentLoaded", () => {
  loadHome();
  initNavigation();
});
