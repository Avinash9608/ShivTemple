"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { submitContribution } from "@/app/actions";

export const formSchema = z.object({
  name: z.string().min(2, { message: "कृपया अपना नाम दर्ज करें।" }),
  contact: z.string().min(10, { message: "कृपया एक मान्य फ़ोन नंबर या ईमेल दर्ज करें।" }),
  contributionType: z.string({ required_error: "कृपया योगदान का प्रकार चुनें।" }),
  message: z.string().optional(),
});

export function ContributionForm() {
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      contact: "",
      message: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const result = await submitContribution(values);
    if (result.success) {
      toast({
        title: "योगदान के लिए धन्यवाद!",
        description: "हमारी टीम आपसे संपर्क करेगी",
      });
      form.reset();
    } else {
      toast({
        title: "Error",
        description: result.message,
        variant: "destructive",
      });
    }
  }

  return (
    <section id="contribution-form" className="py-16 bg-background/80">
      <div className="container mx-auto px-4">
        <Card className="max-w-2xl mx-auto shadow-2xl">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-headline text-primary">योगदान फ़ॉर्म</CardTitle>
            <CardDescription className="pt-2">आपका हर प्रयास भगवान शिव के चरणों में एक आहुति के समान है।</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>पूरा नाम</FormLabel>
                      <FormControl>
                        <Input placeholder="आपका शुभ नाम" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="contact"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>ईमेल/फोन</FormLabel>
                      <FormControl>
                        <Input placeholder="आपसे संपर्क करने हेतु" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="contributionType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>योगदान का प्रकार</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="एक प्रकार चुनें..." />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="financial">आर्थिक सहयोग</SelectItem>
                          <SelectItem value="material">निर्माण सामग्री का दान</SelectItem>
                          <SelectItem value="volunteer">श्रमदान (स्वयंसेवक)</SelectItem>
                          <SelectItem value="other">अन्य</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>संदेश (वैकल्पिक)</FormLabel>
                      <FormControl>
                        <Textarea placeholder="कोई प्रश्न या सुझाव..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg py-6">
                  योगदान भेजें
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
