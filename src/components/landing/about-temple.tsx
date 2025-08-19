import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Landmark } from "lucide-react";

export function AboutTemple() {
  return (
    <section id="about" className="py-12 md:py-16 bg-primary/5">
      <div className="container mx-auto px-4">
        <Card className="max-w-4xl mx-auto shadow-lg border-t-4 border-primary">
          <CardHeader className="text-center">
            <div className="flex justify-center items-center mb-4">
              <Landmark className="h-8 w-8 md:h-10 md:w-10 text-primary" />
            </div>
            <CardTitle className="text-2xl md:text-3xl font-headline text-primary">मंदिर के बारे में</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-base md:text-lg text-center leading-relaxed text-foreground/90">
              यह शिव मंदिर हमारे गाँव के सबसे प्राचीन और पवित्र स्थलों में से एक है, जिसे हमारे पूर्वजों ने कई साल पहले स्थापित किया था। लंबे समय तक ग्रामीण यहाँ पूजा और त्योहारों के लिए बड़ी श्रद्धा के साथ एकत्रित होते रहे। लेकिन समय के साथ गाँव में अन्य मंदिर बनने लगे, जिससे इस मंदिर पर ध्यान कम हो गया। गाँव की सड़कों और गलियों के विकास के कारण मंदिर का स्तर नीचे हो गया और बरसात में पानी सीधे मंदिर के अंदर आने लगा, जिससे इसकी संरचना को नुकसान पहुँचा। वर्तमान में मंदिर का नवीनीकरण कार्य चल रहा है और सभी के सहयोग से इसे फिर से पहले जैसी भव्यता और श्रद्धा का स्थान बनाने का प्रयास किया जा रहा है।
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
