const transporter = require('../config/mailer');

async function sendRegistrationOtp(email, otp) {
  await transporter.sendMail({
    from: `"Onny Salon" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: 'Kode Verifikasi Registrasi Onny Salon',
    text: `Kode OTP registrasi Onny Salon kamu adalah ${otp}. Kode ini berlaku selama 5 menit. Jangan berikan kode ini kepada siapa pun.`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto;">
        <h2 style="color: #8b5e3c;">Onny Salon</h2>
        <p>Terima kasih telah mendaftar di Onny Salon.</p>
        <p>Gunakan kode berikut untuk memverifikasi email kamu:</p>
        <h1 style="letter-spacing: 8px; color: #8b5e3c;">${otp}</h1>
        <p>Kode berlaku selama <b>5 menit</b>.</p>
        <p>Jangan berikan kode ini kepada siapa pun.</p>
      </div>
    `
  });
}

module.exports = sendRegistrationOtp;
