'use server';

import * as z from 'zod';
import { sendContributionEmail } from '@/lib/nodemailer';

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

  try {
    await sendContributionEmail(parsed.data);
    return { success: true, message: 'हमारी टीम आपसे संपर्क करेगी' };
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, message: 'Failed to send message.' };
  }
}
