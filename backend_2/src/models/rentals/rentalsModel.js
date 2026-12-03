
const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const Rental = sequelize.define('Rental', {
  id_rental: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  id_booking: {
    type: DataTypes.INTEGER,
    allowNull: false,
    unique: true
  },
  harga_sewa: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  },
  tanggal_mulai: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  tanggal_jatuh_tempo: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  tanggal_kembali: {
    type: DataTypes.DATEONLY,
    allowNull: true
  },
  kondisi: {
    type: DataTypes.ENUM(
      'belum_kembali',
      'baik',
      'rusak',
      'hilang'
    ),
    allowNull: false,
    defaultValue: 'belum_kembali'
  },
  hari_terlambat: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
  denda_keterlambatan: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
    defaultValue: 0
  },
  denda_kondisi: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
    defaultValue: 0
  },
  denda_total: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
    defaultValue: 0
  },
  status_denda: {
    type: DataTypes.ENUM(
      'tidak_ada',
      'belum_bayar',
      'lunas'
    ),
    allowNull: false,
    defaultValue: 'tidak_ada'
  },
  tanggal_bayar: {
    type: DataTypes.DATE,
    allowNull: true
  },
  metode_pembayaran: {
    type: DataTypes.ENUM('cash'),
    allowNull: false,
    defaultValue: 'cash'
  },
  catatan: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  id_admin: {
    type: DataTypes.INTEGER,
    allowNull: true
  }
}, {
  tableName: 'rentals',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

module.exports = Rental;
