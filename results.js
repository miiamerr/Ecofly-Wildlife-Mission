"use strict";


// Get saved results
const finalFuel = sessionStorage.getItem("finalFuel");
const finalAnimals = sessionStorage.getItem("finalAnimals");

// Display results
document.getElementById("fuelValue").textContent = finalFuel;
document.getElementById("rescuedValue").textContent = finalAnimals;