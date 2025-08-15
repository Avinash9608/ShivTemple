'use server';

import * as z from 'zod';
import nodemailer from 'nodemailer';

const formSchema = z.object({
  name: z.string().min(2, { message: 'कृपया अपना नाम दर्ज करें।' }),
  contact: z.string().min(10, { message: 'कृपया एक मान्य फ़ोन नंबर या ईमेल दर्ज करें।' }),
  contributionType: z.string({ required_error: 'कृपया योगदान का प्रकार चुनें।' }),
  message: z.string().optional(),
});

export async function submitContribution(values: z.infer<typeof formSchema>) {
  const parsed = formSchema.safeParse(values);

  if (!parsed.success) {
    return { success: false, message: 'Invalid form data.' };
  }

  const { name, contact, contributionType, message } = parsed.data;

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

  try {
    await transporter.sendMail(mailOptions);
    return { success: true, message: 'हमारी टीम आपसे संपर्क करेगी' };
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, message: 'Failed to send message.' };
  }
}
