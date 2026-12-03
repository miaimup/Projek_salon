const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const SiteSetting = sequelize.define('SiteSetting', {
  setting_key: {
    type: DataTypes.STRING(50),
    primaryKey: true,
    allowNull: false
  },
  setting_value: {
    type: DataTypes.TEXT,
    allowNull: false
  }
}, {
  tableName: 'site_settings',
  timestamps: false
});

module.exports = SiteSetting;
