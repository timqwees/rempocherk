import { MotionConfig } from "framer-motion";
import Nav from "@/components/site/Nav";
import Footer from "@/components/site/Footer";

export default function SiteShell({ children, solidNav = false }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-background">
        <Nav alwaysSolid={solidNav} />
        <main>{children}</main>
        <Footer />
      </div>
    </MotionConfig>
  );
}