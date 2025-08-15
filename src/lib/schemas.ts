import * as z from "zod";

export const formSchema = z.object({
  name: z.string().min(2, { message: "कृपया अपना नाम दर्ज करें।" }),
  contact: z.string().min(10, { message: "कृपया एक मान्य फ़ोन नंबर या ईमेल दर्ज करें।" }),
  contributionType: z.string({ required_error: "कृपया योगदान का प्रकार चुनें।" }),
  message: z.string().optional(),
});
