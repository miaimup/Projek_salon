const express = require('express');
const router = express.Router();

const {
    getAllServices,
    getServiceById
} = require('../controllers/serviceController');

// GET semua layanan
router.get('/', getAllServices);

// GET layanan berdasarkan ID
router.get('/:id', getServiceById);

module.exports = router;