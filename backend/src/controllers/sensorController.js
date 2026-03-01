const { sql } = require('../config/database');

const getLatestReadings = async (req, res) => {
  try {
    const pool = await sql.connect();
    
    const result = await pool.request().query(`
      SELECT sr.*, g.name as greenhouse_name
      FROM sensor_readings sr
      INNER JOIN greenhouses g ON sr.greenhouse_id = g.id
      WHERE sr.id IN (
        SELECT MAX(id) 
        FROM sensor_readings 
        GROUP BY greenhouse_id
      )
      ORDER BY sr.recorded_at DESC
    `);

    res.json(result.recordset);
  } catch (error) {
    console.error('Get latest readings error:', error);
    res.status(500).json({ error: 'Son sensör verileri alınırken hata oluştu' });
  }
};

const getReadingsByGreenhouse = async (req, res) => {
  try {
    const { greenhouseId } = req.params;
    const pool = await sql.connect();
    
    const result = await pool.request()
      .input('greenhouseId', sql.Int, greenhouseId)
      .query(`
        SELECT * FROM sensor_readings 
        WHERE greenhouse_id = @greenhouseId 
        AND recorded_at >= DATEADD(hour, -24, GETDATE())
        ORDER BY recorded_at DESC
      `);

    res.json(result.recordset);
  } catch (error) {
    console.error('Get readings by greenhouse error:', error);
    res.status(500).json({ error: 'Sensör verileri alınırken hata oluştu' });
  }
};

const addReading = async (req, res) => {
  try {
    const { greenhouse_id, temperature, humidity, ph_level, water_level, light_intensity, co2_level } = req.body;

    if (!greenhouse_id) {
      return res.status(400).json({ error: 'Sera ID gereklidir' });
    }

    const pool = await sql.connect();
    
    const result = await pool.request()
      .input('greenhouse_id', sql.Int, greenhouse_id)
      .input('temperature', sql.Float, temperature)
      .input('humidity', sql.Float, humidity)
      .input('ph_level', sql.Float, ph_level)
      .input('water_level', sql.Float, water_level)
      .input('light_intensity', sql.Float, light_intensity)
      .input('co2_level', sql.Float, co2_level)
      .query(`
        INSERT INTO sensor_readings 
        (greenhouse_id, temperature, humidity, ph_level, water_level, light_intensity, co2_level) 
        OUTPUT INSERTED.*
        VALUES (@greenhouse_id, @temperature, @humidity, @ph_level, @water_level, @light_intensity, @co2_level)
      `);

    res.status(201).json(result.recordset[0]);
  } catch (error) {
    console.error('Add reading error:', error);
    res.status(500).json({ error: 'Sensör verisi eklenirken hata oluştu' });
  }
};

const generateSimulatedData = async (req, res) => {
  try {
    const pool = await sql.connect();
    
    const greenhouses = await pool.request().query('SELECT id FROM greenhouses');

    if (greenhouses.recordset.length === 0) {
      return res.status(400).json({ error: 'Henüz sera bulunmuyor' });
    }

    const readings = [];

    for (const greenhouse of greenhouses.recordset) {
      const temperature = (Math.random() * (28 - 18) + 18).toFixed(2);
      const humidity = (Math.random() * (75 - 55) + 55).toFixed(2);
      const ph_level = (Math.random() * (7.0 - 5.5) + 5.5).toFixed(2);
      const water_level = (Math.random() * (95 - 60) + 60).toFixed(2);
      const light_intensity = (Math.random() * (800 - 400) + 400).toFixed(2);
      const co2_level = (Math.random() * (600 - 350) + 350).toFixed(2);

      const result = await pool.request()
        .input('greenhouse_id', sql.Int, greenhouse.id)
        .input('temperature', sql.Float, parseFloat(temperature))
        .input('humidity', sql.Float, parseFloat(humidity))
        .input('ph_level', sql.Float, parseFloat(ph_level))
        .input('water_level', sql.Float, parseFloat(water_level))
        .input('light_intensity', sql.Float, parseFloat(light_intensity))
        .input('co2_level', sql.Float, parseFloat(co2_level))
        .query(`
          INSERT INTO sensor_readings 
          (greenhouse_id, temperature, humidity, ph_level, water_level, light_intensity, co2_level) 
          OUTPUT INSERTED.*
          VALUES (@greenhouse_id, @temperature, @humidity, @ph_level, @water_level, @light_intensity, @co2_level)
        `);

      readings.push(result.recordset[0]);
    }

    res.json({
      message: 'Simüle edilmiş veriler başarıyla oluşturuldu',
      count: readings.length,
      readings
    });
  } catch (error) {
    console.error('Generate simulated data error:', error);
    res.status(500).json({ error: 'Simüle veri oluşturulurken hata oluştu' });
  }
};

module.exports = {
  getLatestReadings,
  getReadingsByGreenhouse,
  addReading,
  generateSimulatedData
};
