"use strict";

function checkAge() {
    // Get input fields and message
    const nameInput = document.getElementById("name");
    const ageInput = document.getElementById("age");
    const message = document.getElementById("message");

    const name = nameInput.value.trim();
    const rawAge = ageInput.value.trim();
    const age = Number(rawAge);

    // Check empty name
    if (name === "") {
        message.textContent = "Please enter your name.";
        return;
    }

    // Check valid age
    if (rawAge === "" || Number.isNaN(age) || !Number.isInteger(age) || age <= 0) {
        message.textContent = "Please enter a valid age.";
        return;
    }

    // Check age limit
    if (age >= 12) {
        sessionStorage.setItem("playerName", name);
        window.location.href = "/game";
    } else {
        message.textContent = "You must be at least 12 years old.";
    }
}

document.getElementById("continue-btn").addEventListener("click", checkAge);
