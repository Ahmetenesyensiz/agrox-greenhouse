const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const { connectDB } = require('./config/database');
const { initSampleData } = require('./controllers/greenhouseController');

const authRoutes = require('./routes/authRoutes');
const greenhouseRoutes = require('./routes/greenhouseRoutes');
const sensorRoutes = require('./routes/sensorRoutes');
const diseaseRoutes = require('./routes/diseaseRoutes');

const app = express();

// CORS ayarları
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5173'],
  credentials: true
}));

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Uploads klasörünü oluştur
const uploadsDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Static files
app.use('/uploads', express.static(uploadsDir));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/greenhouses', greenhouseRoutes);
app.use('/api/sensors', sensorRoutes);
app.use('/api/disease', diseaseRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'AgroX Backend is running' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: err.message || 'Sunucu hatası' });
});

// Server başlat
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();
    await initSampleData();
    
    app.listen(PORT, () => {
      console.log(`✓ Server ${PORT} portunda çalışıyor`);
      console.log(`✓ Health check: http://localhost:${PORT}/health`);
    });
  } catch (error) {
    console.error('Server başlatma hatası:', error);
    process.exit(1);
  }
};

startServer();
