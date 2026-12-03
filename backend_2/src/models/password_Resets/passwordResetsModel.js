const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const PasswordReset = sequelize.define('PasswordReset', {
  id_reset: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  id_user: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  token: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  expired_at: {
    type: DataTypes.DATE,
    allowNull: false
  },
  used_at: {
    type: DataTypes.DATE,
    allowNull: true
  },
  created_at: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'password_resets',
  timestamps: false,
  indexes: [
    {
      fields: ['token']
    }
  ]
});

module.exports = PasswordReset;
