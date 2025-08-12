const nodemailer = require('nodemailer');

function generateOtp() {
  return ('' + Math.floor(100000 + Math.random() * 900000));
}

async function sendOtpMail(email, otp) {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });

  await transporter.sendMail({
    from: process.env.SMTP_FROM,
    to: email,
    subject: 'Votre code de vérification',
    text: `Votre code de vérification est : ${otp}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 400px; margin: 0 auto; padding: 24px; border: 1px solid #eee; border-radius: 8px; background: #fafbfc;">
        <h2 style="color: #2d7ff9; text-align: center;">Vérification de votre inscription</h2>
        <p style="font-size: 16px; color: #222; text-align: center;">Voici votre code de vérification&nbsp;:</p>
        <div style="font-size: 36px; font-weight: bold; color: #2d7ff9; background: #fff; border-radius: 8px; padding: 16px 0; margin: 24px 0; text-align: center; letter-spacing: 8px; border: 2px dashed #2d7ff9;">
          ${otp}
        </div>
        <p style="font-size: 14px; color: #666; text-align: center;">Ce code est valable 10 minutes.<br>Ne le partagez à personne.</p>
      </div>
    `
  });
}

module.exports = { generateOtp, sendOtpMail };
