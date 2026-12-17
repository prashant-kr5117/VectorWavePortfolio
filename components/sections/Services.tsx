import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import ServiceIcon from "@/components/ServiceIcon";
import PlatformLogo from "@/components/PlatformLogo";
import { platforms, getServicesByPlatform, type PlatformSlug } from "@/lib/services";
import { iconTone } from "@/lib/iconTones";
import PlatformCardsMotion from "./PlatformCardsMotion";
import zohoImg from "@/src/images/home-zoho-team.jpg";
import odooImg from "@/src/images/home-odoo-warehouse.jpg";
import msImg from "@/src/images/home-ms-dashboard.jpg";
import customImg from "@/src/images/home-custom-code.jpg";

const platformImage: Record<PlatformSlug, { src: StaticImageData; alt: string }> = {
  zoho: { src: zohoImg, alt: "Team working together on a connected Zoho setup" },
  odoo: { src: odooImg, alt: "Warehouse operations run on Odoo" },
  "microsoft-365": { src: msImg, alt: "Business analytics dashboard" },
  "custom-development": { src: customImg, alt: "Code for a custom application" },
};

/**
 * "What we do" — grouped by the real 4-platform structure, sourced from lib/services.ts
 * (the same data the Header mega-menu and /services page use). Card titles and
 * descriptions come from the client-supplied home page content.
 */
const platformCopy: Record<PlatformSlug, { title: string; desc: string }> = {
  zoho: {
    title: "Zoho Implementation Services",
    desc: "We set up CRM, Books, Inventory, People and the rest of the suite as one connected system, including clean migrations from Tally and spreadsheets.",
  },
  odoo: {
    title: "Odoo ERP Implementation",
    desc: "A modular, open source ERP for businesses that want to start with what they need today and add modules as they grow. We configure sales, inventory, manufacturing and accounting to match the way you work.",
  },
  "microsoft-365": {
    title: "Microsoft Dynamics 365",
    desc: "For larger teams already on Microsoft. We use Dynamics 365 Sales and Microsoft 365, along with the security and device management that come with them.",
  },
  "custom-development": {
    title: "Custom Software Solutions",
    desc: "When no platform covers what you need, we build it: web and mobile apps, AI agents, WhatsApp automation, and the APIs that tie it all back to your ERP.",
  },
};

export default function Services() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto mb-14 max-w-3xl text-center">
          <span className="section-eyebrow section-eyebrow--light">What we do</span>
          <h2 className="type-h2 mt-5 text-ink">
            Platforms we implement, and what we build{" "}
            <span className="text-gradient-brand">when they&apos;re not enough</span>
          </h2>
        </Reveal>

        <PlatformCardsMotion
          cards={platforms.map((platform, pi) => {
            const copy = platformCopy[platform.slug];
            const img = platformImage[platform.slug];
            return (
              <div key={platform.slug} className="flex h-full flex-col">
                <div className="img-zoom relative aspect-[16/9] shrink-0 overflow-hidden">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    placeholder="blur"
                    className="object-cover"
                    sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-inverse/80 via-ink-inverse/10 to-transparent" />
                  <div className="absolute bottom-3 left-4 rounded-xl bg-white/95 p-1 shadow-lg">
                    <PlatformLogo platform={platform} size={36} iconSize={16} />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="type-card text-ink">{copy.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">{copy.desc}</p>

                  <div className="mt-5 flex flex-1 flex-col gap-0.5 border-t border-border pt-4">
                    {getServicesByPlatform(platform.slug).map((service, si) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        className="group/item -mx-1.5 flex items-center gap-2.5 rounded-lg px-1.5 py-2 transition-colors duration-200 hover:bg-surface-alt"
                      >
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md transition-transform duration-300 group-hover/item:scale-110 group-hover/item:-rotate-6 ${iconTone(pi * 2 + si)}`}
                        >
                          <ServiceIcon icon={service.icon} size={12} />
                        </span>
                        <span className="text-sm font-semibold leading-snug text-ink-soft group-hover/item:text-ink">
                          {service.title}
                        </span>
                      </Link>
                    ))}
                  </div>

                  <Link href="/services" className="btn-text mt-5 inline-flex items-center text-sm">
                    Explore {platform.name} services
                    <ArrowRight size={12} className="shrink-0" />
                  </Link>
                </div>
              </div>
            );
          })}
        />
      </div>
    </section>
  );
}
