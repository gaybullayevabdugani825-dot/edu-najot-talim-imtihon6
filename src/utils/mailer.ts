import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

export async function send2FACode(email: string, code: string) {
  const transporter = nodemailer.createTransport({
    service: process.env.EMAIL_SERVICE,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Your 2FA Code",
    text: `Your verification code is: ${code}`,
  };

  await transporter.sendMail(mailOptions);
  console.log(`2FA code sent to ${email}`);
}
