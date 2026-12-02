"use strict";

let animalsRescued = 0;
let answered = false;

// Wrong answer limit
let wrongAnswer = 0;
const MAX_WRONG_ANSWER = 6;

function rescuedAnimal () {
    animalsRescued++;
}

// One question per destination with four answer options
const destinations = {
    madagascar: {
        question: "Which of the following everyday structures is most effective at protecting the endangered fossa found in Madagaskar from the wrath of local people?", 
        image: "images/fossa.jpg",
        options: {
            A: "Higher fences around game plots",
            B: "Predator-proof chicken coops",
            C: "Protective shelters for water buffalo",
            D: "Netting around fruit trees"  
        },
        correctAnswer: "B",
        fuelCost: 10,
    },

     tanzania: {
        question: "What is the primary reason why the black rhinoceros is critically endangered?", 
        image: "images/suippohuulisarvikuono.jpg",
        options: {
            A: "Drought caused by climate change",
            B: "An increase in the number of natural predators, such as lions",
            C: "Illegal poaching for their horns",
            D: "The species' inability to adapt to new food plants"
        },
        correctAnswer: "C",
        fuelCost: 5,
    },
    
      kenya: {
        question: "Which of the following is NOT a significant reason why the African wild dog is endangered?", 
        image: "images/hyeenakoira.jpg",
        options: {
            A: "Diseases transmitted by domestic dogs, such as distemper",
            B: "Habitat fragmantation due to agriculture",
            C: "Hunting for their valuable fur",
            D: "Getting caught in traps set by poachers for other animals"
        },
        correctAnswer: "C",
        fuelCost: 5,
    },

      dr_congo: {
        question: "What is the primary reason why the bonobo is an endangered species?", 
        image: "images/bonobo.jpg",
        options: {
            A: "Climate change has frozen their habitats",
            B: "Poaching (for food) and the logging of rainforests",
            C: "Their natural predator, the leopard, has increased in number expolosively",
            D: "They are unable to reproduce in the wild without human help"
        },
        correctAnswer: "B",
        fuelCost: 5,
    },

      south_africa: {
        question: "What is currently a significant threat to the survival of African penguins?", 
        image: "images/afrikanpingviini.jpg",
        options: {
            A: "Large scale collection of guano (bird droppings) from breeding islands",
            B: "The annual winter freezing of the South African coast due to climate change",
            C: "Large-scale hunting of penguins for their meat for the international market",
            D: "Commercial overfishing, leading to a decline in sardines and anchovies"
        },
        correctAnswer: "D",
        fuelCost: 5,
    },

     namibia: {
        question: "Which of the following best describes the typical defense mechanism used by the ground pangolin—found in Namibia—when it encounters a threat?", 
        image: "images/muurahaiskäpy.jpg",
        options: {
            A: "It rolls into a tight, scaly ball to protect its soft underbelly and can lash out with its sharp tail.",
            B: "It spits a potent, skin-irritating acid at the attacker and climbs to safety in the treetops.",
            C: "It digs a deep, vertical tunnel in seconds and remains motionless inside.",
            D: "It stands tall on its hind legs and lets out a low-frequency roar to scare off a predator."
        },
        correctAnswer: "A",
        fuelCost: 5,
    },

     ethiopia: {
        question: "Which of the following is a key factor in the decline and endangerment of gelada populations in the Ethiopian Highlands?", 
        image: "images/tselada.jpg",
        options: {
            A: "Intensive hunting for the ivory and exotic skin trade.",
            B: "Rising sea levels, which have submerged their low-lying coastal habitats.",
            C: "Habitat fragmentation resulting from the expansion of agriculture and livestock grazing.",
            D: "The species' inability to adapt to cool mountain climates as temperatures drop."
        },
        correctAnswer: "C",
        fuelCost: 5,
    },

     sudan: {
        question: "What is a significant reason why the Nubian giraffe is currently classified as critically endangered?", 
        image: "images/nubiankirahvi.jpg",
        options: {
            A: "Habitat loss and fragmentation due to agriculture and human settlement, as well as illegal poaching.",
            B: "Climate change and the resulting prolonged droughts, which have depleted the giraffes' primary food sources.",
            C: " An uncontrolled, explosive increase in the populations of natural predators, such as lions and leopards.",
            D: "An incurable viral disease, spread via livestock, that specifically affects giraffes."
        },
        correctAnswer: "A",
        fuelCost: 5,
    },

     somalia: {
        question: "What is the primary reason why the native and critically endangered Djibouti Francolin is at risk of extinction?", 
        image: "images/Djiboutinfrankoliini.jpg",
        options: {
            A: "Large-scale industrial fishing and proximity to the sea causing a food shortage.",
            B: "The loss and degradation of mountain forests due to overgrazing, the collection of firewood, and climate change.",
            C: "Excessive expansion of its range, leading to competition with other species.",
            D: "Winter frosts and cold snowstorms in the mountains of the Horn of Africa."
        },
        correctAnswer: "B",
        fuelCost: 5,
    },

     morocco: {
        question: "What is one of the greatest threats to the survival of the Mediterranean monk seal?", 
        image: "images/munkkihylje.jpg",
        options: {
            A: "Starvation resulting from a loss of plankton caused by global warming.",
            B: "Escaped domestic dogs that prey on seal pups on open beaches.",
            C: "Becoming trapped as bycatch in fishing nets, as well as human-caused disturbance in coastal caves.",
            D: "Competition for food with new whale species that have spread into the Mediterranean Sea via the Suez Canal."
        },
        correctAnswer: "C",
        fuelCost: 10,
    },

     seychelles: {
        question: "According to the International Union for Conservation of Nature (IUCN) Red List, what is the conservation status of the Seychelles sheath-tailed bat?", 
        image: "images/seychellinvirkkulepakko.jpg",
        options: {
            A: "Near Thretened",
            B: "Critically Endangered",
            C: "Vulnerable",
            D: "Least Concern"
        },
        correctAnswer: "B",
        fuelCost: 10,
    },

     zimbabwe: {
        question: "Which of the following is a key reason why the Lappet-faced Vulture is classified as critically endangered?", 
        image: "images/suomukorppikotka.jpg",
        options: {
            A: "Consumption of poisoned carcasses (e.g., poisons used to eliminate predators), poaching, and a slow reproductive rate",
            B: "An excessively rapid reproductive rate, leading to the overexploitation of nesting areas and a shortage of food",
            C: "Compulsive migratory behavior in winter toward the northern polar regions, where the animal freezes to death",
            D: "Specialization exclusively in hunting large, live game, in which it loses out in competition against mammalian predators."
        },
        correctAnswer: "A",
        fuelCost: 5,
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

// Click map pins
pins.forEach(pin => {

    pin.addEventListener("click", function() {

        const destinationName = this.dataset.destination.replace("-", "_");
        console.log("Selected destinations:",destinationName);
        travelToDestination(destinationName, pin);

    });

});


function travelToDestination(destinationName, button) {

    const destination = destinations[destinationName];

    if (!destination) {
        console.error("Destination not found:", destinationName);
        return;
    }

    // Check if already visited
    if (visitedDestinations.includes(destinationName)) {
        feedback.textContent = "You have already visited this destination";
        return;
    }

    // Check fuel
    if (fuel < destination.fuelCost) {
        feedback.textContent = "Not enough fuel!";
        return;
    }
    // Move plane
    movePlane(button);

    // Mark pin as visited
    pins.forEach(pin => {
        if (pin.dataset.destination.replace("-", "_") === destinationName) {
            pin.classList.add("visited");
        }
    });

    // Mark destination as visited
    visitedDestinations.push(destinationName);

    // Decrease fuel
    fuel -= destination.fuelCost;

    // Update fuel display
    fuelText.textContent = fuel + "%";
    fuelBar.value = fuel;

    if (fuel <= 0) {
        endMission(false);
        return;
    }

    // Save destination
    currentDestination = destination;

    // Allows one answer per question
    answered = false;

    // Clear feedback
    feedback.textContent = "";

    // Display question
    questionElement.textContent = destination.question;

    // Display question image
    const image = document.getElementById("animal-img");

    if (destination.image) {
        image.src = destination.image;
        image.style.display = "block";
    } else {
        image.style.display = "none";
    }   

    // Display answers
    optionButtons.forEach(button => {

        const choice = button.dataset.choice;

        button.textContent =
            choice + ": " + destination.options[choice];

        button.disabled = false;

    });

}

// Check answer
optionButtons.forEach(button => {

    button.addEventListener("click", function() {

        if (answered) {
            return;
        }

        if (!currentDestination) {
            return;
        }
        answered = true;

        const selectedAnswer = this.dataset.choice;

        if (selectedAnswer === currentDestination.correctAnswer) {

            feedback.textContent = "Correct answer!";
            feedback.style.color = "green";

            // Rescue one animal
            rescuedAnimal();

        } else {
            
            wrongAnswer++;

            feedback.textContent = "Incorrect answer!: " + wrongAnswer + "/" + MAX_WRONG_ANSWER;
            feedback.style.color = "red";

        }

        // Disable all answer buttons
        optionButtons.forEach(button => {
            button.disabled = true;
        });

        if (wrongAnswer >= MAX_WRONG_ANSWER) {

            endMission(false);
            return; 

        } 
        if (animalsRescued >= 6) {
            
            endMission(true);
            return;
        }

        if (fuel <= 0) {

            endMission(false);
            return;
        }

});

});

// Save game data before showing results
function endMission(missionCompleted) {

    sessionStorage.setItem("finalFuel", fuel);
    sessionStorage.setItem("finalAnimals", animalsRescued);

    if (missionCompleted) {

    window.location.href = "/mission_complete";

} else {

    window.location.href = "/mission_failed.html";

}
}