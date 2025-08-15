import { AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function Status() {
  return (
    <section id="status" className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
            <h2 className="text-4xl font-bold font-headline text-primary">मंदिर की वर्तमान दशा</h2>
            <p className="text-muted-foreground mt-2">आज यह प्राचीन धरोहर हमें पुकार रही है।</p>
        </div>
        <div className="max-w-4xl mx-auto bg-card p-8 rounded-lg shadow-lg border border-yellow-500/20">
            <div className="flex justify-center items-center mb-4">
              <AlertTriangle className="h-12 w-12 text-yellow-500" />
            </div>
            <p className="text-lg text-center leading-relaxed text-foreground/90">
            समय के प्रवाह और अनगिनत ऋतुओं के थपेड़ों ने इस पावन स्थल की नींव को जर्जर कर दिया है। निरंतर होते आसपास के निर्माण ने मंदिर के आँगन को भूमि के स्तर से नीचे कर दिया है, जिसके कारण वर्षा ऋतु में यहाँ जलभराव का दुःखद दृश्य उत्पन्न होता है। यह केवल एक संरचना का संकट नहीं, बल्कि हमारी आस्था पर लगते ग्रहण के समान है। इसी पीड़ा को समाप्त करने और आने वाली पीढ़ियों को एक गौरवशाली विरासत सौंपने के लिए, <strong>पुनर्निर्माण का यह महायज्ञ</strong> आरंभ किया गया है।
            </p>
        </div>
      </div>
    </section>
  );
}
