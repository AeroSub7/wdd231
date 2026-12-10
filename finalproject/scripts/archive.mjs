import { methodCard, getMethodData } from "./methodcard.mjs";

const topicsPlace = document.querySelector('#topics');
const methodPlace = document.querySelector('#method');
const statsPlace = document.querySelector('#stats');
const allButton = document.querySelector('#all');

// Add topic if there is a new topic in method here.
const topics = ['fractions', 'comparison', 'percentages', 'exponents', 'magic', 'multiplication'];

topics.forEach(topic => {
    topicButton(topic)
});

const data = await getMethodData();

function topicButton(topic) {
    let button = document.createElement('button');
    const topicCap = topic.charAt(0).toUpperCase() + topic.slice(1);
    button.innerHTML = topicCap;
    button.classList.add("topic-button");

    button.addEventListener('click', (event) => {
        methodPlace.innerHTML = '<h2>Methods</h2>';
        let methodsAll = data.methods;
        let showMethods = methodsAll.filter(method => method.topic.includes(`${topic}`));
        // console.log(showMethods); // To test filter.
        showMethods.forEach(method => {
            methodCard(method, methodPlace);
        });
        statsSection(showMethods);

    });

    topicsPlace.appendChild(button);
}

allButton.addEventListener('click', (event) => {
    methodPlace.innerHTML = '<h2>Methods</h2>';
    data.methods.forEach(method => {
        methodCard(method, methodPlace);
    });
    statsSection(data.methods);
});

function statsSection(shown) {
    let stats = document.createElement('ul');
    let statNumber = document.createElement('li');

    statNumber.innerHTML = `Methods shown: ${shown.length}`;

    stats.appendChild(statNumber);

    statsPlace.innerHTML = "<h3>Stats</h3>";
    statsPlace.appendChild(stats);

}