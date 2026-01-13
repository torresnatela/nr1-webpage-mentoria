"use client";

import { useState, useEffect } from "react";

export default function Hero() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date("2026-11-29T19:30:00-03:00").getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor(
            (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
          ),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0f1a3c] via-[#1a2a5c] to-[#0f1a3c]">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto px-8 sm:px-12 lg:px-16 text-center pt-32 pb-20">
        {/* Badge */}
        <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2.5 mb-10 animate-fade-in-up">
          <span className="w-2.5 h-2.5 bg-[#6b9b5a] rounded-full animate-pulse-slow"></span>
          <span className="text-white/90 text-sm sm:text-base font-medium">
            Webinário Online e Ao Vivo
          </span>
        </div>

        {/* Main Title */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-8 animate-fade-in-up delay-100">
          Aprenda a Realizar uma{" "}
          <span className="text-[#6b9b5a]">
            Análise de Riscos Psicossociais
          </span>{" "}
          Corretamente
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-white/80 max-w-3xl mx-auto mb-10 leading-relaxed animate-fade-in-up delay-200">
          Domine a metodologia completa exigida pela nova NR-1 e aprenda quais
          ferramentas utilizar para se destacar como profissional especialista
          neste mercado em expansão.
        </p>

        {/* Date and Time */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 mb-12 animate-fade-in-up delay-300">
          <div className="flex items-center gap-3 text-white">
            <svg
              className="w-6 h-6 text-[#6b9b5a]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <span className="font-semibold text-lg">
              29 de Novembro de 2026
            </span>
          </div>
          <div className="flex items-center gap-3 text-white">
            <svg
              className="w-6 h-6 text-[#6b9b5a]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span className="font-semibold text-lg">
              19:30 (Horário de Brasília)
            </span>
          </div>
        </div>

        {/* Countdown */}
        <div className="flex justify-center gap-4 sm:gap-8 mb-12 animate-fade-in-up delay-400">
          {[
            { value: timeLeft.days, label: "Dias" },
            { value: timeLeft.hours, label: "Horas" },
            { value: timeLeft.minutes, label: "Min" },
            { value: timeLeft.seconds, label: "Seg" },
          ].map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center bg-white/10 backdrop-blur-sm rounded-2xl p-4 sm:p-6 min-w-[75px] sm:min-w-[100px]"
            >
              <span className="text-3xl sm:text-5xl font-bold text-white">
                {String(item.value).padStart(2, "0")}
              </span>
              <span className="text-xs sm:text-sm text-white/60 uppercase tracking-wider mt-2">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="animate-fade-in-up delay-500">
          <a
            href="#investimento"
            className="inline-flex items-center gap-3 bg-[#6b9b5a] hover:bg-[#5a8a4a] text-white px-8 py-4 rounded-xl font-bold text-xl sm:text-2xl transition-all hover:shadow-2xl hover:scale-105"
          >
            Garantir Minha Vaga por R$89,90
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
          <p className="text-white/50 text-sm sm:text-base mt-6">
            Vagas limitadas • Pagamento seguro via PIX ou Cartão
          </p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <svg
          className="w-8 h-8 text-white/50"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
}
