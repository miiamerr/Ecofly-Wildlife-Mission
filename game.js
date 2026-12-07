"use strict";

let animalsRescued = 0;
const targetRescued = 6;
let answered = false;

function rescuedAnimal() {
    animalsRescued++;
}

function updateFuelDisplay() {
    fuelText.textContent = fuel + "%";
    fuelBar.value = fuel;
}

// One question per destination with four answer options
const destinations = {
    madagascar: {
        difficulty: "medium",
        question: "Which of the following structures could help reduce conflicts between humans and fossas in Madagascar?",
        image: "/static/images/fossa.jpg",
        options: {
            A: "Higher fences around game plots",
            B: "Predator-proof chicken coops",
            C: "Protective shelters for water buffalo",
            D: "Netting around fruit trees"
        },
        correctAnswer: "B",
        fuelCost: 10
    },

    tanzania: {
        difficulty: "easy",
        question: "What is the primary reason why the black rhinoceros is critically endangered?",
        image: "/static/images/suippohuulisarvikuono.jpg",
        options: {
            A: "Drought caused by climate change",
            B: "An increase in the number of natural predators, such as lions",
            C: "Illegal poaching for their horns",
            D: "The species' inability to adapt to new food plants"
        },
        correctAnswer: "C",
        fuelCost: 5
    },

    kenya: {
        difficulty: "hard",
        question: "Which of the following is NOT a significant reason why the African wild dog is endangered?",
        image: "/static/images/hyeenakoira.jpg",
        options: {
            A: "Diseases transmitted by domestic dogs, such as distemper",
            B: "Habitat fragmentation due to agriculture",
            C: "Hunting for their valuable fur",
            D: "Getting caught in traps set by poachers for other animals"
        },
        correctAnswer: "C",
        fuelCost: 15
    },

    dr_congo: {
        difficulty: "easy",
        question: "What is the primary reason why the bonobo is an endangered species?",
        image: "/static/images/bonobo.jpg",
        options: {
            A: "Climate change has frozen their habitats",
            B: "Poaching (for food) and the logging of rainforests",
            C: "Their natural predator, the leopard, has increased in number explosively",
            D: "They are unable to reproduce in the wild without human help"
        },
        correctAnswer: "B",
        fuelCost: 5
    },

    south_africa: {
        difficulty: "medium",
        question: "What is currently a significant threat to the survival of African penguins?",
        image: "/static/images/afrikanpingviini.jpg",
        options: {
            A: "Large scale collection of guano (bird droppings) from breeding islands",
            B: "The annual winter freezing of the South African coast due to climate change",
            C: "Large-scale hunting of penguins for their meat for the international market",
            D: "Commercial overfishing, leading to a decline in sardines and anchovies"
        },
        correctAnswer: "D",
        fuelCost: 10
    },

    namibia: {
        difficulty: "easy",
        question: "Which of the following best describes the typical defense mechanism used by the ground pangolin—found in Namibia—when it encounters a threat?",
        image: "/static/images/muurahaiskäpy.jpg",
        options: {
            A: "It rolls into a tight, scaly ball to protect its soft underbelly and can lash out with its sharp tail.",
            B: "It spits a potent, skin-irritating acid at the attacker and climbs to safety in the treetops.",
            C: "It digs a deep, vertical tunnel in seconds and remains motionless inside.",
            D: "It stands tall on its hind legs and lets out a low-frequency roar to scare off a predator."
        },
        correctAnswer: "A",
        fuelCost: 5
    },

    ethiopia: {
        difficulty: "easy",
        question: "Which of the following is a key threat to gelada populations in the Ethiopian Highlands?",
        image: "/static/images/tselada.jpg",
        options: {
            A: "Intensive hunting for the ivory and exotic skin trade.",
            B: "Rising sea levels, which have submerged their low-lying coastal habitats.",
            C: "Habitat fragmentation resulting from the expansion of agriculture and livestock grazing.",
            D: "The species' inability to adapt to cool mountain climates as temperatures drop."
        },
        correctAnswer: "C",
        fuelCost: 5
    },

    sudan: {
        difficulty: "medium",
        question: "What is a significant reason why the Nubian giraffe is currently classified as critically endangered?",
        image: "/static/images/nubiankirahvi.jpg",
        options: {
            A: "Habitat loss and fragmentation due to agriculture and human settlement, as well as illegal poaching.",
            B: "Climate change and the resulting prolonged droughts, which have depleted the giraffes' primary food sources.",
            C: "An uncontrolled, explosive increase in the populations of natural predators, such as lions and leopards.",
            D: "An incurable viral disease, spread via livestock, that specifically affects giraffes."
        },
        correctAnswer: "A",
        fuelCost: 10
    },

    somalia: {
        difficulty: "hard",
        question: "Which of the following is a major threat to the survival of the critically endangered hirola?",
        image: "/static/images/hirola.jpg",
        options: {
            A: "Rising sea levels flooding its ocean habitat.",
            B: "Habitat loss, disease, and competition with livestock.",
            C: "An excessively rapid increase in its population.",
            D: "Extreme winter snowstorms."
        },
        correctAnswer: "B",
        fuelCost: 15
    },

    morocco: {
        difficulty: "medium",
        question: "What is one of the greatest threats to the survival of the Mediterranean monk seal?",
        image: "/static/images/munkkihylje.jpg",
        options: {
            A: "Starvation resulting from a loss of plankton caused by global warming.",
            B: "Escaped domestic dogs that prey on seal pups on open beaches.",
            C: "Becoming trapped as bycatch in fishing nets, as well as human-caused disturbance in coastal caves.",
            D: "Competition for food with new whale species that have spread into the Mediterranean Sea via the Suez Canal."
        },
        correctAnswer: "C",
        fuelCost: 10
    },

    seychelles: {
        difficulty: "hard",
        question: "According to the International Union for Conservation of Nature (IUCN) Red List, what is the conservation status of the Seychelles sheath-tailed bat?",
        image: "/static/images/seychellinvirkkulepakko.jpg",
        options: {
            A: "Near Threatened",
            B: "Critically Endangered",
            C: "Vulnerable",
            D: "Least Concern"
        },
        correctAnswer: "B",
        fuelCost: 15
    },

    zimbabwe: {
        difficulty: "hard",
        question: "Which of the following is a key reason why the Lappet-faced Vulture is classified as endangered?",
        image: "/static/images/suomukorppikotka.jpg",
        options: {
            A: "Consumption of poisoned carcasses (e.g., poisons used to eliminate predators), poaching, and a slow reproductive rate",
            B: "An excessively rapid reproductive rate, leading to the overexploitation of nesting areas and a shortage of food",
            C: "Compulsive migratory behavior in winter toward the northern polar regions, where the animal freezes to death",
            D: "Specialization exclusively in hunting large, live game, in which it loses out in competition against mammalian predators."
        },
        correctAnswer: "A",
        fuelCost: 15
    }
};

