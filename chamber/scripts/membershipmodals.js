const levels = ["np", "bronze", "silver", "gold"];

function modalButtons(level) {
    const open = document.querySelector(`#${level}-more`);
    const close = document.querySelector(`#${level}-close`);
    const modal = document.querySelector(`#${level}-modal`);

    open.addEventListener('click', () => {
        modal.showModal();
    });
    close.addEventListener('click', () => {
        modal.close();
    });
    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.close();
        }
    });
}

levels.forEach((level) => {
    modalButtons(level);
});

