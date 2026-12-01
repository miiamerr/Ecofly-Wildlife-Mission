"use strict";

// Get plane
const plane = document.querySelector("#plane");

// Move plane to selected destination
function movePlane(button) {
    plane.style.left = button.style.left;
    plane.style.top = button.style.top;
}