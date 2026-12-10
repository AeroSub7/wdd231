import { getMethodData, methodCard } from "./methodcard.mjs";

const methodPlace = document.querySelector(".method");
const methodReview = document.querySelector("#review");
const methodInfo = new URLSearchParams(window.location.search);

// console.log(methodInfo.get("first"));

let data = await getMethodData();
methodCard(data.methods[1], methodPlace);

const example = document.createElement('img');
example.setAttribute("src", "./images/examplemethod.webp");
example.setAttribute("alt", "Desmos Method Example");
example.setAttribute("wdith", 350);
example.setAttribute("height", 470);
example.setAttribute("loading", "lazy");

methodPlace.appendChild(example);


function newMethod(info) {
    let topicsPre = info.get("topic").split(",");
    let topics = [];
    let i = 0;
    topicsPre.forEach((topic) => {
        topics[i] = topic.toLowerCase();
        i = i + 1;
    });

    let method = { name: `${info.get("title")}`, author: `${info.get("first")} ${info.get("last")}`, source: `${info.get("source")}`, topic: topics, date: info.get("timestamp"), description: `${info.get("description")}`, example: `${info.get("example")}`, sourceurl: `${info.get("website")}` };
    return method;
}
let reviewMethod = newMethod(methodInfo);

methodCard(reviewMethod, methodReview);

let addButton = document.createElement("button");
addButton.setAttribute("id", "addmethod");
addButton.innerHTML = "Add Method";
addButton.addEventListener("click", (event) => {
    reviewMethod.date = new Date(reviewMethod.date).getTime()
    const jsonData = JSON.stringify(reviewMethod);
    let methodData = document.createElement("p");
    let instructions = document.createElement("p");
    methodData.innerHTML = `Method Data: ${jsonData}`;
    instructions.innerHTML = `Copy the Data below and upload it to <a href="https://drive.google.com/drive/folders/1ifLuBU-fF3Jyj0tWtvOLFq_PtDCCK0Ow?usp=sharing">Magic Math Methods Google Drive</a> for final review before it is added.`;
    methodReview.appendChild(instructions);
    methodReview.appendChild(methodData);

})
methodReview.appendChild(addButton);




