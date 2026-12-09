import { getMethodData, methodCard } from "./methodcard.mjs";



const methodPlace = document.querySelector(".method");
const timeStamp = document.querySelector('#timestamp');

let data = await getMethodData();
methodCard(data.methods[1], methodPlace);

timeStamp.value = new Date();
