
 # EcoFly Wildlife Mission

The game is built using HTML, CSS, JavaScript and Python Flask. The API is used to save game results on the server.

Africa wildlife Mission quiz is based on endangered animals and by answering questions correctly player saves the wildlife.
The player wins the game by rescuing six endangered animals before running out of fuel. Each correct answer rescues one animal and restores fuel. If the fuel reaches 0%, the mission fails.

## Structure

```text
Ecofly-Wildlife-Mission/
├── static/
│ ├── css/ # Page styling
│ │ ├── home.css
│ │ ├── age.css
│ │ ├── rules.css
│ │ ├── game.css
│ │ ├── mission_complete.css
│ │ └── mission_failed.css
│ ├── js/ # Game logic and interactions
│ │ ├── age.js
│ │ ├── game.js
│ │ ├── map.js
│ │ └── results.js
│ └── images/ # Animal images and map graphics
├── templates/ # HTML pages
│ ├── home.html
│ ├── age.html
│ ├── rules.html
│ ├── game.html
│ ├── mission_complete.html
│ └── mission_failed.html
├── app.py # Flask backend and API routes
├── requirements.txt # Python dependencies
├── .gitignore # Files excluded from Git
└── README.md # Project documentation
```

## How it works

### Client

Flask serves the HTML pages from templates/ and the CSS, JavaScript and images from `static/`.

- **Map:** The map of Africa contains 12 clickable destinations with three difficulty levels: easy, medium and hard.
- **Movement**: map/game.js controls the airplane movement between destinations using map coordinates and click events.
- **Questions:** game.js contains a destinations object with questions, answer options, correct answers and fuel costs. Each destination can only be visited once.
- **Fuel and scoring:** JavaScript updates the fuel level and the number of rescued animals after each answer. The player wins by rescuing six animals before running out of fuel.
- **Results and restart:** sessionStorage stores the final results, and results.js displays them on the result page (Mission completed and Mission failed). The player can start a new game or return to the main menu.

## Server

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

## Game rules and session

The fuel and saved animals are stored in a https://github.com/miiamerr/Ecofly-Wildlife-Mission/blob/main/app.py. The session holds:

- **Fuel:** the remaining fuel percentage.
- **Rescued animals:** the number of rescued animals.
- **Player name:** the name entered before starting the game.

The player starts with 100% fuel.

- **Easy:** 5% fuel
- **Medium:** 10% fuel
- **Hard:** 15% fuel

The mission is completed when six animals are rescued.
The mission fails when the fuel reaches 0%.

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

## Notes 

- gunicorn is listed in requirements.txt.
- The game uses Flask as the server and HTML, CSS and JavaScript for the client.
- The final game results are stored in sessionStorage.
- The server saves game results in `results.jsonl`.
- `python app.py` starts the Flask development server locally using port 5001.
- The game is designed for players aged 12 and older.

## Team Members and Contributions

- **Nadira Harakow:** Homepage HTML and CSS, Game HTML and CSS.
- **Edona Ademi:** Age HTML, CSS, JS and Map JS.
- **Hasina Mohmmad Musa:** Rules HTML and CSS, Mission failed HTML and CSS.
- **Miia Merranmaa:** Mission completed HTML and CSS, Game JS.

## Teamwork

- Flask and API
- Readme.md 
- Project finalization