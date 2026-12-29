import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";
import Nav from "@/components/site/Nav";
import Hero from "@/components/site/Hero";
import CapabilitiesMarquee from "@/components/site/CapabilitiesMarquee";
import VisionReality from "@/components/site/VisionReality";
import Directions from "@/components/site/Directions";
import DesignCost from "@/components/site/DesignCost";
import RenovationQuiz from "@/components/site/RenovationQuiz";
import StartConsultation from "@/components/site/StartConsultation";
import Process from "@/components/site/Process";
import Projects from "@/components/site/Projects";
import About from "@/components/site/About";
import Guarantees from "@/components/site/Guarantees";
import Testimonials from "@/components/site/Testimonials";
import Faq from "@/components/site/Faq";
import ScrollWorld from "@/components/site/ScrollWorld";
import Footer from "@/components/site/Footer";
import { IMAGES } from "@/components/site/siteData";
import { HOME_SCHEMA_SCRIPTS, SEO, SITE_URL } from "@/components/site/seoSchema";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: SEO.title },
      { name: "description", content: SEO.description },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "geo.region", content: "RU-MOW" },
      { name: "geo.placename", content: "Москва" },
      { property: "og:title", content: SEO.title },
      { property: "og:description", content: SEO.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:site_name", content: "Почерк ремонта" },
      { property: "og:locale", content: "ru_RU" },
      { property: "og:image", content: IMAGES.living },
      { property: "og:image:alt", content: "Дизайн интерьера квартиры в Москве — студия «Почерк ремонта»" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: SEO.title },
      { name: "twitter:description", content: SEO.description },
      { name: "twitter:image", content: IMAGES.living },
      { name: "twitter:image:alt", content: "Дизайн интерьера квартиры в Москве — студия «Почерк ремонта»" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
    scripts: HOME_SCHEMA_SCRIPTS,
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-background">
        <Nav />
        <main>
          <Hero />
          <CapabilitiesMarquee />
          <VisionReality />
          <Directions />
          <DesignCost />
          <ScrollWorld />
          <Process />
          <RenovationQuiz />
          <Projects />
          <About />
          <Guarantees />
          <Testimonials />
          <Faq />
          <StartConsultation />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
