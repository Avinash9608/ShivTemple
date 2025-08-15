import nodemailer from 'nodemailer';

type ContributionData = {
  name: string;
  contact: string;
  contributionType: string;
  message?: string | undefined;
};

// These variables are loaded automatically by Next.js from .env on the server-side
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT),
  secure: Number(process.env.EMAIL_PORT) === 465, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function sendContributionEmail(data: ContributionData) {
  const { name, contact, contributionType, message } = data;

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_USER,
    subject: 'New Contribution from ShivaDham Lakhna Website',
    html: `
      <h1>New Contribution Details</h1>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Contact:</strong> ${contact}</p>
      <p><strong>Contribution Type:</strong> ${contributionType}</p>
      <p><strong>Message:</strong> ${message || 'No message provided.'}</p>
    `,
  };

  await transporter.sendMail(mailOptions);
}
