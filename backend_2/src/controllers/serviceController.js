const Service = require('../models/serviceModel');

// GET semua layanan
const getAllServices = async (req, res) => {
    try {
        const services = await Service.findAll({
            order: [['id_service', 'ASC']]
        });

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil data layanan',
            data: services
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// GET layanan berdasarkan ID
const getServiceById = async (req, res) => {
    try {
        const service = await Service.findByPk(req.params.id);

        if (!service) {
            return res.status(404).json({
                success: false,
                message: 'Layanan tidak ditemukan'
            });
        }

        res.status(200).json({
            success: true,
            data: service
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    getAllServices,
    getServiceById
};