let streamers = [
    {
        id: "01",
        name: "LahutaM",
        image: "./images/avatar-01.jpg"
    },
    {
        id: "02",
        name: "Kengan",
        image: "./images/avatar-02.jpg"
    },
    {
        id: "03",
        name: "Areluwa",
        image: "./images/avatar-03.jpg"
    },
    {
        id: "04",
        name: "Omeg",
        image: "./images/avatar-04.jpg"
    },
    {
        id: "05",
        name: "Dragon",
        image: "./images/avatar-01.jpg"
    },
    {
        id: "06",
        name: "SnipeR",
        image: "./images/avatar-02.jpg"
    },
    {
        id: "07",
        name: "HalawA",
        image: "./images/avatar-03.jpg"
    },
]

let container = document.querySelector(".streamers");
let stream = document.querySelector(".one-stream");

container.innerHTML = "";

streamers.forEach(oneStream => {
    let row = stream.cloneNode(true);

    row.querySelector(".id-streamer").innerHTML = oneStream.id;
    row.querySelector(".image-streamer").src = oneStream.image;
    row.querySelector(".name-streamer").innerHTML = oneStream.name;

    container.appendChild(row)
});