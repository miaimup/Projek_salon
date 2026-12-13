const sequelize = require('../config/database');

// Import semua model
const User = require('./users/usersModel');
const Service = require('./services/servicesModel');
const Booking = require('./bookings/bookingsModel');
const BookingService = require('./booking_services/bookingServicesModel');
const BookingHistory = require('./booking_History/bookingHistoryModel');
const Rental = require('./rentals/rentalsModel');
const RentalFineSetting = require('./rental_fine_settings/rentalFineSettingsModel');
const Review = require('./reviews/reviewsModel');
const SiteSetting = require('./site_Settings/siteSettingsModel');
const PasswordReset = require('./password_Resets/passwordResetsModel');
const RegistrationOtp = require('./registration_otps/registrationOtpsModel');

// USER - BOOKINGS
User.hasMany(Booking, {
  foreignKey: 'id_user',
  as: 'bookings'
});

Booking.belongsTo(User, {
  foreignKey: 'id_user',
  as: 'user'
});

// BOOKING - BOOKING SERVICES
Booking.hasMany(BookingService, {
  foreignKey: 'id_booking',
  as: 'bookingServices',
  onDelete: 'CASCADE'
});

BookingService.belongsTo(Booking, {
  foreignKey: 'id_booking',
  as: 'booking'
});

// SERVICE - BOOKING SERVICES
Service.hasMany(BookingService, {
  foreignKey: 'id_service',
  as: 'bookingServices'
});

BookingService.belongsTo(Service, {
  foreignKey: 'id_service',
  as: 'service'
});

// BOOKING - BOOKING HISTORY
Booking.hasMany(BookingHistory, {
  foreignKey: 'id_booking',
  as: 'history',
  onDelete: 'CASCADE'
});

BookingHistory.belongsTo(Booking, {
  foreignKey: 'id_booking',
  as: 'booking'
});

// USER - BOOKING HISTORY (ADMIN YANG MENGUBAH STATUS)
User.hasMany(BookingHistory, {
  foreignKey: 'changed_by',
  as: 'changedBookingHistory'
});

BookingHistory.belongsTo(User, {
  foreignKey: 'changed_by',
  as: 'changedBy'
});

// BOOKING - RENTAL
Booking.hasOne(Rental, {
  foreignKey: 'id_booking',
  as: 'rental',
  onDelete: 'CASCADE'
});

Rental.belongsTo(Booking, {
  foreignKey: 'id_booking',
  as: 'booking'
});

// USER - RENTAL ADMIN
User.hasMany(Rental, {
  foreignKey: 'id_admin',
  as: 'adminRentals'
});

Rental.belongsTo(User, {
  foreignKey: 'id_admin',
  as: 'admin'
});

// USER - REVIEWS
User.hasMany(Review, {
  foreignKey: 'id_user',
  as: 'reviews',
  onDelete: 'CASCADE'
});

Review.belongsTo(User, {
  foreignKey: 'id_user',
  as: 'user'
});

// BOOKING - REVIEW
Booking.hasOne(Review, {
  foreignKey: 'id_booking',
  as: 'review',
  onDelete: 'SET NULL'
});

Review.belongsTo(Booking, {
  foreignKey: 'id_booking',
  as: 'booking'
});

// USER - PASSWORD RESETS
User.hasMany(PasswordReset, {
  foreignKey: 'id_user',
  as: 'passwordResets',
  onDelete: 'CASCADE'
});

PasswordReset.belongsTo(User, {
  foreignKey: 'id_user',
  as: 'user'
});

module.exports = {
  sequelize,
  User,
  Service,
  Booking,
  BookingService,
  BookingHistory,
  Rental,
  RentalFineSetting,
  Review,
  SiteSetting,
  PasswordReset,
  RegistrationOtp
};
