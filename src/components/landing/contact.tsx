import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Phone, Mail } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-12 md:py-16 bg-background/80">
      <div className="container mx-auto px-4">
        <Card className="max-w-4xl mx-auto shadow-lg">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl md:text-3xl font-headline text-primary">लोकेशन और संपर्क विवरण</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <MapPin className="h-8 w-8 md:h-10 md:w-10 mb-4 text-accent" />
              <h3 className="font-bold text-lg mb-2">स्थान</h3>
              <p className="text-muted-foreground">
                मुख्य बाज़ार के पास,<br/>पीएनबी मिनी ब्रांच के समीप,<br/>लखना
              </p>
            </div>
            <div className="flex flex-col items-center">
              <Phone className="h-8 w-8 md:h-10 md:w-10 mb-4 text-accent" />
              <h3 className="font-bold text-lg mb-2">संपर्क</h3>
              <a href="tel:7488813489" className="text-muted-foreground hover:text-primary">
                📞 7488813489
              </a>
            </div>
            <div className="flex flex-col items-center">
              <Mail className="h-8 w-8 md:h-10 md:w-10 mb-4 text-accent" />
              <h3 className="font-bold text-lg mb-2">ईमेल</h3>
              <a href="mailto:avinash25di@gmail.com" className="text-muted-foreground hover:text-primary break-all">
                avinash25di@gmail.com
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
