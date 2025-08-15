import { OmSymbol } from "@/components/icons/om-symbol";

export function Footer() {
  return (
    <footer className="bg-primary/10 border-t">
      <div className="container mx-auto px-4 py-12 text-center">
        <div className="flex justify-center items-center mb-4">
          <OmSymbol className="h-8 w-8 text-primary" />
        </div>
        <p className="text-xl font-headline max-w-3xl mx-auto text-primary-foreground/90 mb-4">
          "यह केवल ईंट-पत्थर का काम नहीं है, यह एक <strong>पुण्य कार्य</strong> है, जिसमें जुड़कर हम सभी भगवान शिव की कृपा और आशीर्वाद के पात्र बन सकते हैं। आइए, मिलकर इस धरोहर को पुनः जीवंत करें।"
        </p>
        <p className="text-sm text-muted-foreground mt-8">
          &copy; {new Date().getFullYear()} शिवधाम लखना पुनर्निर्माण समिति। सर्वाधिकार सुरक्षित।
        </p>
      </div>
    </footer>
  );
}
