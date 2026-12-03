
const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const Booking = sequelize.define('Booking', {
  id_booking: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  id_user: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  nama_pemesan: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  no_wa: {
    type: DataTypes.STRING(20),
    allowNull: false
  },
  detail: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  tanggal_booking: {
    type: DataTypes.DATE,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM(
      'menunggu',
      'diproses',
      'selesai',
      'dibatalkan'
    ),
    allowNull: false,
    defaultValue: 'menunggu'
  },
  catatan_admin: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'bookings',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

module.exports = Booking;
