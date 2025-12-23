// Toggle class active menu
const navbarNav = document.querySelector(".navbar-nav");
// ketika menu di klik
document.querySelector("#menu").onclick = () => {
  navbarNav.classList.toggle("active");
};

//toggle search form
const searchForm = document.querySelector(".search-form");
const searchBox = document.querySelector("#search-box");

document.querySelector("#search-button").onclick = (e) => {
  searchForm.classList.toggle("active");
  searchBox.focus();
  e.preventDefault();
};

// toggle shopping cart
const shoppingCart = document.querySelector(".shopping-cart");
document.querySelector("#shopping-cart-button").onclick = (e) =>{
  shoppingCart.classList.toggle("active");
  e.preventDefault();
}

// agar bisa klik diluar elemen
const menu = document.querySelector("#menu");
const sb = document.querySelector("#search-button");
const scb = document.querySelector("#shopping-cart-button");

// agar elemen tidak tertumpuk
document.addEventListener("click", function (e) {
  if (!menu.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }
  if (!sb.contains(e.target) && !searchForm.contains(e.target)) {
    searchForm.classList.remove("active");
  }
  if (!scb.contains(e.target) && !shoppingCart.contains(e.target)) {
    shoppingCart.classList.remove("active");
  }
});


// modal box deail

 const itemDetailModal = document.querySelector("#item-detail-modal");
 const itemDetailButtons = document.querySelectorAll('.item-detail-button');

 itemDetailButtons.forEach((btn) =>{
   btn.onclick = (e) => {
    itemDetailModal.style.display = "flex";
    e.preventDefault();
   }; 
 })


//  tombol cloce detail
document.querySelector(".modal .close-icon").onclick = (e) => {
  itemDetailModal.style.display = "none";
  e.preventDefault();
};

// klik diluar detail modal
window.onclick = (e) => {
  if (e.target === itemDetailModal){
    itemDetailModal.style.display = "none";
  }
};
