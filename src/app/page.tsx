import { Hero } from "@/features/home/components/Hero";
import { TechMarquee } from "@/components/ui/TechMarquee";
import { WorkSection } from "@/features/projects/components/WorkSection";
import { ServerCodebaseLanguageStrip } from "@/features/projects/components/GitHubTelemetryServer";
import { AboutSection } from "@/features/about/components/AboutSection";
import { CareerSection } from "@/features/about/components/CareerSection";
import { TechStack } from "@/features/about/components/TechStack";
import { ContactSection } from "@/features/contact/components/ContactSection";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Preloader } from "@/components/loaders";
import { CompanionReactionProvider } from "@/features/companion/context/CompanionReactionContext";
import { DeferredCompanionWidget } from "@/features/companion/components/DeferredCompanionWidget";
import { siteConfig } from "@/config/site";
import { userData } from "@/lib/data";

export const revalidate = 300;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: userData.name,
  jobTitle: "Software Engineer (SDE 1)",
  worksFor: {
    "@type": "Organization",
    name: "NetTantra Technologies",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bhubaneswar",
    addressRegion: "Odisha",
    addressCountry: "IN",
  },
  url: siteConfig.url,
  email: `mailto:${userData.about.email}`,
  sameAs: siteConfig.socialLinks
    .map((s) => s.href)
    .filter((href) => href.startsWith("https://")),
};

export default function Home() {
  return (
    <Preloader>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <CompanionReactionProvider>
        <main className="bg-theme-base text-theme-primary min-h-screen transition-colors duration-300">
          {/* 1. Hero with Interactive 32px Dot Grid Drift & Direct Case-Study Entry */}
          <Hero />

          {/* 2. Selected Production Systems directly below Hero (Orbito, AI Learning Platform, Oryn UI, Shomes) */}
          <WorkSection />

          {/* 2b. Single Codebase Language Distribution Strip */}
          <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 md:pt-0 pb-10 md:pb-12">
            <ServerCodebaseLanguageStrip />
          </ScrollReveal>

          {/* 3. About & Engineering Philosophy */}
          <ScrollReveal>
            <AboutSection />
          </ScrollReveal>

          {/* 4. Infinite Dual-Track Tech Marquee */}
          <ScrollReveal>
            <TechMarquee />
          </ScrollReveal>

          {/* 5. Full-Stack & Applied AI Capabilities */}
          <ScrollReveal>
            <TechStack />
          </ScrollReveal>

          {/* 6. Career Chronology at NetTantra Technologies */}
          <ScrollReveal>
            <CareerSection />
          </ScrollReveal>

          {/* 7. Contact Section */}
          <ScrollReveal>
            <ContactSection />
          </ScrollReveal>
        </main>
        <DeferredCompanionWidget />
      </CompanionReactionProvider>
    </Preloader>
  );
}
