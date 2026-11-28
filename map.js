"use strict";

// Get plane and buttons
const plane = document.querySelector("#plane");
const mapButtons = document.querySelectorAll(".pin");

// Selected destination
let selectedDestination = "";

// Select destination
function selectDestination(country) {
    selectedDestination = country;
    console.log(selectedDestination);
}

// Move plane
function movePlane(button) {
    plane.style.left = button.style.left;
    plane.style.top = button.style.top;
}

// Handle click
function handleClick(event) {
    const button = event.currentTarget;

    selectDestination(button.dataset.destination);
    movePlane(button);
}

// Add click events
for (const button of mapButtons) {
    button.addEventListener("click", handleClick);
}