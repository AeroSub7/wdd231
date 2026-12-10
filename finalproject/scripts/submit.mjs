import { getMethodData, methodCard } from "./methodcard.mjs";



const methodPlace = document.querySelector(".method");
const timeStamp = document.querySelector('#timestamp');

let data = await getMethodData();
methodCard(data.methods[1], methodPlace);

timeStamp.value = new Date();


const example = document.createElement('img');
example.setAttribute("src", "./images/examplemethod.webp");
example.setAttribute("alt", "Desmos Method Example");
example.setAttribute("wdith", 350);
example.setAttribute("height", 470);
example.setAttribute("loading", "lazy");

methodPlace.appendChild(example);

