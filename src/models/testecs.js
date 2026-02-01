const pool = require('../config/database');

class TestECS {
  static async create(data) {
    const query = `
      INSERT INTO testecs (
        timestamp,
        co2,
        ch4,
        h2osht31,
        sht31humi,
        sht31temp,
        bmp388pressure,
        bmp388temp,
        bmp388approxaltitude,
        selatan,
        timur,
        utara,
        barat,
        bawah,
        atas
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)
      RETURNING *;
    `;

    // Ambil data dari nested objects
    const gas = data.gas || {};
    const anemometer = data.anemometer || {};
    
    const values = [
      data.timestamp || new Date(),
      gas.co2 || null,
      gas.ch4 || null,
      gas.H2OSHT31 || null,
      gas.sht31Humi || null,
      gas.sht31Temp || null,
      gas.bmp388Pressure || null,
      gas.bmp388Temp || null,
      gas.bmp388ApprxAltitude || null,
      anemometer.selatan || null,
      anemometer.timur || null,
      anemometer.utara || null,
      anemometer.barat || null,
      anemometer.bawah || null,
      anemometer.atas || null,
    ];

    try {
      const result = await pool.query(query, values);
      return result.rows[0];
    } catch (error) {
      console.error('[MODEL-TESTECS] Error inserting data:', error.message);
      throw error;
    }
  }

  static async getLatest(limit = 10) {
    const query = `
      SELECT * FROM testecs 
      ORDER BY created_at DESC 
      LIMIT $1;
    `;
    
    try {
      const result = await pool.query(query, [limit]);
      return result.rows;
    } catch (error) {
      console.error('[MODEL-TESTECS] Error fetching data:', error.message);
      throw error;
    }
  }
}

module.exports = TestECS;