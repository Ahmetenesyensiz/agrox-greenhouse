# 🌱 AgroX Smart Greenhouse Management System

A production-ready smart greenhouse management system with AI-powered plant disease detection, built specifically for hydroponic and soilless farming operations.

> Built as a portfolio project targeting AgriTech companies like Agrox Group.

## 🚀 Live Demo

Coming soon...

## 🏗️ Architecture

```
[React Dashboard :5173]
         ↓
[Node.js API :5000] ──→ [SQL Server Database]
         ↓
[Python Flask AI :8000] ──→ [MobileNetV2 CNN Model (HuggingFace)]
```

## ✨ Features

- 🏠 **Multi-Greenhouse Management**: Monitor and manage multiple greenhouses
- 📡 **Real-time Sensor Monitoring**: Temperature, humidity, pH, water level, light, CO2
- 🔬 **AI Disease Detection**: 
  - MobileNetV2 model trained on PlantVillage dataset
  - 38 plant disease classes
  - Tomato, Potato, Corn, Apple, Grape and more
  - Real CNN inference with confidence scores
- 📊 **Analytics Dashboard**: Real-time charts and statistics
- 🔐 **JWT Authentication**: Secure login system
- 🌿 **Hydroponic Focus**: Designed for soilless farming operations

## 🛠️ Tech Stack

**Frontend:**
- React 18 + Vite
- Tailwind CSS v4
- React Router v6
- Recharts
- Axios

**Backend:**
- Node.js + Express
- Microsoft SQL Server
- JWT Authentication
- Multer (file upload)
- Bcrypt

**AI Service:**
- Python Flask
- PyTorch + TorchVision
- MobileNetV2 (ozair23/mobilenet_v2_1.0_224-finetuned-plantdisease)
- PlantVillage Dataset (38 classes)
- PIL / timm

## 📡 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register |
| POST | /api/auth/login | Login |
| GET | /api/auth/profile | Get profile |

### Greenhouses
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/greenhouses | List all |
| POST | /api/greenhouses | Create new |
| PUT | /api/greenhouses/:id | Update |
| DELETE | /api/greenhouses/:id | Delete |

### Sensors
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/sensors/latest | Latest readings |
| GET | /api/sensors/:id | By greenhouse |
| POST | /api/sensors/simulate | Generate data |

### Disease Detection
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/disease/detect | Upload & analyze |
| GET | /api/disease/history | Detection history |

### AI Service
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /health | Service status |
| POST | /predict | Analyze image |
| GET | /predict/demo | Demo result |

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- Python 3.10+
- Microsoft SQL Server
- Git

### 1. Clone Repository

```bash
git clone https://github.com/Ahmetenesyensiz/agrox-greenhouse.git
cd agrox-greenhouse
```

### 2. Database Setup (SQL Server)

```sql
CREATE DATABASE agroxdb;
CREATE LOGIN agrox_user WITH PASSWORD = 'Agrox2025!';
USE agroxdb;
CREATE USER agrox_user FOR LOGIN agrox_user;
ALTER ROLE db_owner ADD MEMBER agrox_user;
```

### 3. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your database credentials
npm run dev
```

### 4. AI Service Setup

```bash
cd ai-service
pip install -r requirements.txt
python app.py
# Model auto-downloads from HuggingFace on first run (~14MB)
```

### 5. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### 6. Access

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000
- AI Service: http://localhost:8000
- Default login: admin@agrox.com / admin123

## 🔬 AI Model Details

- **Model**: ozair23/mobilenet_v2_1.0_224-finetuned-plantdisease
- **Dataset**: PlantVillage (54,306 images)
- **Classes**: 38 (14 crops, 26 diseases + healthy states)
- **Architecture**: MobileNetV2
- **Auto-download**: Model downloads automatically on first run

## 🌿 Supported Plants & Diseases

| Plant | Diseases Detected |
|-------|-------------------|
| Tomato | Bacterial spot, Early/Late blight, Leaf mold, Septoria, Spider mites, Target spot, Yellow curl virus, Mosaic virus |
| Potato | Early blight, Late blight |
| Corn | Cercospora, Common rust, Northern leaf blight |
| Apple | Apple scab, Black rot, Cedar rust |
| Grape | Black rot, Esca, Leaf blight |
| Pepper | Bacterial spot |
| Peach | Bacterial spot |
| Strawberry | Leaf scorch |

## 📸 Screenshots

Coming soon...

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License

---

> 💡 This project was built to demonstrate full-stack AgriTech development capabilities
> combining modern web technologies with real AI/ML inference for smart farming applications.
