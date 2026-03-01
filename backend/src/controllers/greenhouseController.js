const { sql } = require('../config/database');

const getAllGreenhouses = async (req, res) => {
  try {
    const pool = await sql.connect();
    const result = await pool.request().query('SELECT * FROM greenhouses ORDER BY created_at DESC');
    res.json(result.recordset);
  } catch (error) {
    console.error('Get greenhouses error:', error);
    res.status(500).json({ error: 'Seralar alınırken hata oluştu' });
  }
};

const getGreenhouseById = async (req, res) => {
  try {
    const { id } = req.params;
    const pool = await sql.connect();
    
    const result = await pool.request()
      .input('id', sql.Int, id)
      .query('SELECT * FROM greenhouses WHERE id = @id');

    if (result.recordset.length === 0) {
      return res.status(404).json({ error: 'Sera bulunamadı' });
    }

    res.json(result.recordset[0]);
  } catch (error) {
    console.error('Get greenhouse error:', error);
    res.status(500).json({ error: 'Sera bilgisi alınırken hata oluştu' });
  }
};

const createGreenhouse = async (req, res) => {
  try {
    const { name, location, crop_type, area_m2, status } = req.body;

    if (!name) {
      return res.status(400).json({ error: 'Sera adı gereklidir' });
    }

    const pool = await sql.connect();
    
    const result = await pool.request()
      .input('name', sql.NVarChar, name)
      .input('location', sql.NVarChar, location || null)
      .input('crop_type', sql.NVarChar, crop_type || null)
      .input('area_m2', sql.Float, area_m2 || null)
      .input('status', sql.NVarChar, status || 'active')
      .query(`
        INSERT INTO greenhouses (name, location, crop_type, area_m2, status) 
        OUTPUT INSERTED.* 
        VALUES (@name, @location, @crop_type, @area_m2, @status)
      `);

    res.status(201).json(result.recordset[0]);
  } catch (error) {
    console.error('Create greenhouse error:', error);
    res.status(500).json({ error: 'Sera oluşturulurken hata oluştu' });
  }
};

const updateGreenhouse = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, location, crop_type, area_m2, status } = req.body;

    const pool = await sql.connect();
    
    const result = await pool.request()
      .input('id', sql.Int, id)
      .input('name', sql.NVarChar, name)
      .input('location', sql.NVarChar, location)
      .input('crop_type', sql.NVarChar, crop_type)
      .input('area_m2', sql.Float, area_m2)
      .input('status', sql.NVarChar, status)
      .query(`
        UPDATE greenhouses 
        SET name = @name, location = @location, crop_type = @crop_type, 
            area_m2 = @area_m2, status = @status 
        OUTPUT INSERTED.*
        WHERE id = @id
      `);

    if (result.recordset.length === 0) {
      return res.status(404).json({ error: 'Sera bulunamadı' });
    }

    res.json(result.recordset[0]);
  } catch (error) {
    console.error('Update greenhouse error:', error);
    res.status(500).json({ error: 'Sera güncellenirken hata oluştu' });
  }
};

const deleteGreenhouse = async (req, res) => {
  try {
    const { id } = req.params;
    const pool = await sql.connect();
    
    const result = await pool.request()
      .input('id', sql.Int, id)
      .query('DELETE FROM greenhouses WHERE id = @id');

    if (result.rowsAffected[0] === 0) {
      return res.status(404).json({ error: 'Sera bulunamadı' });
    }

    res.json({ message: 'Sera başarıyla silindi' });
  } catch (error) {
    console.error('Delete greenhouse error:', error);
    res.status(500).json({ error: 'Sera silinirken hata oluştu' });
  }
};

const initSampleData = async () => {
  try {
    const pool = await sql.connect();
    
    const countResult = await pool.request().query('SELECT COUNT(*) as count FROM greenhouses');
    
    if (countResult.recordset[0].count === 0) {
      await pool.request().query(`
        INSERT INTO greenhouses (name, location, crop_type, area_m2, status) VALUES
        (N'Sera 1 - Domates', N'Antalya, Türkiye', N'Domates', 500.0, 'active'),
        (N'Sera 2 - Salatalık', N'İzmir, Türkiye', N'Salatalık', 350.0, 'active'),
        (N'Sera 3 - Biber', N'Mersin, Türkiye', N'Biber', 400.0, 'active')
      `);
      console.log('✓ Örnek sera verileri eklendi');
    }
  } catch (error) {
    console.error('Init sample data error:', error);
  }
};

module.exports = {
  getAllGreenhouses,
  getGreenhouseById,
  createGreenhouse,
  updateGreenhouse,
  deleteGreenhouse,
  initSampleData
};
