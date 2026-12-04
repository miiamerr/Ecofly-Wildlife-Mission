"use strict";

const mapPlane = document.querySelector("#plane");
const mapPins = document.querySelectorAll(".pin");
const exitBtn = document.querySelector("#exit-btn");

function movePlane(button) {
    if (!mapPlane || !button) return;

    const top = button.dataset.top || button.style.top;
    const left = button.dataset.left || button.style.left;

    if (top) mapPlane.style.top = top;
    if (left) mapPlane.style.left = left;
}

mapPins.forEach((pin) => {
    pin.addEventListener("click", () => {
        movePlane(pin);
    });
});

if (exitBtn) {
    exitBtn.addEventListener("click", (event) => {
        event.preventDefault();
        const confirmed = window.confirm("Are you sure you want to leave the game?");
        if (confirmed) {
            window.location.href = exitBtn.getAttribute("href") || "home.html";
        }
    });
}
