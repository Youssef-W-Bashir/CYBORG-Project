// products in array
let products = [
    {
        id: 1,
        category: "pac-1",
        name: "Fortnite",
        description: "Sandbox",
        ratings: 4.8,
        downloads: "2.3M",
        price: 200,
        image: "./images/popular-01.jpg",
    },
    {
        id: 2,
        category: "pac-1",
        name: "PubG",
        description: "Battle S",
        ratings: 3.2,
        downloads: "1.4M",
        price: 150,
        image: "./images/popular-02.jpg",
    },
    {
        id: 3,
        category: "pac-2",
        name: "Dota2",
        description: "Steam-X",
        ratings: 4.0,
        downloads: "3.9M",
        price: 499,
        image: "./images/popular-03.jpg",
    },
    {
        id: 4,
        category: "pac-2",
        name: "CS-GO",
        description: "Legendary",
        ratings: 1.7,
        downloads: "450K",
        price: 80,
        image: "./images/popular-04.jpg",
    },
    {
        id: 5,
        category: "pac-3",
        name: "Mini Craft",
        description: "Legendary",
        ratings: 4.9,
        downloads: "4.73M",
        price: 999,
        image: "./images/popular-05.jpg",
    },
    {
        id: 6,
        category: "pac-3",
        name: "Eagles Fly",
        description: "Matrix Games",
        ratings: 3.6,
        downloads: "2.9M",
        price: 300,
        image: "./images/popular-06.jpg",
    },
    {
        id: 7,
        category: "pac-4",
        name: "Warface",
        description: "Max 3D",
        ratings: 4.1,
        downloads: "3.4M",
        price: 399,
        image: "./images/popular-07.jpg",
    },
    {
        id: 8,
        category: "pac-4",
        name: "Warcraft",
        description: "Legend",
        ratings: 1.7,
        downloads: "245K",
        price: 49,
        image: "./images/popular-08.jpg",
    }
];

let container = document.getElementById("cards");
let pro = document.querySelector(".one-card");

container.innerHTML = "";

products.forEach(product => {
    let card = pro.cloneNode(true);

    card.querySelector(".product-img").src = product.image;
    card.querySelector(".product-name").innerHTML = product.name;
    card.querySelector(".product-rating").innerHTML = product.ratings;
    card.querySelector(".product-downloads").innerHTML = product.downloads;
    card.querySelector(".product-desc").innerHTML = product.description;
    card.querySelector(".product-price").innerHTML = product.price;

    container.appendChild(card);
});


// btn Download and Remove========

// animation
function animateCount() {
    countValue.classList.add("animate");
    setTimeout(() => {
        countValue.classList.remove("animate");
    }, 300);
}

setTimeout(() => {

    let cards = document.querySelectorAll(".one-card");

    cards.forEach((card, index) => {

        let btnDownload = card.querySelector(".btn-download");
        let btnRemove = card.querySelector(".btn-remove");

        btnRemove.disabled = true;

        btnDownload.addEventListener("click", function () {

            let product = products[index];

            cart.push(product);
            localStorage.setItem("cart", JSON.stringify(cart));

            countValue.innerHTML = cart.length;

            animateCount();

            btnDownload.disabled = true;
            btnDownload.innerText = "Downloading...";
            btnRemove.disabled = false;
        });

        btnRemove.addEventListener("click", function () {

            cart = cart.filter(p => p.id !== products[index].id);
            localStorage.setItem("cart", JSON.stringify(cart));

            countValue.innerHTML = cart.length;

            animateCount();

            btnDownload.disabled = false;
            btnDownload.innerText = "Download Again!";
            btnRemove.disabled = true;
        });

    });

}, 100);
