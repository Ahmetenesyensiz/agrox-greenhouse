const sql = require('mssql');
require('dotenv').config();

const config = {
  server: process.env.DB_SERVER,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  options: {
    encrypt: true,
    trustServerCertificate: true
  }
};

const createTables = async (pool) => {
  try {
    await pool.request().query(`
      IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='users' AND xtype='U')
      CREATE TABLE users (
        id INT IDENTITY PRIMARY KEY,
        username NVARCHAR(100) NOT NULL,
        email NVARCHAR(255) UNIQUE NOT NULL,
        password NVARCHAR(255) NOT NULL,
        role NVARCHAR(50) DEFAULT 'operator',
        created_at DATETIME DEFAULT GETDATE()
      );
    `);

    await pool.request().query(`
      IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='greenhouses' AND xtype='U')
      CREATE TABLE greenhouses (
        id INT IDENTITY PRIMARY KEY,
        name NVARCHAR(200) NOT NULL,
        location NVARCHAR(300),
        crop_type NVARCHAR(100),
        area_m2 FLOAT,
        status NVARCHAR(50) DEFAULT 'active',
        created_at DATETIME DEFAULT GETDATE()
      );
    `);

    await pool.request().query(`
      IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='sensor_readings' AND xtype='U')
      CREATE TABLE sensor_readings (
        id INT IDENTITY PRIMARY KEY,
        greenhouse_id INT FOREIGN KEY REFERENCES greenhouses(id),
        temperature FLOAT,
        humidity FLOAT,
        ph_level FLOAT,
        water_level FLOAT,
        light_intensity FLOAT,
        co2_level FLOAT,
        recorded_at DATETIME DEFAULT GETDATE()
      );
    `);

    await pool.request().query(`
      IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='disease_detections' AND xtype='U')
      CREATE TABLE disease_detections (
        id INT IDENTITY PRIMARY KEY,
        greenhouse_id INT FOREIGN KEY REFERENCES greenhouses(id),
        image_path NVARCHAR(500),
        disease_name NVARCHAR(200),
        confidence FLOAT,
        severity NVARCHAR(50),
        recommendation NVARCHAR(1000),
        detected_at DATETIME DEFAULT GETDATE()
      );
    `);

    console.log('✓ Tablolar başarıyla oluşturuldu veya zaten mevcut');
    
    // Demo kullanıcı ekle
    await createDemoUser(pool);
  } catch (error) {
    console.error('Tablo oluşturma hatası:', error);
    throw error;
  }
};

const createDemoUser = async (pool) => {
  try {
    const bcrypt = require('bcryptjs');
    
    const existingUser = await pool.request()
      .input('email', sql.NVarChar, 'admin@agrox.com')
      .query('SELECT * FROM users WHERE email = @email');

    if (existingUser.recordset.length === 0) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      
      await pool.request()
        .input('username', sql.NVarChar, 'Admin')
        .input('email', sql.NVarChar, 'admin@agrox.com')
        .input('password', sql.NVarChar, hashedPassword)
        .input('role', sql.NVarChar, 'admin')
        .query('INSERT INTO users (username, email, password, role) VALUES (@username, @email, @password, @role)');
      
      console.log('✓ Demo kullanıcı oluşturuldu: admin@agrox.com / admin123');
    }
  } catch (error) {
    console.error('Demo kullanıcı oluşturma hatası:', error);
  }
};

const connectDB = async () => {
  try {
    const pool = await sql.connect(config);
    console.log('✓ SQL Server bağlantısı başarılı');
    
    await createTables(pool);
    
    return pool;
  } catch (error) {
    console.error('Veritabanı bağlantı hatası:', error);
    throw error;
  }
};

module.exports = { connectDB, sql };
