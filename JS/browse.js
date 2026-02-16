let carousel = document.querySelector(".carousel-slides");
let slides = document.querySelectorAll(".slide");
let nextBtn = document.getElementById("next-btn");
let prevBtn = document.getElementById("prev-btn");

let index = 0;
let visibleCards = getVisibleCards();
let slideWidth = getCardWidth();

function getVisibleCards() {
    if (window.innerWidth <= 576) return 1;
    if (window.innerWidth <= 991) return 2;
    return 3;
}

function marginValue() {
    if (window.innerWidth <= 1600 && window.innerWidth >= 1290) return 15;
    if (window.innerWidth <= 1300 && window.innerWidth >= 1210) return 20;
    if (window.innerWidth <= 1215 && window.innerWidth >= 1105) return 30;
    if (window.innerWidth <= 1105 && window.innerWidth >= 1005) return 35;
    if (window.innerWidth <= 1005 && window.innerWidth >= 905) return 30;
    if (window.innerWidth <= 905 && window.innerWidth >= 550) return 30;
    return 0;
}

function getCardWidth() {
    return slides[0].offsetWidth + marginValue();
}

function updateCarousel() {
    carousel.style.transform = `translateX(-${index * slideWidth}px)`;
}

nextBtn.addEventListener("click", () => {

    if (index < slides.length - visibleCards) {
        index++;
    }

    else {
        index = 0;
    }

    updateCarousel();
});

setInterval(() => {
    nextBtn.click();
}, 3000);


prevBtn.addEventListener("click", function () {

    if (index > 0) {
        index--;
    }

    else {
        index = slides.length - 3;
    }

    updateCarousel();
});