// Get HTML elements
const pins = document.querySelectorAll(".pin");
const questionElement = document.getElementById("question");
const fuelText = document.getElementById("fuel-text");
const fuelBar = document.getElementById("fuel-bar");
const feedback = document.getElementById("feedback");
const optionButtons = document.querySelectorAll(".option");

// Starting fuel
let fuel = 100;
let currentDestination = null;
let visitedDestinations = [];

function resetOptionButtons() {
    optionButtons.forEach(button => {
        button.classList.remove("correct", "wrong");
        button.disabled = false;
    });
}

// Check if there are any reachable unvisited destinations
function hasAvailableDestination() {
    return Object.keys(destinations).some(name => {
        return !visitedDestinations.includes(name) &&
            fuel >= destinations[name].fuelCost;
    });
}


// Click map pins
pins.forEach(pin => {
    pin.addEventListener("click", function () {
        const destinationName = this.dataset.destination.replace("-", "_");
        console.log("Selected destination:", destinationName);
        travelToDestination(destinationName, pin);
    });
});

function travelToDestination(destinationName, button) {
    const destination = destinations[destinationName];

    // Check if the current question has been answered
    if (currentDestination && !answered) {
        feedback.textContent = "Please answer the current question first.";
        feedback.style.color = "#C93B2B";
        return;
    }

    if (!destination) {
        console.error("Destination not found:", destinationName);
        return;
    }

    // Check if already visited
    if (visitedDestinations.includes(destinationName)) {
        feedback.textContent = "You have already visited this destination.";
        feedback.style.color = "#4D2A00";
        return;
    }

    // Check fuel
    if (fuel < destination.fuelCost) {
        feedback.textContent = "Not enough fuel!";
        feedback.style.color = "#C93B2B";
        return;
    }

    // Move plane
    if (typeof movePlane === "function") {
        movePlane(button);
    }

    // Mark pin as visited
    pins.forEach(pin => {
        if (pin.dataset.destination.replace("-", "_") === destinationName) {
            pin.classList.add("visited");
        }
    });

    // Mark destination as visited
    visitedDestinations.push(destinationName);

    // Decrease fuel by destination cost
    fuel -= destination.fuelCost;
    if (fuel < 0) {
        fuel = 0;
    }

    // Update fuel display
    updateFuelDisplay();

    // Save destination
    currentDestination = destination;

    // Allow one answer per question and reset previous button states
    answered = false;
    resetOptionButtons();

    // Clear feedback
    feedback.textContent = "";
    feedback.style.color = "#4D2A00";

    // Display question
    questionElement.textContent = destination.question;

    // Display question image
    const image = document.getElementById("animal-img");
    if (image) {
        if (destination.image) {
            image.src = destination.image;
            image.style.display = "block";
        } else {
            image.style.display = "none";
        }
    }

    // Display answers
    optionButtons.forEach(optionBtn => {
        const choice = optionBtn.dataset.choice;
        optionBtn.textContent = choice + ": " + destination.options[choice];
    });
}

