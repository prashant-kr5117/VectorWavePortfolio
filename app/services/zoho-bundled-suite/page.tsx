import type { Metadata } from "next";
import ServiceJsonLd from "@/components/ServiceJsonLd";
import { getServiceBySlug } from "@/lib/services";
import { buildMetadata } from "@/lib/seo";
import { inter } from "./_components/fonts";
import { Hero } from "./_components/Hero";
import { PageNav } from "./_components/PageNav";
import { SupportingStatementSection, ManifestoSection } from "./_components/PhilosophySection";
import { EcosystemSection } from "./_components/EcosystemSection";
import { PlansSection } from "./_components/PlansSection";
import { HowWeBuildSection } from "./_components/HowWeBuildSection";
import { IndustriesSection } from "./_components/IndustriesSection";
import { IntegrationsSection } from "./_components/IntegrationsSection";
import { DataVisibilitySection } from "./_components/DataVisibilitySection";
import { SolutionsSection } from "./_components/SolutionsSection";
import { WhySection } from "./_components/WhySection";
import { ZohoCTA } from "./_components/ZohoCTA";

export const metadata: Metadata = buildMetadata({
  title: "Zoho Implementation & Consulting | VectorWave Technologies",
  description:
    "Zoho, built around the way you actually work. We connect your sales, finance, inventory, and operations into one clean system so your team stops fighting disconnected apps.",
  path: "/services/zoho-bundled-suite",
});

const zohoBundledSuiteService = getServiceBySlug("zoho-bundled-suite")!;

export default function ZohoServicePage() {
  return (
    <div className={inter.className}>
      <ServiceJsonLd service={zohoBundledSuiteService} />
      <main className="flex-1">
        <Hero />
        <PageNav />
        <SupportingStatementSection />
        <ManifestoSection />
        <EcosystemSection />
        <PlansSection />
        <HowWeBuildSection />
        <IndustriesSection />
        <IntegrationsSection />
        <DataVisibilitySection />
        <SolutionsSection />
        <WhySection />
        <ZohoCTA />
      </main>
    </div>
  );
}
