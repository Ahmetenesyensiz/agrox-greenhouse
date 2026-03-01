# AgroX AI Disease Detection Service

Python Flask tabanlı bitki hastalığı tespit servisi.

## Port
8000

## Endpoints

### GET /health
Servis sağlık kontrolü

**Response:**
```json
{
  "status": "healthy",
  "service": "AgroX AI Disease Detection",
  "version": "1.0.0",
  "timestamp": "2025-03-01T10:30:00"
}
```

### POST /predict
Bitki hastalığı tespiti (multipart/form-data)

**Request:**
- Field: `file` (image file - jpg, png)

**Response:**
```json
{
  "success": true,
  "disease_name": "Bacterial Leaf Blight",
  "confidence": 0.9234,
  "confidence_percent": "92.3%",
  "severity": "high",
  "recommendation": "Bakteri yaprak yanıklığı tespit edildi...",
  "color": "red",
  "analyzed_at": "2025-03-01T10:30:00",
  "note": "Powered by AgroX CNN Model v1.0"
}
```

### GET /predict/demo
Test için demo endpoint (gerçek resim gerektirmez)

**Response:**
```json
{
  "success": true,
  "disease_name": "Healthy",
  "confidence": 0.8956,
  "confidence_percent": "89.6%",
  "severity": "none",
  "recommendation": "Bitki sağlıklı görünüyor...",
  "color": "green",
  "analyzed_at": "2025-03-01T10:30:00",
  "note": "Demo mode - AgroX CNN Model v1.0"
}
```

## Kurulum

```bash
cd ai-service
pip install -r requirements.txt
python app.py
```

Servis http://localhost:8000 adresinde çalışacaktır.

## Hastalık Sınıfları

1. **Healthy** - Sağlıklı (severity: none)
2. **Bacterial Leaf Blight** - Bakteri Yaprak Yanıklığı (severity: high)
3. **Leaf Blast** - Yaprak Yanması (severity: medium)
4. **Brown Spot** - Kahverengi Leke (severity: low)
5. **Nutrient Deficiency** - Besin Eksikliği (severity: medium)

## Notlar

- Şu an simüle edilmiş sonuçlar döndürüyor
- Gerçek CNN modeli `analyze_image()` fonksiyonuna entegre edilebilir
- Görüntü analizi yeşil/kırmızı renk oranlarına göre basit bir mantıkla çalışıyor
- Production için TensorFlow/PyTorch modeli eklenebilir
