
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const images = [
  {
    src: "https://lh3.googleusercontent.com/gps-cs-s/AC9h4nobaj1RMzKfEpCb5VBQwKkGBj_yf6l7c16nZvrxvBPr3BqlNHmCrCk0zJl-7qnvSaU6Tp5iw8bpdF8oWLBPMmob5SXaA3sNOs-rXuEFlnyzx3x5lAO6EdofS1IUXAYT8zBo_lA2BA=w408-h725-k-no",
    alt: "पुराना मंदिर",
    hint: "old temple",
    caption: "पुराना मंदिर",
  },
  {
    src: "https://res.cloudinary.com/dfdtdqumn/image/upload/v1755282315/progression4_vftyh1.jpg",
    alt: "पुनर्निर्माण कार्य",
    hint: "temple construction",
    caption: "पुनर्निर्माण कार्य",
  },
  {
    src: "https://res.cloudinary.com/dfdtdqumn/image/upload/v1755282588/progession2_hznerb.jpg",
    alt: "भावी मंदिर का डिज़ाइन",
    hint: "temple design",
    caption: "भावी मंदिर का डिज़ाइन (मुख्य मंदिर का शीर्ष दृश्य)",
  },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">गैलरी (तस्वीरें)</h2>
          <p className="text-muted-foreground mt-2 text-base md:text-lg">अतीत से भविष्य की एक झलक।</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {images.map((image, index) => (
            <Card key={index} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-0">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover"
                  data-ai-hint={image.hint}
                />
                 <div className="p-4 bg-card">
                    <p className="font-semibold text-center">{image.caption}</p>
                 </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
