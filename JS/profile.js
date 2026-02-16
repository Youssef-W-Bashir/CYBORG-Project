let container = document.querySelectorAll(".whats");


container.forEach(function (item) {

    let text = item.querySelector(".wts");
    let phone = item.querySelector(".ph");
    phone.style.opacity = 0;

    item.addEventListener("mouseenter", function () {
        text.style.opacity = 0;
        phone.style.opacity = 1;
    });

    item.addEventListener("mouseleave", function () {
        text.style.opacity = 1;
        phone.style.opacity = 0;
    });

});