// Check answer
optionButtons.forEach(button => {
    button.addEventListener("click", function () {
        if (answered || !currentDestination) {
            return;
        }

        answered = true;
        const selectedAnswer = this.dataset.choice;
        const fuelDelta = currentDestination.fuelCost;

        if (selectedAnswer === currentDestination.correctAnswer) {
            this.classList.add("correct");
            fuel = Math.min(100, fuel + fuelDelta);
            updateFuelDisplay();
            rescuedAnimal();
            feedback.textContent = "Correct answer! +" + fuelDelta + "% fuel (" + animalsRescued + "/" + targetRescued + ")";
            feedback.style.color = "#2E8B57";
        } else {
            this.classList.add("wrong");
            fuel = Math.max(0, fuel - fuelDelta);
            updateFuelDisplay();
            feedback.textContent = "Incorrect answer! -" + fuelDelta + "% fuel";
            feedback.style.color = "#C93B2B";
        }

        // Disable all answer buttons
        optionButtons.forEach(btn => {
            btn.disabled = true;
        });


        // Check if fuel has run out
        if (fuel <= 0) {
            endMission(false);
            return;
        }
        // Check if the mission is completed
        if (animalsRescued >= targetRescued) {
            endMission(true);
            return;
        }

        // Check if all destinations have been visited
        if (visitedDestinations.length === Object.keys(destinations).length) {
            endMission(false);
            return;
        }

        // Check if fuel is enough to reach another destination
        if (!hasAvailableDestination()) {
            endMission(false);
            return;
        }
    });
});

// Save game data before showing results
async function endMission(missionCompleted) {
       
    // Disable map pins
    pins.forEach(pin => {
        pin.disabled = true;
    });

    sessionStorage.setItem("finalFuel", fuel);
    sessionStorage.setItem("finalAnimals", animalsRescued);

    // Send results to Flask API
    try {
        const response = await fetch("/api/results", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                playerName: sessionStorage.getItem("playerName"),
                fuel: fuel,
                rescued: animalsRescued,
                missionCompleted: missionCompleted
            })
        });

        if (!response.ok) {
            throw new Error("Results could not be saved");
        }
    } catch (error) {
        console.error(error);
        alert("Could not save game results.");
    }

    // Open result page
    if (missionCompleted) {
        window.location.href = "/mission_complete";
    } else {
        window.location.href = "/mission_failed";
    }
}
