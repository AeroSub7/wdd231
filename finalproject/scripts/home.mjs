import { getMethodData, methodCard } from "./methodcard.mjs";

const methodplace = document.querySelector(".method");

let data = await getMethodData();
const randomNumber = Math.floor(Math.random() * (data.methods.length - 1));

methodCard(data.methods[randomNumber], methodplace);
methodCard(data.methods[randomNumber + 1], methodplace);

