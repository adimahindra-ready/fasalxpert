
from flask import Flask, render_template, request, jsonify
import os

app = Flask(__name__)
UPLOAD_FOLDER = "uploads"
app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/upload", methods=["POST"])
def upload():
    image = request.files["image"]
    path = os.path.join(app.config["UPLOAD_FOLDER"], image.filename)
    image.save(path)

    # Prototype response (mock AI result)
    result = {
        "crop": "Tomato",
        "disease": "Leaf Spot",
        "confidence": "89%",
        "treatment": "Remove infected leaves and apply recommended fungicide."
    }
    return jsonify(result)

if __name__ == "__main__":
    app.run(debug=True)
