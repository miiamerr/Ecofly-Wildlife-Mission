
document.addEventListener("DOMContentLoaded", function () {
    const RESULTS_KEY = "ecoFlyResults";

    // Tallentaa pelin tulokset
    function saveResults(score, fuel, rescued) {
        const results = {
            score: Number(score) || 0,
            fuel: Number(fuel) || 0,
            rescued: Number(rescued) || 0,
            maxFuel: 100,
            totalAnimals: 12
        };

        localStorage.setItem(RESULTS_KEY, JSON.stringify(results));
    }

    // Näyttää tallennetut tulokset Mission Failed -sivulla
    function displayResults() {
        const savedResults = localStorage.getItem(RESULTS_KEY);

        if (!savedResults) {
            return;
        }

        const results = JSON.parse(savedResults);

        const score = Number(results.score) || 0;
        const fuel = Number(results.fuel) || 0;
        const rescued = Number(results.rescued) || 0;

        const maxFuel = Number(results.maxFuel) || 100;
        const totalAnimals = Number(results.totalAnimals) || 12;

        const fuelPercent = maxFuel > 0
            ? Math.round((fuel / maxFuel) * 100)
            : 0;

        const rescuedPercent = totalAnimals > 0
            ? Math.round((rescued / totalAnimals) * 100)
            : 0;

        const scoreElement = document.getElementById("score");
        const fuelElement = document.getElementById("fuel");
        const fuelPercentElement = document.getElementById("fuel-percent");
        const rescuedElement = document.getElementById("rescued");
        const rescuedPercentElement = document.getElementById("rescued-percent");

        if (scoreElement) scoreElement.textContent = score;
        if (fuelElement) fuelElement.textContent = fuel;
        if (fuelPercentElement) fuelPercentElement.textContent = fuelPercent;
        if (rescuedElement) rescuedElement.textContent = rescued;
        if (rescuedPercentElement) rescuedPercentElement.textContent = rescuedPercent;
    }

    // Mahdollistaa tulosten tallentamisen myös game.js-tiedostosta
    window.saveEcoFlyResults = saveResults;

    // Näytetään tulokset, jos ollaan Mission Failed -sivulla
    displayResults();
});


