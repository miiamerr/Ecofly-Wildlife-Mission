"use strict";


// Get saved results
const finalFuel = sessionStorage.getItem("finalFuel")?? "0";
const finalAnimals = sessionStorage.getItem("finalAnimals")?? "0";

// Display results
document.getElementById("fuelValue").textContent = finalFuel;
document.getElementById("rescuedValue").textContent = finalAnimals;

