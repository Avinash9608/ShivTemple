"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center text-center text-white">
      <Image
        src="https://images.unsplash.com/photo-1609609830354-8f615d61b9c8?w=1600&h=900&fit=crop"
        alt="Shiva statue"
        layout="fill"
        objectFit="cover"
        className="z-0"
        data-ai-hint="shiva statue"
      />
      <div className="absolute inset-0 bg-black/50 z-10"></div>
      
      <div className="relative z-20 container mx-auto px-4">
        <p className="text-lg md:text-xl mb-4 font-headline">(ॐ नमः शिवाय)</p>
        <h1 className="text-4xl md:text-6xl font-bold font-headline mb-4 leading-tight">
          आइए, मिलकर शिवधाम को उसके गौरवमयी स्वरूप में पुनः स्थापित करें
        </h1>
        <p className="text-lg md:text-2xl max-w-3xl mx-auto mb-8">
          लखना का प्राचीन शिव मंदिर, जो सदियों से हमारी आस्था का आधार है, आज पुनर्निर्माण के पावन चरण में है। आपके सहयोग से यह कार्य शीघ्र पूर्ण हो सकता है।
        </p>
        <div className="flex justify-center gap-4">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold" onClick={() => document.getElementById('contribution-form')?.scrollIntoView({ behavior: 'smooth' })}>
            मैं योगदान देना चाहता हूँ
          </Button>
          <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10 font-bold" onClick={() => document.getElementById('history')?.scrollIntoView({ behavior: 'smooth' })}>
            अधिक जानकारी
          </Button>
        </div>
      </div>
    </section>
  );
}
