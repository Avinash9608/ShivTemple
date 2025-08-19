import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { AboutTemple } from "@/components/landing/about-temple";
import { HistoryTimeline } from "@/components/landing/history-timeline";
import { Status } from "@/components/landing/status";
import { WhyRebuild } from "@/components/landing/why-rebuild";
import { ContributionOptions } from "@/components/landing/contribution-options";
import { ContributionForm } from "@/components/landing/contribution-form";
import { Gallery } from "@/components/landing/gallery";
import { Contact } from "@/components/landing/contact";
import { Footer } from "@/components/landing/footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <Hero />
        <AboutTemple />
        <HistoryTimeline />
        <Status />
        <WhyRebuild />
        <ContributionOptions />
        <ContributionForm />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
