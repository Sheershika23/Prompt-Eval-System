from flask import Flask, request, jsonify
from flask_cors import CORS
from evaluator import evaluate

app = Flask(__name__)
CORS(app)

@app.route("/evaluate", methods=["POST"])
def evaluate_api():
    try:
        dataset = request.json

        # ✅ Call evaluator (already returns avg + results)
        response = evaluate(dataset)

        return jsonify(response)

    except Exception as e:
        print("ERROR:", str(e))
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(debug=True)