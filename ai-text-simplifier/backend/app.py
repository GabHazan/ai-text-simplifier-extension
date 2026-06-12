from flask import Flask, request, jsonify
from flask_cors import CORS
from openai import OpenAI
from dotenv import load_dotenv
import os

load_dotenv()

app = Flask(__name__)
CORS(app)

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))


@app.route("/simplify", methods=["POST"])
def simplify_text():
    data = request.get_json()

    text = data.get("text", "")
    mode = data.get("mode", "simple")

    if not text.strip():
        return jsonify({"error": "No text provided"}), 400

    if len(text) > 3000:
        return jsonify({"error": "Text too long. Please select a shorter passage."}), 400

    prompts = {
        "simple": "Simplify this text clearly and concisely:",
        "child": "Explain this text like I am 10 years old:",
        "summary": "Summarize this text in 2-3 short sentences:",
        "professor": "Explain this text clearly with a more academic tone:"
    }

    prompt = prompts.get(mode, prompts["simple"])

    try:
        response = client.responses.create(
            model="gpt-4.1-mini",
            input=f"{prompt}\n\n{text}"
        )

        simplified = response.output_text.strip()

        print("MODE:", mode)
        print("INPUT LENGTH:", len(text))
        print("API RESPONSE:", simplified)

        return jsonify({"simplified": simplified})

    except Exception as e:
        print("ERROR:", e)
        return jsonify({"error": "Failed to simplify text"}), 500


if __name__ == "__main__":
    app.run(debug=True)