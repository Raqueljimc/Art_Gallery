const arrowMenu = document.querySelector(".arrowMenu");
const menu = document.querySelector(".menu");
const exitx = document.querySelector(".exitx");

    function enter() {
        menu.classList.add("enter");
    }
    function exit() {
        menu.classList.remove("enter");
    }
    arrowMenu.addEventListener("click", enter);
    exitx.addEventListener("click", exit);

const card = document.querySelector(".card");
const info = document.querySelector (".card-info");

    card.addEventListener("click", () => {
        info.classList.toggle ("active");
    });