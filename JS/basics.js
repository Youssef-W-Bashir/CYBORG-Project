// toggle to navBar=========
window.addEventListener("scroll", () => {
    let navBar = document.getElementById("navBar");
    let btn = document.getElementById("btn");

    if (window.scrollY > 50) {
        navBar.classList.add("scroll");
        btn.classList.add("scroll-btn");
    }
    else {
        btn.classList.remove("scroll-btn");
        navBar.classList.remove("scroll");
    }
});

let btn = document.getElementById("btn");
let dropdown = document.getElementById("menu");

btn.addEventListener("click", () => {

    dropdown.classList.toggle("open");

});


// refresh counter in allPage============
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let countValue = document.getElementById("count");

if (countValue) {
    countValue.textContent = cart.length;
}