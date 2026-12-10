import { getMethodData, methodCard } from "./methodcard.mjs";

const sourcesplace = document.querySelector("#sources");
const modal = document.querySelector('#showmethod');
const modalClose = document.querySelector('#close');
const holding = document.querySelector('#holding');

const data = await getMethodData();
sourcesCard();

function sourcesCard() {
    let sources = [];
    data.methods.forEach(method => {
        if (!sources.includes(method.source)) {
            sources.push(`${method.source}`);
            let card = document.createElement('ul');
            let top = document.createElement('li');
            let next = document.createElement('li');

            top.innerHTML = `From ${method.source} is:`;
            next.innerHTML = `Method: ${method.name}`;
            next.classList.add("clickme");
            next.addEventListener('click', () => {
                methodShow(method);
            });
            const className = method.source.toLowerCase().replaceAll(" ", "-");
            card.classList.add(className);
            card.appendChild(top);
            card.appendChild(next);
            sourcesplace.appendChild(card);
        }
        else {
            const className = method.source.toLowerCase().replaceAll(" ", "-");
            let sourceList = document.querySelector(`.${className}`);
            let next = document.createElement('li');

            next.textContent = `Method: ${method.name}`;
            next.classList.add("clickme");
            next.addEventListener('click', () => {
                methodShow(method);
            });
            sourceList.appendChild(next);

        }
    });

}



modalClose.addEventListener("click", () => {
    modal.close();
});

modal.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.close();
    }
});

function methodShow(method) {
    holding.appendChild(modalClose);
    modal.innerHTML = ``;
    modal.appendChild(modalClose);
    methodCard(method, modal);
    modal.showModal();
}
