import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Landmark } from "lucide-react";

export function History() {
  return (
    <section id="history" className="py-16 bg-background/80">
      <div className="container mx-auto px-4">
        <Card className="max-w-4xl mx-auto shadow-lg">
          <CardHeader className="text-center">
            <div className="flex justify-center items-center mb-4">
              <Landmark className="h-10 w-10 text-primary" />
            </div>
            <CardTitle className="text-3xl font-headline">मंदिर का इतिहास</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg text-center leading-relaxed text-foreground/80">
              लखना का यह शिव मंदिर केवल एक धार्मिक स्थल नहीं, बल्कि हमारी संस्कृति, परंपरा और एकता का प्रतीक है। पीढ़ी-दर-पीढ़ी यहाँ होने वाले पूजन, श्रावण मास की शिव आराधना, और महाशिवरात्रि के मेले ने गाँव के सामाजिक और आध्यात्मिक जीवन को संवारने का कार्य किया है।
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
