"use client";

import { useEffect } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Content from "@/components/Content";
import Speakers from "@/components/Speakers";
import Authority from "@/components/Authority";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  useEffect(() => {
    // #region agent log
    const logData = {
      location: "page.tsx:18",
      message: "Page component mounted",
      data: {
        windowWidth: typeof window !== "undefined" ? window.innerWidth : 0,
        computedStyles:
          typeof window !== "undefined"
            ? {
                bodyMargin: getComputedStyle(document.body).margin,
                bodyPadding: getComputedStyle(document.body).padding,
                mainDisplay: getComputedStyle(
                  document.querySelector("main") || document.body
                ).display,
              }
            : null,
      },
      timestamp: Date.now(),
      sessionId: "debug-session",
      runId: "initial",
      hypothesisId: "H3",
    };
    fetch("http://127.0.0.1:7245/ingest/244d2a78-c0cf-4134-98e7-2c7a4919aea7", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(logData),
    }).catch(() => {});
    // #endregion

    // Check container dimensions and centering
    setTimeout(() => {
      const sections = document.querySelectorAll("section");
      const containers = document.querySelectorAll('[class*="max-w-7xl"]');

      // #region agent log
      const containerLog = {
        location: "page.tsx:35",
        message: "Container dimensions check",
        data: {
          sectionsCount: sections.length,
          containersCount: containers.length,
          containers: Array.from(containers)
            .slice(0, 3)
            .map((el: any, i) => ({
              index: i,
              width: el.offsetWidth,
              marginLeft: getComputedStyle(el).marginLeft,
              marginRight: getComputedStyle(el).marginRight,
              maxWidth: getComputedStyle(el).maxWidth,
              classes: el.className,
            })),
          sections: Array.from(sections)
            .slice(0, 3)
            .map((el: any, i) => ({
              index: i,
              padding: getComputedStyle(el).padding,
              textAlign: getComputedStyle(el).textAlign,
              classes: el.className,
            })),
        },
        timestamp: Date.now(),
        sessionId: "debug-session",
        runId: "initial",
        hypothesisId: "H1,H2,H5",
      };
      fetch(
        "http://127.0.0.1:7245/ingest/244d2a78-c0cf-4134-98e7-2c7a4919aea7",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(containerLog),
        }
      ).catch(() => {});
      // #endregion

      // Check images
      const images = document.querySelectorAll("img");
      // #region agent log
      const imageLog = {
        location: "page.tsx:65",
        message: "Image loading status",
        data: {
          imagesCount: images.length,
          images: Array.from(images).map((img: any) => ({
            src: img.src.split("/").pop(),
            complete: img.complete,
            naturalWidth: img.naturalWidth,
            naturalHeight: img.naturalHeight,
            offsetWidth: img.offsetWidth,
            offsetHeight: img.offsetHeight,
          })),
        },
        timestamp: Date.now(),
        sessionId: "debug-session",
        runId: "initial",
        hypothesisId: "H4",
      };
      fetch(
        "http://127.0.0.1:7245/ingest/244d2a78-c0cf-4134-98e7-2c7a4919aea7",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(imageLog),
        }
      ).catch(() => {});
      // #endregion
    }, 500);
  }, []);

  return (
    <main>
      <Header />
      <Hero />
      <Problem />
      <Content />
      <Speakers />
      <Authority />
      <Pricing />
      <FAQ />
      <Footer />
    </main>
  );
}
