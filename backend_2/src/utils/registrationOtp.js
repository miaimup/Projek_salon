
const crypto = require('crypto');

function generateOtp() {
  return crypto.randomInt(100000, 1000000).toString();
}

function hashOtp(otp) {
  return crypto
    .createHash('sha256')
    .update(otp)
    .digest('hex');
}

function verifyOtp(otp, storedHash) {
  const inputHash = Buffer.from(hashOtp(otp), 'hex');
  const savedHash = Buffer.from(storedHash, 'hex');

  return (
    inputHash.length === savedHash.length &&
    crypto.timingSafeEqual(inputHash, savedHash)
  );
}

module.exports = {
  generateOtp,
  hashOtp,
  verifyOtp
};
