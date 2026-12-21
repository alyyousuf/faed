import { useEffect } from "react";
import { settings } from "@/data/settings";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useRevealController } from "@/hooks/useRevealController";
import About from "@/components/About";
import BackToTop from "@/components/BackToTop";
import Categories from "@/components/Categories";
import Challenge from "@/components/Challenge";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Governance from "@/components/Governance";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Impact from "@/components/Impact";
import Partnership from "@/components/Partnership";
import Returns from "@/components/Returns";
import StakeholderValue from "@/components/StakeholderValue";

/** يضبط canonical و og:url اعتماداً على settings.siteUrl أو عنوان الصفحة الحالي (دون نطاق افتراضي) */
function useCanonical() {
  useEffect(() => {
    const base = settings.siteUrl || `${window.location.origin}${window.location.pathname}`;
    if (!/^https?:/.test(base)) return;
    const url = base.split("#")[0];
    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = url;
    let og = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!og) {
      og = document.createElement("meta");
      og.setAttribute("property", "og:url");
      document.head.appendChild(og);
    }
    og.content = url;
  }, []);
}

export default function App() {
  const active = useActiveSection();
  useRevealController();
  useCanonical();

  // دعم الروابط المباشرة مع # عند فتح الصفحة
  useEffect(() => {
    const id = window.location.hash.replace("#", "");
    if (!id) return;
    const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "instant" }), 120);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-lime focus:px-4 focus:py-2 focus:font-bold focus:text-navy"
      >
        انتقل إلى المحتوى الرئيسي
      </a>
      <Header active={active} />
      <main id="main">
        <Hero />
        <Challenge />
        <About />
        <Categories />
        <HowItWorks />
        <StakeholderValue />
        <Governance />
        <Impact />
        <Partnership />
        <Returns />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
