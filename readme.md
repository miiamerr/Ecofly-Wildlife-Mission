# EcoFly Wildlife Mission

The game is built using HTML, CSS, JavaScript and Python Flask. The API is used to save game results on the server.

EcoFly Wildlife Mission is a quiz game based on African wildlife. By answering questions correctly, the player rescues animals.

The player wins the game by rescuing six out of twelve animals while managing fuel. Each correct answer rescues one animal and restores fuel.

The game promotes awareness of wildlife conservation and aligns with the United Nations Sustainable Development Goal 15: Life on Land.

## Game demo

https://ecofly-wildlife-mission.onrender.com

## Structure

```text
Ecofly-Wildlife-Mission/
├── static/
│   ├── css/                   # Page styling
│   │   ├── home.css
│   │   ├── age.css
│   │   ├── rules.css
│   │   ├── game.css
│   │   ├── mission_complete.css
│   │   └── mission_failed.css
│   ├── js/                    # Game logic and interactions
│   │   ├── age.js
│   │   ├── game.js
│   │   ├── map.js
│   │   └── results.js
│   └── images/                # Animal images and map graphics
├── templates/                 # HTML pages
│   ├── home.html
│   ├── age.html
│   ├── rules.html
│   ├── game.html
│   ├── mission_complete.html
│   └── mission_failed.html
├── app.py                     # Flask backend and API routes
├── requirements.txt           # Python dependencies
├── .gitignore                 # Files excluded from Git
└── README.md                  # Project documentation
```

## How it works

### Client

Flask serves the HTML pages from `templates/` and the CSS, JavaScript and images from `static/`.

- **Map:** The map of Africa contains 12 clickable destinations with three difficulty levels: easy, medium and hard.
- **Movement:** `map.js` and `game.js` control the airplane movement between destinations using map coordinates and click events.
- **Questions:** `game.js` contains a destinations object with questions, answer options, correct answers and fuel costs. Each destination can only be visited once.
- **Fuel and scoring:** JavaScript updates the fuel level when travelling and answering questions, as well as the number of rescued animals after each answer. The player wins by rescuing six animals.
- **Results and restart:** `sessionStorage` stores the final results, and `results.js` displays them on the result pages (Mission Completed and Mission Failed). The player can start a new game or return to the main menu.

### Server

`app.py` defines the routes.

| Route | Method | Description |
|-------|--------|-------------|
| / | GET | Home page |
| /age | GET | Age verification |
| /rules | GET | Game rules |
| /game | GET | Game page |
| /mission_complete | GET | Mission completed |
| /mission_failed | GET | Mission failed |
| /api/results | POST | Saves game results |

The final game results are sent to the Flask API in JSON format and saved in `results.jsonl`.

## Game rules and session

The fuel level and the number of rescued animals are managed in `game.js` during the game.

The browser's `sessionStorage` holds:

- **Fuel:** The remaining fuel percentage at the end of the game.
- **Rescued animals:** The number of rescued animals at the end of the game.
- **Player name:** The name entered before starting the game.

The player starts with 100% fuel.

Travelling to a destination consumes fuel depending on its difficulty:

- **Easy:** 5% fuel
- **Medium:** 10% fuel
- **Hard:** 15% fuel

A correct answer restores the same amount of fuel, while an incorrect answer consumes additional fuel.

The player must answer the current question before travelling to another destination.

The mission is completed when six animals are rescued.

The mission fails if the fuel reaches 0% after answering a question, no unvisited destination can be reached, or all destinations have been visited without rescuing six animals.

## Questions

The questions are stored in the destinations object in `static/js/game.js`.

Each destination contains a difficulty level, a question, an animal image, four answer options, the correct answer and a fuel cost.

```javascript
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
}
```

## Installation and running

Clone the repository:

```bash
git clone https://github.com/miiamerr/Ecofly-Wildlife-Mission.git
cd Ecofly-Wildlife-Mission
```

Install the required Python packages:

```bash
python -m pip install -r requirements.txt
```

Start the Flask application:

```bash
python app.py
```

Open the game in your browser:

http://localhost:5001

## Notes

- Flask and Gunicorn are listed in `requirements.txt`.
- The game uses Flask as the server and HTML, CSS and JavaScript for the client.
- The final game results are stored in `sessionStorage`.
- The server saves game results in `results.jsonl`.
- `python app.py` starts the Flask development server locally using port 5001.
- The game is designed for players aged 12 and older.

## Team Members and Contributions

- **Nadira Harakow:** Homepage HTML and CSS, Game HTML and CSS.
- **Edona Ademi:** Age HTML, CSS and JS, and Map JS.
- **Hasina Mohmmad Musa:** Rules HTML and CSS, Mission Failed HTML and CSS.
- **Miia Merranmaa:** Mission Completed HTML and CSS, Game JS.

## Teamwork

- Flask and API
- results.js
- README.md
- Project finalization
