
const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const BookingHistory = sequelize.define('BookingHistory', {
  id_history: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  id_booking: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM(
      'menunggu',
      'diproses',
      'selesai',
      'dibatalkan'
    ),
    allowNull: false
  },
  keterangan: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  changed_by: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  created_at: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'booking_history',
  timestamps: false
});

module.exports = BookingHistory;
