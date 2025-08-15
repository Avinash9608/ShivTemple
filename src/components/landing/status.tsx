
"use client";

import { TriangleAlert } from "lucide-react";

export function Status() {
  return (
    <section id="status" className="py-16 bg-background/80">
        <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto bg-card p-8 rounded-lg shadow-2xl border-t-4 border-primary">
                <div className="text-center">
                    <h2 className="text-3xl font-bold font-headline text-primary mb-4">🙏 वर्तमान स्थिति – आपके सहयोग की पुकार 🙏</h2>
                    <div className="space-y-4 text-lg text-foreground/90 leading-relaxed">
                        <p>
                            शताब्दियों से अडिग यह पवित्र शिव मंदिर आज समय और परिस्थितियों की मार झेल रहा है। बीते वर्षों में मौसम की मार, समय का असर और आसपास के भारी निर्माण कार्यों ने इसकी नींव को कमजोर कर दिया है। मंदिर का स्तर आसपास की ज़मीन से नीचे हो जाने के कारण, बरसात के दिनों में यहाँ जलभराव की समस्या गंभीर रूप ले लेती है।
                        </p>
                        <p>
                            यह सिर्फ़ एक इमारत नहीं, बल्कि हमारे गाँव की आस्था, परंपरा और सांस्कृतिक धरोहर का जीवंत प्रतीक है। अब समय आ गया है कि हम सभी मिलकर इस धरोहर को फिर से उसी दिव्यता और भव्यता में स्थापित करें, जैसी हमारे पूर्वजों ने हमें सौंपी थी।
                        </p>
                        <p>
                            मंदिर के पुनर्निर्माण का संकल्प उठाया जा चुका है—ताकि आने वाली पीढ़ियाँ भी यहाँ शिव के चरणों में उसी श्रद्धा और आनंद के साथ शीश झुका सकें, जैसे हम और हमारे पूर्वज करते आए हैं।
                        </p>
                        <p className="font-bold text-primary mt-6">
                        🙏 आइए, हम सब मिलकर इस पुनर्निर्माण में अपना योगदान दें और महादेव के इस पावन धाम को पुनः गौरव की ऊँचाइयों पर पहुँचाएँ।
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
