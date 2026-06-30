import { createFileRoute } from "@tanstack/react-router";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { CodingProfiles } from "@/components/sections/CodingProfiles";
import { Projects } from "@/components/sections/Projects";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { portfolio } from "@/config/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: portfolio.site.title },
      { name: "description", content: portfolio.site.description },
      { property: "og:title", content: portfolio.site.title },
      { property: "og:description", content: portfolio.site.description },
      ...(portfolio.site.ogImage
        ? [{ property: "og:image", content: portfolio.site.ogImage }]
        : []),
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen text-foreground">
      <AnimatedBackground />
      <Navbar />
      <main>
        <Hero />
        <CodingProfiles />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
