const axios = require('axios');
const { sql } = require('../config/database');

const detectDisease = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Resim dosyası gereklidir' });
    }

    const { greenhouse_id } = req.body;

    if (!greenhouse_id) {
      return res.status(400).json({ error: 'Sera ID gereklidir' });
    }

    const fs = require('fs');
    const FormData = require('form-data');
    const formData = new FormData();
    
    formData.append('image', fs.createReadStream(req.file.path), {
      filename: req.file.filename,
      contentType: req.file.mimetype
    });

    const aiResponse = await axios.post(
      `${process.env.AI_SERVICE_URL}/predict`,
      formData,
      {
        headers: {
          ...formData.getHeaders()
        }
      }
    );

    const { disease_name, confidence, severity, recommendation } = aiResponse.data;

    const pool = await sql.connect();
    
    const result = await pool.request()
      .input('greenhouse_id', sql.Int, greenhouse_id)
      .input('image_path', sql.NVarChar, req.file.path)
      .input('disease_name', sql.NVarChar, disease_name)
      .input('confidence', sql.Float, confidence)
      .input('severity', sql.NVarChar, severity)
      .input('recommendation', sql.NVarChar, recommendation)
      .query(`
        INSERT INTO disease_detections 
        (greenhouse_id, image_path, disease_name, confidence, severity, recommendation) 
        OUTPUT INSERTED.*
        VALUES (@greenhouse_id, @image_path, @disease_name, @confidence, @severity, @recommendation)
      `);

    res.json(result.recordset[0]);
  } catch (error) {
    console.error('Detect disease error:', error);
    if (error.response) {
      res.status(500).json({ error: 'AI servisi hatası: ' + error.response.data });
    } else {
      res.status(500).json({ error: 'Hastalık tespiti sırasında hata oluştu' });
    }
  }
};

const getDetectionHistory = async (req, res) => {
  try {
    const pool = await sql.connect();
    
    const result = await pool.request().query(`
      SELECT dd.*, g.name as greenhouse_name
      FROM disease_detections dd
      INNER JOIN greenhouses g ON dd.greenhouse_id = g.id
      ORDER BY dd.detected_at DESC
    `);

    res.json(result.recordset);
  } catch (error) {
    console.error('Get detection history error:', error);
    res.status(500).json({ error: 'Tespit geçmişi alınırken hata oluştu' });
  }
};

const getDetectionsByGreenhouse = async (req, res) => {
  try {
    const { id } = req.params;
    const pool = await sql.connect();
    
    const result = await pool.request()
      .input('greenhouse_id', sql.Int, id)
      .query(`
        SELECT * FROM disease_detections 
        WHERE greenhouse_id = @greenhouse_id 
        ORDER BY detected_at DESC
      `);

    res.json(result.recordset);
  } catch (error) {
    console.error('Get detections by greenhouse error:', error);
    res.status(500).json({ error: 'Sera tespitleri alınırken hata oluştu' });
  }
};

module.exports = {
  detectDisease,
  getDetectionHistory,
  getDetectionsByGreenhouse
};
