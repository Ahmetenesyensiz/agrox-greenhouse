const express = require('express');
const router = express.Router();
const {
  getAllGreenhouses,
  getGreenhouseById,
  createGreenhouse,
  updateGreenhouse,
  deleteGreenhouse
} = require('../controllers/greenhouseController');
const authMiddleware = require('../middleware/auth');

router.use(authMiddleware);

router.get('/', getAllGreenhouses);
router.get('/:id', getGreenhouseById);
router.post('/', createGreenhouse);
router.put('/:id', updateGreenhouse);
router.delete('/:id', deleteGreenhouse);

module.exports = router;
