"use strict";

// Get plane, map pins and exit button
const mapPlane = document.querySelector("#plane");
const mapPins = document.querySelectorAll(".pin");
const exitBtn = document.querySelector("#exit-btn");

// Move plane to selected destination
function movePlane(button) {
    if (!mapPlane || !button) return;

    // Get destination coordinates
    const top = button.dataset.top || button.style.top;
    const left = button.dataset.left || button.style.left;

    // Update plane position
    if (top) mapPlane.style.top = top;
    if (left) mapPlane.style.left = left;
}

// Add click event to each map pin
mapPins.forEach((pin) => {
    pin.addEventListener("click", () => {
        movePlane(pin);
    });
});

// Handle exit button
if (exitBtn) {
    exitBtn.addEventListener("click", (event) => {
        event.preventDefault();

        // Ask for confirmation before leaving
        const confirmed = window.confirm("Are you sure you want to leave the game?");

        // Leave the game if confirmed
        if (confirmed) {
            window.location.href = exitBtn.getAttribute("href") || "home.html";
        }
    });
}