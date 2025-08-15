import { OmSymbol } from "@/components/icons/om-symbol";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 flex items-center">
          <OmSymbol className="h-6 w-6 mr-2 text-primary" />
          <span className="font-bold font-headline">शिवधाम लखना</span>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
           <p className="font-bold text-sm text-primary animate-pulse">पुनर्निर्माण की पावन यात्रा</p>
        </div>
      </div>
    </header>
  );
}
