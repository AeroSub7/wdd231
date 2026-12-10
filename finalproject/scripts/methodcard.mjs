export function methodCard(method, place) {
    let card = document.createElement("section");
    let title = document.createElement("h3");
    let description = document.createElement("p");
    let example = document.createElement("a");
    let submitter = document.createElement("p");
    let source = document.createElement("p");
    let topic = document.createElement("p");

    let date = new Date(method.date)

    card.classList.add('method');
    title.innerHTML = method.name;
    description.innerHTML = method.description;
    example.innerText = "Desmos Example";
    example.setAttribute("href", `${method.example}`);
    submitter.innerText = `Submitted by ${method.author}. on ${date.toLocaleString()}`;
    source.innerHTML = `Source: ${method.source}, source link: <a href="${method.sourceurl}">${method.sourceurl}</a>`;
    topic.innerHtml = `Topics: ${method.topic}`;

    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(example);
    card.appendChild(submitter);
    card.appendChild(source);
    card.appendChild(topic);
    place.appendChild(card);
};

export async function getMethodData() {
    // const response = await fetch();
    // const data = await response.json();
    // // console.table(data.methods);
    // return data;

    try {
        const response = await fetch("./data/methods.json");
        if (response.ok) {
            const data = await response.json();
            // console.log(data);
            return data;
        }
        else {
            throw new Error(`request failed with status ${response.status}`);
        }
    } catch (error) {
        console.error(error);
    }
};

// export async function addMethodDate(data) {
//     const jsonData = JSON.stringify(data);

// }


