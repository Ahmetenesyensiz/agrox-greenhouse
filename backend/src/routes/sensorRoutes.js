const express = require('express');
const router = express.Router();
const {
  getLatestReadings,
  getReadingsByGreenhouse,
  addReading,
  generateSimulatedData
} = require('../controllers/sensorController');
const authMiddleware = require('../middleware/auth');

router.use(authMiddleware);

router.get('/latest', getLatestReadings);
router.get('/:greenhouseId', getReadingsByGreenhouse);
router.post('/', addReading);
router.post('/simulate', generateSimulatedData);

module.exports = router;
