import { LandingNav } from "@/components/landing/landing-nav";
import { Hero } from "@/components/landing/hero";
import { Features } from "@/components/landing/features";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Schools } from "@/components/landing/schools";
import { FreeAccess } from "@/components/landing/free-access";
import { FinalCta } from "@/components/landing/final-cta";
import { Footer } from "@/components/landing/footer";

export default function HomePage() {
  return (
    <div className="min-h-dvh overflow-x-clip bg-background">
      <LandingNav />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Schools />
        <FreeAccess />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
