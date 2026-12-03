
const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const BookingService = sequelize.define('BookingService', {
  id_booking_service: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  id_booking: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  id_service: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: 'booking_services',
  timestamps: false,
  indexes: [
    {
      unique: true,
      fields: ['id_booking', 'id_service']
    }
  ]
});

module.exports = BookingService;
