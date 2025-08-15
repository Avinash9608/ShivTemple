import { AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function Status() {
  return (
    <section id="status" className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
            <h2 className="text-4xl font-bold font-headline text-primary">वर्तमान स्थिति</h2>
            <p className="text-muted-foreground mt-2">आज मंदिर को हमारे सहारे की आवश्यकता है।</p>
        </div>
        <div className="max-w-4xl mx-auto bg-card p-8 rounded-lg shadow-lg border border-yellow-500/20">
            <div className="flex justify-center items-center mb-4">
              <AlertTriangle className="h-12 w-12 text-yellow-500" />
            </div>
            <p className="text-lg text-center leading-relaxed text-foreground/90">
            समय और परिस्थितियों के कारण मंदिर की नींव और संरचना कमजोर हो चुकी है। आसपास के निर्माण कार्यों से मंदिर का स्तर नीचे चला गया है, जिससे बरसात में जलभराव की समस्या भी उत्पन्न होती है। इसी कारण, मंदिर का <strong>पुनर्निर्माण कार्य</strong> आरंभ किया गया है, ताकि आने वाली पीढ़ियाँ भी उसी भव्यता और श्रद्धा के साथ यहाँ पूजा कर सकें।
            </p>
        </div>
      </div>
    </section>
  );
}
