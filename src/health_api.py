from flask import Flask, request, jsonify
import torch
import joblib
import numpy as np
import torch.nn as nn
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allow CORS for frontend requests

# Define the model
class DNN(nn.Module):
    def __init__(self, input_size, hidden_size, output_size):
        super(DNN, self).__init__()
        self.fc1 = nn.Linear(input_size, hidden_size)
        self.relu = nn.ReLU()
        self.fc2 = nn.Linear(hidden_size, hidden_size)
        self.fc3 = nn.Linear(hidden_size, output_size)

    def forward(self, x):
        out = self.fc1(x)
        out = self.relu(out)
        out = self.fc2(out)
        out = self.relu(out)
        out = self.fc3(out)
        return out

# Load model, scaler, and label encoder
model = DNN(input_size=10, hidden_size=128, output_size=1)
model.load_state_dict(torch.load("human_vital_sign_model.pth", map_location=torch.device("cpu")))
model.eval()

scaler = joblib.load("scaler.pkl")
label_encoder = joblib.load("label_encoder.pkl")

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json
    features = np.array([data["features"]])
    features_scaled = scaler.transform(features)
    features_tensor = torch.tensor(features_scaled, dtype=torch.float32)

    with torch.no_grad():
        output = model(features_tensor)
        probability = torch.sigmoid(output).item()
        predicted_class = int(probability >= 0.5)
        predicted_label = label_encoder.inverse_transform([predicted_class])[0]

    return jsonify({
        "risk": predicted_label,
        "probability": probability
    })

if __name__ == "__main__":
    app.run(debug=True, port=5000)