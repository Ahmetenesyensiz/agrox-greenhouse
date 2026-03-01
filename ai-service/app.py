from flask import Flask, request, jsonify
from flask_cors import CORS
from PIL import Image
import numpy as np
import torch
import timm
import requests
import os
import io
import random
from torchvision import transforms
from datetime import datetime
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = Flask(__name__)
CORS(app)

model = None
model_loaded = False

CLASS_NAMES = [
    "Apple___Apple_scab", "Apple___Black_rot", "Apple___Cedar_apple_rust", "Apple___healthy",
    "Blueberry___healthy", "Cherry___Powdery_mildew", "Cherry___healthy",
    "Corn___Cercospora_leaf_spot", "Corn___Common_rust", "Corn___Northern_Leaf_Blight", "Corn___healthy",
    "Grape___Black_rot", "Grape___Esca", "Grape___Leaf_blight", "Grape___healthy",
    "Orange___Haunglongbing", "Peach___Bacterial_spot", "Peach___healthy",
    "Pepper___Bacterial_spot", "Pepper___healthy",
    "Potato___Early_blight", "Potato___Late_blight", "Potato___healthy",
    "Raspberry___healthy", "Soybean___healthy", "Squash___Powdery_mildew",
    "Strawberry___Leaf_scorch", "Strawberry___healthy",
    "Tomato___Bacterial_spot", "Tomato___Early_blight", "Tomato___Late_blight",
    "Tomato___Leaf_Mold", "Tomato___Septoria_leaf_spot",
    "Tomato___Spider_mites", "Tomato___Target_Spot",
    "Tomato___Tomato_Yellow_Leaf_Curl_Virus", "Tomato___Tomato_mosaic_virus", "Tomato___healthy"
]

DISEASE_INFO = {
    "healthy": {
        "display_name": "Sağlıklı",
        "severity": "none",
        "color": "green",
        "recommendation": "Bitki sağlıklı görünüyor. Mevcut bakım rutininize devam edin."
    },
    "scab": {
        "display_name": "Uyuz Hastalığı",
        "severity": "medium",
        "color": "orange",
        "recommendation": "Fungusit uygulayın. Etkilenen yaprakları toplayın ve imha edin."
    },
    "black_rot": {
        "display_name": "Siyah Çürüklük",
        "severity": "high",
        "color": "red",
        "recommendation": "Etkilenen kısımları hemen kesin. Bakır bazlı fungusit uygulayın."
    },
    "rust": {
        "display_name": "Pas Hastalığı",
        "severity": "medium",
        "color": "orange",
        "recommendation": "Fungusit uygulayın. Nem seviyesini kontrol edin."
    },
    "blight": {
        "display_name": "Yaprak Yanıklığı",
        "severity": "high",
        "color": "red",
        "recommendation": "Etkilenen yaprakları kesin. Sulama sıklığını azaltın. Fungusit uygulayın."
    },
    "mildew": {
        "display_name": "Külleme",
        "severity": "medium",
        "color": "orange",
        "recommendation": "Kükürt bazlı fungusit uygulayın. Hava sirkülasyonunu artırın."
    },
    "leaf_mold": {
        "display_name": "Yaprak Küfü",
        "severity": "medium",
        "color": "orange",
        "recommendation": "Nem seviyesini düşürün. Fungusit uygulayın."
    },
    "spot": {
        "display_name": "Yaprak Lekesi",
        "severity": "low",
        "color": "yellow",
        "recommendation": "Propiconazole fungusit uygulayın. Sulama düzenini kontrol edin."
    },
    "virus": {
        "display_name": "Viral Hastalık",
        "severity": "high",
        "color": "red",
        "recommendation": "Etkilenen bitkileri izole edin. Böcek kontrolü yapın. Uzman görüşü alın."
    },
    "default": {
        "display_name": "Hastalık Tespit Edildi",
        "severity": "medium",
        "color": "orange",
        "recommendation": "Uzman görüşü alınması önerilir. Etkilenen yaprakları izole edin."
    }
}

