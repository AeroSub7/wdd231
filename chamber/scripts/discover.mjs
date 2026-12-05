import itemsOfInterest from "../data/itemsofinterest.mjs";

const place = document.querySelector(".discover");

function makeCard(items) {
    items.forEach(item => {
        let card = document.createElement("section");
        let name = document.createElement("h2");
        let address = document.createElement("p");
        let description = document.createElement("p");
        let image = document.createElement("img");
        let learnMore = document.createElement("button");
        let figure = document.createElement("figure");

        name.innerHTML = item.name;
        address.innerHTML = item.address;
        description.innerHTML = item.description;
        learnMore.innerHTML = `<a href="${item.url}">Learn more</a>`;
        description.classList.add("description");
        address.classList.add("address");

        image.setAttribute("src", `${item.imageurl}`);
        image.setAttribute("alt", `${item.name} scene`);
        image.setAttribute("loading", "lazy");
        image.setAttribute("width", "300");
        image.setAttribute("height", "200");

        figure.appendChild(image)

        card.appendChild(name);
        card.appendChild(figure);
        card.appendChild(description);
        card.appendChild(address);
        card.appendChild(learnMore);

        place.appendChild(card);
    });

}

makeCard(itemsOfInterest);

const today = Date.now();
const theDateToday = new Date();
const message = document.querySelector('#welcome')
// milliseconds to days constant = 1000 ms/s * 60 s/m * 60 m/h * 24 h/day
const msToDays = 86400000;
if (!localStorage.getItem("lastvisit")) {
    localStorage.setItem("lastvisit", today);
    message.innerHTML = "Welcome! let us know if you have any questions.";
}
else if (((Date.now() - localStorage.getItem("lastvisit")) / msToDays) < 1) {
    localStorage.setItem("lastvisit", today);
    message.innerHTML = "Back so soon! Awesome!";
}
else {
    let days = Math.floor(((Date.now() - localStorage.getItem("lastvisit")) / msToDays))
    if (days == 1) {
        message.innerHTML = `You last visited ${days} day ago.`;
    }
    else {
        message.innerHTML = `You last visited ${days} days ago.`;
    }
    localStorage.setItem("lastvisit", today);
}
