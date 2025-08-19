import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, Gem, Users } from "lucide-react";

const reasons = [
  {
    icon: <ShieldCheck className="h-8 w-8 text-primary" />,
    title: "संस्कृति का संरक्षण",
    description: "ताकि हमारी आने वाली पीढ़ियाँ अपनी जड़ों से जुड़ी रहें।",
  },
  {
    icon: <Gem className="h-8 w-8 text-primary" />,
    title: "आस्था का केंद्र",
    description: "भगवान शिव का पावन धाम सुरक्षित और सुदृढ़ बने।",
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: "सामुदायिक एकता",
    description: "यह कार्य पूरे गाँव को एक सूत्र में बांधता है।",
  },
];

export function WhyRebuild() {
  return (
    <section id="why-rebuild" className="py-12 md:py-16 bg-background/80">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">पुनर्निर्माण की आवश्यकता</h2>
          <p className="text-muted-foreground mt-2 text-base md:text-lg">यह केवल एक इमारत नहीं, हमारी विरासत है।</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {reasons.map((reason, index) => (
            <Card key={index} className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="flex justify-center items-center mb-4">
                  {reason.icon}
                </div>
                <CardTitle className="font-headline text-xl">{reason.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{reason.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
