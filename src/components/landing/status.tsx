
"use client";

import Image from "next/image";

const developmentImages = [
    { src: "https://res.cloudinary.com/dfdtdqumn/image/upload/v1755579324/m1_agjadf.jpg", alt: "विकास कार्य की तस्वीर 1", hint: "temple construction" },
    { src: "https://res.cloudinary.com/dfdtdqumn/image/upload/v1755579325/m2_jrbzue.jpg", alt: "विकास कार्य की तस्वीर 2", hint: "temple construction" },
    { src: "https://res.cloudinary.com/dfdtdqumn/image/upload/v1755579329/m3_ouych5.jpg", alt: "विकास कार्य की तस्वीर 3", hint: "temple construction" },
    { src: "https://res.cloudinary.com/dfdtdqumn/image/upload/v1755579326/m4_l5n8d4.jpg", alt: "विकास कार्य की तस्वीर 4", hint: "temple construction" },
    { src: "https://res.cloudinary.com/dfdtdqumn/image/upload/v1755579326/m5_gygbys.jpg", alt: "विकास कार्य की तस्वीर 5", hint: "temple construction" },
    { src: "https://res.cloudinary.com/dfdtdqumn/image/upload/v1755579329/m6_udfqg4.jpg", alt: "विकास कार्य की तस्वीर 6", hint: "temple construction" },
    { src: "https://res.cloudinary.com/dfdtdqumn/image/upload/v1755579328/m7_atcuvj.jpg", alt: "विकास कार्य की तस्वीर 7", hint: "temple construction" },
    { src: "https://res.cloudinary.com/dfdtdqumn/image/upload/v1755579327/m8_ekycko.jpg", alt: "विकास कार्य की तस्वीर 8", hint: "temple construction" },
];


export function Status() {
  return (
    <section id="status" className="py-12 md:py-16 bg-background/80">
        <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto bg-card p-6 md:p-8 rounded-lg shadow-2xl border-t-4 border-primary">
                <div className="text-center">
                    <h2 className="text-2xl md:text-3xl font-bold font-headline text-primary mb-4">🙏 वर्तमान स्थिति – आपके सहयोग की पुकार 🙏</h2>
                    <div className="space-y-4 text-base md:text-lg text-foreground/90 leading-relaxed">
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

                <div className="mt-10 md:mt-12">
                    <h3 className="text-xl md:text-2xl font-bold font-headline text-center text-primary mb-6">विकास कार्य की वर्तमान तस्वीरें</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
                        {developmentImages.map((image, index) => (
                            <div key={index} className="overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
                                <Image
                                    src={image.src}
                                    alt={image.alt}
                                    width={400}
                                    height={400}
                                    className="w-full h-auto object-cover aspect-square"
                                    data-ai-hint={image.hint}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}
