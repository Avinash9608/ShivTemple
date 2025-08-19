import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Banknote, Package, HandHeart, Sparkles } from "lucide-react";

const options = [
  {
    icon: <Banknote className="h-8 w-8 text-primary" />,
    title: "आर्थिक सहयोग",
    description: "निर्माण सामग्री और मजदूरी के लिए।",
  },
  {
    icon: <Package className="h-8 w-8 text-primary" />,
    title: "निर्माण सामग्री का दान",
    description: "पत्थर, संगमरमर, लकड़ी आदि।",
  },
  {
    icon: <HandHeart className="h-8 w-8 text-primary" />,
    title: "श्रमदान",
    description: "स्वयंसेवक के रूप में सेवा।",
  },
  {
    icon: <Sparkles className="h-8 w-8 text-primary" />,
    title: "अन्य प्रायोजन",
    description: "धार्मिक अनुष्ठानों या सजावटी तत्वों का।",
  },
];

export function ContributionOptions() {
  return (
    <section id="contribute" className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">आप कैसे योगदान कर सकते हैं</h2>
          <p className="text-muted-foreground mt-2 text-base md:text-lg">आपका हर सहयोग अमूल्य है।</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {options.map((option, index) => (
            <Card key={index} className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
              <CardHeader>
                <div className="flex justify-center items-center mb-4">
                  {option.icon}
                </div>
                <CardTitle className="font-headline text-xl">{option.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{option.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
