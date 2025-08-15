import { AlertTriangle } from "lucide-react";

export function Status() {
  return (
    <section id="status" className="py-16 bg-background/80">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
            <h2 className="text-4xl font-bold font-headline text-primary">🙏 वर्तमान स्थिति – आपके सहयोग की पुकार 🙏</h2>
        </div>
        <div className="max-w-4xl mx-auto bg-card p-8 rounded-lg shadow-lg border border-yellow-500/20">
            <div className="flex justify-center items-center mb-6">
              <AlertTriangle className="h-12 w-12 text-yellow-500" />
            </div>
            <div className="text-lg text-center leading-relaxed text-foreground/90 space-y-4">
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
    </section>
  );
}