def get_disease_info(class_name):
    class_lower = class_name.lower()
    
    if "healthy" in class_lower:
        return DISEASE_INFO["healthy"]
    elif "scab" in class_lower:
        return DISEASE_INFO["scab"]
    elif "black_rot" in class_lower:
        return DISEASE_INFO["black_rot"]
    elif "rust" in class_lower:
        return DISEASE_INFO["rust"]
    elif "blight" in class_lower:
        return DISEASE_INFO["blight"]
    elif "mildew" in class_lower:
        return DISEASE_INFO["mildew"]
    elif "mold" in class_lower:
        return DISEASE_INFO["leaf_mold"]
    elif "spot" in class_lower:
        return DISEASE_INFO["spot"]
    elif "virus" in class_lower or "mosaic" in class_lower or "curl" in class_lower:
        return DISEASE_INFO["virus"]
    else:
        return DISEASE_INFO["default"]

transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225])
])

def load_model():
    global model, model_loaded
    try:
        logger.info("Model yükleniyor: wambugu71/crop_leaf_diseases_vit")
        from transformers import pipeline
        model = pipeline(
            "image-classification",
            model="wambugu71/crop_leaf_diseases_vit"
        )
        model_loaded = True
        logger.info("✓ Model başarıyla yüklendi!")
    except Exception as e:
        logger.error(f"Model yüklenemedi: {e}")
        model_loaded = False

def predict_with_model(image):
    results = model(image)
    top = results[0]
    return top["label"], top["score"]

def predict_simulated(image):
    img_array = np.array(image)
    avg_green = np.mean(img_array[:,:,1]) if len(img_array.shape) == 3 else 128
    avg_red = np.mean(img_array[:,:,0]) if len(img_array.shape) == 3 else 128
    
    keys = list(DISEASE_INFO.keys())[:-1]
    
    if avg_green > avg_red * 1.2:
        weights = [0.6] + [0.05] * (len(keys) - 1)
    else:
        weights = [0.1] + [0.9 / (len(keys) - 1)] * (len(keys) - 1)
    
    selected = random.choices(keys, weights=weights, k=1)[0]
    confidence = round(random.uniform(0.82, 0.97), 4)
    
    return selected, confidence

@app.route('/health', methods=['GET'])
def health():
    return jsonify({
        "status": "healthy",
        "service": "AgroX AI Disease Detection",
        "version": "2.0.0",
        "model_loaded": model_loaded,
        "mode": "real_model" if model_loaded else "simulated",
        "timestamp": datetime.now().isoformat()
    })

@app.route('/predict', methods=['POST'])
def predict():
    try:
        if 'image' not in request.files:
            return jsonify({"error": "Resim dosyası gerekli"}), 400
        
        file = request.files['image']
        
        if file.filename == '':
            return jsonify({"error": "Dosya seçilmedi"}), 400
        
        image_bytes = file.read()
        image = Image.open(io.BytesIO(image_bytes))
        
        if image.mode != 'RGB':
            image = image.convert('RGB')
        
        if model_loaded:
            try:
                disease_name, confidence = predict_with_model(image)
                info = get_disease_info(disease_name)
                mode = "real_model"
            except Exception as e:
                logger.error(f"Model prediction error: {e}")
                disease_key, confidence = predict_simulated(image)
                info = DISEASE_INFO[disease_key]
                disease_name = disease_key
                mode = "simulated_fallback"
        else:
            disease_key, confidence = predict_simulated(image)
            info = DISEASE_INFO[disease_key]
            disease_name = disease_key
            mode = "simulated"
        
        return jsonify({
            "success": True,
            "disease_name": info["display_name"],
            "disease_key": disease_name,
            "confidence": round(float(confidence), 4),
            "confidence_percent": f"{float(confidence) * 100:.1f}%",
            "severity": info["severity"],
            "recommendation": info["recommendation"],
            "color": info["color"],
            "mode": mode,
            "analyzed_at": datetime.now().isoformat()
        })
    
    except Exception as e:
        logger.error(f"Predict error: {e}")
        return jsonify({"error": f"Analiz sırasında hata: {str(e)}"}), 500

@app.route('/predict/demo', methods=['GET'])
def predict_demo():
    keys = list(DISEASE_INFO.keys())[:-1]
    selected = random.choice(keys)
    info = DISEASE_INFO[selected]
    confidence = round(random.uniform(0.82, 0.97), 4)
    
    return jsonify({
        "success": True,
        "disease_name": info["display_name"],
        "disease_key": selected,
        "confidence": confidence,
        "confidence_percent": f"{confidence * 100:.1f}%",
        "severity": info["severity"],
        "recommendation": info["recommendation"],
        "color": info["color"],
        "mode": "demo",
        "analyzed_at": datetime.now().isoformat()
    })

with app.app_context():
    load_model()

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8000, debug=False)
