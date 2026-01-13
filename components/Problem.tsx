"use client";

import { useEffect, useRef } from "react";

export default function Problem() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sectionRef.current && containerRef.current) {
      // Check if Tailwind classes exist in stylesheet
      const stylesheets = Array.from(document.styleSheets);
      let tailwindFound = false;
      let py24Found = false;
      let px8Found = false;

      try {
        for (const sheet of stylesheets) {
          try {
            const rules = Array.from(sheet.cssRules || []);
            for (const rule of rules) {
              if (
                rule.cssText.includes("tailwind") ||
                rule.cssText.includes(".py-24") ||
                rule.cssText.includes("padding-top: 6rem")
              ) {
                tailwindFound = true;
              }
              if (
                rule.cssText.includes(".py-24") ||
                rule.cssText.includes("padding-top: 6rem") ||
                rule.cssText.includes("padding: 6rem")
              ) {
                py24Found = true;
              }
              if (
                rule.cssText.includes(".px-8") ||
                rule.cssText.includes("padding-left: 2rem") ||
                rule.cssText.includes("padding: 2rem")
              ) {
                px8Found = true;
              }
            }
          } catch (e) {
            // Cross-origin stylesheet, skip
          }
        }
      } catch (e) {
        // Error accessing stylesheets
      }

      // #region agent log
      const logData = {
        location: "Problem.tsx:12",
        message: "Problem section rendered",
        data: {
          sectionPadding: getComputedStyle(sectionRef.current).padding,
          sectionPaddingTop: getComputedStyle(sectionRef.current).paddingTop,
          sectionPaddingBottom: getComputedStyle(sectionRef.current)
            .paddingBottom,
          sectionBackground: getComputedStyle(sectionRef.current)
            .backgroundColor,
          containerWidth: containerRef.current.offsetWidth,
          containerMaxWidth: getComputedStyle(containerRef.current).maxWidth,
          containerMargin: getComputedStyle(containerRef.current).margin,
          containerPadding: getComputedStyle(containerRef.current).padding,
          containerPaddingLeft: getComputedStyle(containerRef.current)
            .paddingLeft,
          containerPaddingRight: getComputedStyle(containerRef.current)
            .paddingRight,
          containerClasses: containerRef.current.className,
          windowWidth: window.innerWidth,
          tailwindFound,
          py24Found,
          px8Found,
          stylesheetsCount: stylesheets.length,
        },
        timestamp: Date.now(),
        sessionId: "debug-session",
        runId: "post-fix",
        hypothesisId: "H1,H2,H3",
      };
      fetch(
        "http://127.0.0.1:7245/ingest/244d2a78-c0cf-4134-98e7-2c7a4919aea7",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(logData),
        }
      ).catch(() => {});
      // #endregion
    }
  }, []);

  return (
    <section ref={sectionRef} className="py-24 sm:py-32 bg-white">
      <div
        ref={containerRef}
        className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16"
      >
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="inline-block bg-red-50 text-red-600 text-sm font-semibold px-5 py-2 rounded-full mb-6">
            Atenção: Mudança na Legislação
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0f1a3c] mb-6">
            A NR-1 Mudou. Sua Empresa Está Preparada?
          </h2>
          <p className="text-lg sm:text-xl text-[#6b7280] max-w-3xl mx-auto leading-relaxed">
            A partir de 2026, todas as empresas brasileiras são obrigadas a
            realizar Análise de Riscos Psicossociais. O mercado precisa de
            profissionais qualificados.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-10 mb-20">
          {[
            {
              number: "2ª",
              label: "Maior causa de afastamentos",
              description:
                "Problemas de saúde mental foram a segunda maior causa de afastamentos pelo INSS em 2024.",
              icon: (
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              ),
            },
            {
              number: "100%",
              label: "Das empresas obrigadas",
              description:
                "Todas as empresas brasileiras devem implementar a análise de riscos psicossociais.",
              icon: (
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
              ),
            },
            {
              number: "R$50k+",
              label: "Potencial de faturamento",
              description:
                "Profissionais qualificados podem faturar mais de R$50 mil por mês com análises.",
              icon: (
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              ),
            },
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-[#f5f5f7] rounded-2xl p-8 lg:p-10 hover-lift text-center"
            >
              <div className="w-16 h-16 bg-[#0f1a3c] rounded-xl flex items-center justify-center text-white mx-auto mb-6">
                {stat.icon}
              </div>
              <div className="text-4xl lg:text-5xl font-bold text-[#6b9b5a] mb-3">
                {stat.number}
              </div>
              <div className="text-lg lg:text-xl font-semibold text-[#0f1a3c] mb-4">
                {stat.label}
              </div>
              <p className="text-[#6b7280] leading-relaxed mt-2">
                {stat.description}
              </p>
            </div>
          ))}
        </div>

        {/* Alert Box */}
        <div className="bg-gradient-to-r from-[#0f1a3c] to-[#1a2a5c] rounded-2xl p-10 md:p-14 text-center">
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-6">
            Você está preparado para atender essa demanda?
          </h3>
          <p className="text-white/80 text-lg sm:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            Profissionais de saúde, psicólogos, técnicos de segurança e
            consultores têm uma oportunidade única de se posicionar como
            especialistas neste mercado.
          </p>
          <a
            href="#investimento"
            className="inline-flex items-center gap-3 bg-[#6b9b5a] hover:bg-[#5a8a4a] text-white px-8 py-4 rounded-xl font-bold text-xl transition-all hover:shadow-xl"
          >
            Quero Me Capacitar
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
