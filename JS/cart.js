let tableBody = document.querySelector("tbody");
let totalElement = document.querySelector(".total");

tableBody.innerHTML = "";

let total = 0;

function updateTotal() {

    let total = 0;

    cart.forEach(product => {
        total += product.price;
    });

    totalElement.textContent = total + "$";
}

cart.forEach((product, index) => {

    total += product.price;

    let row = `
        <tr>
            <td>${index + 1}</td>
            <td>${product.name}</td>
            <td>${product.description}</td>
            <td>${product.price}$</td>
            <!--<td>...</td>-->
            <td>
                <button class="btn btn-delete">
                    Delete
                </button>
            </td>
        </tr>
    `;

    tableBody.innerHTML += row;
});

totalElement.innerHTML = total + "$";


// btnDelete a
tableBody.addEventListener("click", function (e) {

    if (e.target.classList.contains("btn-delete")) {

        let row = e.target.closest("tr");

        let index = parseInt(row.children[0].textContent) - 1;

        cart.splice(index, 1);

        localStorage.setItem("cart", JSON.stringify(cart));

        row.remove();

        let rows = tableBody.querySelectorAll("tr");

        rows.forEach((row, i) => {

            row.children[0].textContent = i + 1;

        });

        updateTotal();

        countValue.textContent = cart.length;
    }

});

