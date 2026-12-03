// Footer
// const currentyear = document.querySelector("#currentyear");
// const year = new Date().getFullYear();
// document.getElementById("lastModified").innerHTML = `Last Modification: ${document.lastModified}`;
// currentyear.innerHTML = `${year}`;

export function lastModified() {
    const currentyear = document.querySelector("#currentyear");
    const year = new Date().getFullYear();
    document.getElementById("lastModified").innerHTML = `Last Modification: ${document.lastModified}`;
    currentyear.innerHTML = `${year}`;
}