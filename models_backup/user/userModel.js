const { DataTypes } = require('sequelize');
const sequelize = require('../../backend_2/src/config/database');

module.exports = sequelize.define('User', {
  id_user: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nama: { type: DataTypes.STRING(100), allowNull: false },
  no_wa: { type: DataTypes.STRING(20), allowNull: false },
  alamat_tempat_tinggal: { type: DataTypes.TEXT, allowNull: true },
  created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
}, { tableName: 'users' });
