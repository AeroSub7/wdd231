import { getMethodData, methodCard } from "./methodcard.mjs";

const methodplace = document.querySelector(".method");
const join = document.querySelector(".join");

let data = await getMethodData();
const randomNumber = Math.floor(Math.random() * (data.methods.length - 1));

methodCard(data.methods[randomNumber], methodplace);
methodCard(data.methods[randomNumber + 1], methodplace);

join.addEventListener('click', () => {
    window.location.href = './methodsubmit.html';
});

let visits = Number(localStorage.getItem("visits"));

if (!visits) {
    visits = 0;
}

visits = visits + 1;
localStorage.setItem("visits", visits.toString());

if (visits < 5) {
    let message = document.createElement('p');
    message.innerHTML = "Please consider a method that you can add to the archive.";
    join.appendChild(message);
}
else if (visits < 10) {
    let message = document.createElement('p');
    message.innerHTML = "Thank you for coming back, please consider contributing a method.";
    join.appendChild(message);
}
else {
    let message = document.createElement('p');
    message.innerHTML = "Think deeply, all can benfit from methods that you know.";
    join.appendChild(message);
}
