'use server';

import type * as z from 'zod';
import { sendContributionEmail } from '@/lib/nodemailer';
import { formSchema } from '@/lib/schemas';


export async function submitContribution(values: z.infer<typeof formSchema>) {
  const parsed = formSchema.safeParse(values);

  if (!parsed.success) {
    // This can happen if the client-side validation is bypassed.
    const errorMessages = parsed.error.issues.map((issue) => issue.message).join(', ');
    return { success: false, message: `Invalid form data: ${errorMessages}` };
  }

  try {
    await sendContributionEmail(parsed.data);
    return { success: true, message: 'हमारी टीम आपसे संपर्क करेगी' };
  } catch (error) {
    console.error('Error sending email:', error);
    // In production, you'd want to log this error to a service.
    // Avoid sending detailed error messages to the client for security.
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { success: false, message: `Failed to send message. Server Error: ${errorMessage}` };
  }
}
