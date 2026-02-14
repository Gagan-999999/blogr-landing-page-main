const hamburgerBtn = document.querySelector(".hamburger-btn");
const openIcon = document.querySelector(".open--btn");
const closeIcon = document.querySelector(".close--btn");
const navigation = document.querySelector(".site__nav");
const dropdownList = document.querySelector(".dropdown--list");
const dropdownButtons = document.querySelectorAll(".dropdown__btn");
const mediaQuery = window.matchMedia("(min-width: 40rem)");

const isExpand = (el) => el.getAttribute("aria-expanded") === "true";
const setExpand = (el, value) => el.setAttribute("aria-expanded", `${value}`);
const addHidden = (...arr) => arr.forEach((el) => el.classList.add("hidden"));
const removeHidden = (...arr) =>
  arr.forEach((el) => el.classList.remove("hidden"));

const getDropdownContainer = (btn) =>
  btn.parentElement.querySelector(".dropdown--container");

function resetDropdown() {
  dropdownButtons.forEach((btn) => {
    setExpand(btn, false);
    btn.classList.remove("active");
    getDropdownContainer(btn).classList.remove("open");
  });
}

function openMenu() {
  setExpand(hamburgerBtn, true);
  addHidden(openIcon);
  removeHidden(closeIcon, navigation);
}

function closeMenu() {
  setExpand(hamburgerBtn, false);
  removeHidden(openIcon);
  addHidden(closeIcon, navigation);
}

function toggleHamburger() {
  resetDropdown();
  isExpand(hamburgerBtn) ? closeMenu() : openMenu();
}

function toggleDropDown(e) {
  const btn = e.target.closest(".dropdown__btn");
  if (!btn) return;

  const expandedStatus = isExpand(btn);

  resetDropdown();

  if (!expandedStatus) {
    setExpand(btn, true);
    btn.classList.add("active");
    getDropdownContainer(btn).classList.add("open");
  } else {
    setExpand(btn, false);
    btn.classList.remove("active");
    getDropdownContainer(btn).classList.remove("open");
  }
}

hamburgerBtn.addEventListener("click", toggleHamburger);
dropdownList.addEventListener("click", toggleDropDown);

function handleViewportChange(e) {
  resetDropdown();
  if (e.matches) {
    closeMenu();
  }
}

handleViewportChange(mediaQuery);

mediaQuery.addEventListener("change", handleViewportChange);
