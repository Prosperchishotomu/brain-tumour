"""
Mock Brain Tumor Model Server - Python Flask Implementation
Provides realistic predictions for testing the full pipeline
"""
import os
import json
import hashlib
from flask import Flask, request, jsonify, logging as flask_logging
import numpy as np

app = Flask(__name__)
app.config['JSON_SORT_KEYS'] = False

logger = flask_logging.create_logger(app)
logger.setLevel(flask_logging.INFO)

# Model state
model_loaded = True
model_info = {
    "name": "Brain Tumor Detection Model (Mock)",
    "type": "CNN Mock",
    "input": "RGB image 224x224 pixels",
    "classes": ["Glioma", "Meningioma", "Pituitary", "No Tumor"]
}

def generate_realistic_prediction(image_data):
    """Generate realistic mock predictions based on image features."""
    if not image_data:
        return None
    
    # Convert to numpy for easier handling
    img_array = np.array(image_data[:1000]) if len(image_data) > 1000 else np.array(image_data)
    
    # Use image features to seed prediction (deterministic but varied)
    feature_hash = hashlib.md5(str(img_array).encode()).hexdigest()
    seed = int(feature_hash, 16) % (2**32)
    np.random.seed(seed)
    
    # Generate 4 class probabilities that sum to 1
    raw_probs = np.random.dirichlet([1, 1, 1, 1])
    
    # Make predictions meaningful (usually dominated by one class)
    boost_class = seed % 4
    raw_probs[boost_class] *= 1.5
    probs = raw_probs / raw_probs.sum()
    
    # Get argmax for classification
    predicted_class = np.argmax(probs)
    confidence = float(probs[predicted_class])
    
    return {
        "success": True,
        "prediction": [float(p) for p in probs],
        "tumorProbability": float(max(probs[0], probs[1], probs[2])),
        "classLabel": "TUMOR_DETECTED" if predicted_class != 3 else "NO_TUMOR",
        "confidence": confidence,
        "message": f"Mock prediction: {model_info['classes'][predicted_class]}"
    }

@app.route('/api/v1/health', methods=['GET'])
def health():
    """Health check endpoint."""
    return jsonify({
        "status": "healthy",
        "message": "Brain Tumor Detection Model Server",
        "modelLoaded": model_loaded
    }), 200

@app.route('/api/v1/predict', methods=['POST'])
def predict():
    """Make prediction from image data."""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({"success": False, "message": "No JSON data provided"}), 400
        
        image_data = data.get('image')
        filename = data.get('filename', 'unknown')
        
        if not image_data:
            return jsonify({"success": False, "message": "Image data required"}), 400
        
        if not isinstance(image_data, list):
            return jsonify({"success": False, "message": "Image data must be an array"}), 400
        
        # Generate mock prediction
        prediction = generate_realistic_prediction(image_data)
        
        if prediction:
            app.logger.info(f"Prediction for {filename}: {prediction['classLabel']} ({prediction['confidence']:.2%})")
            return jsonify(prediction), 200
        else:
            return jsonify({"success": False, "message": "Prediction failed"}), 500
            
    except Exception as e:
        app.logger.error(f"Prediction error: {str(e)}")
        return jsonify({"success": False, "message": f"Error: {str(e)}"}), 500

@app.route('/api/v1/info', methods=['GET'])
def info():
    """Get model information."""
    return jsonify({
        "name": model_info["name"],
        "description": model_info["type"],
        "input": model_info["input"],
        "output": model_info["classes"]
    }), 200

if __name__ == '__main__':
    print("\n" + "="*60)
    print("🧠 Brain Tumor Detection Model Server (Mock)")
    print("="*60)
    print(f"Status: Mock mode - generates realistic test predictions")
    print(f"URL:    http://localhost:8080")
    print(f"API:    /api/v1/predict (POST)")
    print("="*60 + "\n")
    
    app.run(host='0.0.0.0', port=8080, debug=False)
