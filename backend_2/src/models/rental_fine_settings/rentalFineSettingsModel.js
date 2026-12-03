
const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const RentalFineSetting = sequelize.define('RentalFineSetting', {
  id_settings: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  denda_terlambat_per_hari: {
    type: DataTypes.DECIMAL(5, 2),
    allowNull: false,
    defaultValue: 50
  },
  denda_rusak_percent: {
    type: DataTypes.DECIMAL(5, 2),
    allowNull: false,
    defaultValue: 100
  },
  denda_hilang_percent: {
    type: DataTypes.DECIMAL(5, 2),
    allowNull: false,
    defaultValue: 100
  },
  updated_at: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'rental_fine_settings',
  timestamps: false
});

module.exports = RentalFineSetting;
