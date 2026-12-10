import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import PageBanner from "../pages/ResuableFile/Reusable";
import { resourcesBanner } from "../pages/ResuableFile/bannerConfigs";
import GuidesSection from '../components/Resources/GuidesSection'
import WebinarsSection from '../components/Resources/WebinarsSection'
import NewsletterSection from '../components/Resources/NewsletterSection'
import ReadyToTalk from '../components/Resources/ReadyToTalk'
import LazySection from "../components/LazySection";


export default function Resources() {
  // Links like /resources#newsletter: scroll there once the sections render
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const go = (behavior) => document.querySelector(hash)?.scrollIntoView({ behavior, block: "start" });
    // Sections above it load lazily and change height, so settle in a few steps
    const timers = [
      setTimeout(() => go("smooth"), 400),
      setTimeout(() => go("instant"), 1500),
      setTimeout(() => go("instant"), 3000),
    ];
    // Stop adjusting as soon as the visitor scrolls themselves
    const stop = () => timers.forEach(clearTimeout);
    const opts = { once: true, passive: true };
    window.addEventListener("wheel", stop, opts);
    window.addEventListener("touchstart", stop, opts);
    window.addEventListener("keydown", stop, opts);
    return () => {
      stop();
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("keydown", stop);
    };
  }, [hash]);

  return (
    <>
      <PageBanner {...resourcesBanner} />

      <LazySection>
        <section className=" Guided-Section padd">
          <GuidesSection />
        </section>
      </LazySection>

      <LazySection>
        <section className=" Webinars-Section padd pt-0">
          <WebinarsSection />
        </section>
      </LazySection>

      <div id="newsletter" className="newsletter-anchor">
        <LazySection>
          <section className=" Newsletter-Section padd pt-0">
            <NewsletterSection source="resources" />
          </section>
        </LazySection>
      </div>

      <LazySection>
        <section className=" ReadyToTalk-Section ">
          <ReadyToTalk />
        </section>
      </LazySection>

    </>
  );
}