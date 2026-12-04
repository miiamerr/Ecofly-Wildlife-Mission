from flask import Flask, render_template, request, jsonify
import json

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("/home.html")

@app.route("/age")
def age():
    return render_template("/age.html")

@app.route("/rules")
def rules():
    return render_template("/rules.html")

@app.route("/mission_complete")
def mission_complete():
    return render_template("/mission_complete.html")

@app.route("/mission_failed")
def mission_failed():
    return render_template("/mission_failed.html")

@app.route("/game")
def game():
    return render_template("/game.html")

@app.route("/api/results", methods=["POST"])
def save_results():
    data = request.get_json()

    # save game results
    with open("results.jsonl", "a", encoding="utf-8") as file:
        file.write(json.dumps(data) + "\n")

    return jsonify({"message": "Results saved"})

if __name__ == "__main__":
    app.run(debug=True, port=5001)
from flask import Flask, render_template, request, jsonify
import json

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("/home.html")

@app.route("/age")
def age():
    return render_template("/age.html")

@app.route("/rules")
def rules():
    return render_template("/rules.html")

@app.route("/mission_complete")
def mission_complete():
    return render_template("/mission_complete.html")

@app.route("/mission_failed")
def mission_failed():
    return render_template("/mission_failed.html")

@app.route("/game")
def game():
    return render_template("/game.html")

@app.route("/api/results", methods=["POST"])
def save_results():
    data = request.get_json()

    # save game results
    with open("results.jsonl", "a", encoding="utf-8") as file:
        file.write(json.dumps(data) + "\n")

    return jsonify({"message": "Results saved"})

if __name__ == "__main__":
    app.run(debug=True, port=5001)
