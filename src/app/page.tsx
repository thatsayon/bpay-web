import Image from "next/image";
import { Navbar } from "../components/layout/navbar";
import { Hero } from "../components/landing/hero";
import { ProblemSection } from "../components/landing/problem-section";
import { GatewaySection } from "../components/landing/gateway-section";
import { InstallSection } from "../components/landing/install-section";
import { FrameworkSection } from "../components/landing/framework-section";
import { FeaturesSection } from "../components/landing/features-section";
import { DocsSection } from "../components/landing/docs-section";
import { CTASection } from "../components/landing/cta-section";
import { Footer } from "../components/layout/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <Navbar />

      <main>
        <Hero />
        <ProblemSection />
        <GatewaySection />
        <InstallSection />
        <FrameworkSection />
        <FeaturesSection />
        <DocsSection />
        <CTASection />
      </main>

      <Footer />
    </div>
  );
}
