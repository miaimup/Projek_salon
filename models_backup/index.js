const sequelize = require('../backend_2/src/config/database');
const User = require('./user/userModel');
const Login = require('./login/loginModel');
const Category = require('./category/categoryModel');
const Service = require('./service/serviceModel');
const Outfit = require('./outfit/outfitModel');
const OutfitSize = require('./outfit_size/outfitSizeModel');
const Booking = require('./booking/bookingModel');

// users 1-1 logins (hapus user => login ikut terhapus)
User.hasOne(Login, { foreignKey: 'id_user', as: 'login', onDelete: 'CASCADE', onUpdate: 'CASCADE' });
Login.belongsTo(User, { foreignKey: 'id_user', as: 'user' });

// categories 1-N services / outfits / bookings (RESTRICT)
Category.hasMany(Service, { foreignKey: 'id_category', as: 'services', onDelete: 'RESTRICT' });
Service.belongsTo(Category, { foreignKey: 'id_category', as: 'category' });
Category.hasMany(Outfit, { foreignKey: 'id_category', as: 'outfits', onDelete: 'RESTRICT' });
Outfit.belongsTo(Category, { foreignKey: 'id_category', as: 'category' });
Category.hasMany(Booking, { foreignKey: 'id_category', as: 'bookings', onDelete: 'RESTRICT' });
Booking.belongsTo(Category, { foreignKey: 'id_category', as: 'category' });

// outfits 1-N outfit_sizes (CASCADE)
Outfit.hasMany(OutfitSize, { foreignKey: 'id_outfit', as: 'sizes', onDelete: 'CASCADE' });
OutfitSize.belongsTo(Outfit, { foreignKey: 'id_outfit', as: 'outfit' });

// users 1-N bookings (CASCADE)
User.hasMany(Booking, { foreignKey: 'id_user', as: 'bookings', onDelete: 'CASCADE' });
Booking.belongsTo(User, { foreignKey: 'id_user', as: 'user' });

// service / outfit / size 1-N bookings (SET NULL)
Service.hasMany(Booking, { foreignKey: 'id_service', as: 'bookings', onDelete: 'SET NULL' });
Booking.belongsTo(Service, { foreignKey: 'id_service', as: 'service' });
Outfit.hasMany(Booking, { foreignKey: 'id_outfit', as: 'bookings', onDelete: 'SET NULL' });
Booking.belongsTo(Outfit, { foreignKey: 'id_outfit', as: 'outfit' });
OutfitSize.hasMany(Booking, { foreignKey: 'id_size', as: 'bookings', onDelete: 'SET NULL' });
Booking.belongsTo(OutfitSize, { foreignKey: 'id_size', as: 'size' });

module.exports = { sequelize, User, Login, Category, Service, Outfit, OutfitSize, Booking };
