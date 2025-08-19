"use client";

import { Button } from "@/components/ui/button";
import { ShivaOutline } from "@/components/landing/shiva-outline";

export function Hero() {
  return (
    <section className="relative h-[70vh] md:h-[80vh] flex items-center justify-center text-white bg-black">
      <ShivaOutline className="absolute inset-0 z-0 w-full h-full object-cover opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50 z-10"></div>
      
      <div className="relative z-20 container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-center md:justify-between items-center w-full gap-8 md:gap-4 text-center md:text-left">
            <p className="text-lg md:text-xl font-headline">(ॐ नमः शिवाय)</p>
            <div className="flex flex-col gap-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold" onClick={() => document.getElementById('contribution-form')?.scrollIntoView({ behavior: 'smooth' })}>
                    मैं योगदान देना चाहता हूँ
                </Button>
                <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10 font-bold" onClick={() => document.getElementById('history')?.scrollIntoView({ behavior: 'smooth' })}>
                    अधिक जानकारी
                </Button>
            </div>
        </div>
      </div>
    </section>
  );
}
