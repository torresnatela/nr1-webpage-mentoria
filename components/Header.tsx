"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
        <div className="flex items-center justify-between h-20 sm:h-24">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3">
            <Image
              src="/logo-renovi-icon.png"
              alt="Renovi"
              width={40}
              height={40}
              className={`w-10 h-10 sm:w-12 sm:h-12 ${
                isScrolled ? "" : "brightness-0 invert"
              }`}
            />
            <div className="flex flex-col">
              <span
                className={`text-xl sm:text-2xl font-bold leading-tight ${
                  isScrolled ? "text-[#0f1a3c]" : "text-white"
                }`}
              >
                renovi
              </span>
              <span className="text-[#6b9b5a] text-[10px] sm:text-xs font-semibold tracking-widest uppercase -mt-1">
                Saúde
              </span>
            </div>
          </a>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-10">
            <a
              href="#conteudo"
              className={`text-sm font-medium transition-colors ${
                isScrolled
                  ? "text-[#0f1a3c] hover:text-[#6b9b5a]"
                  : "text-white/90 hover:text-white"
              }`}
            >
              Conteúdo
            </a>
            <a
              href="#palestrantes"
              className={`text-sm font-medium transition-colors ${
                isScrolled
                  ? "text-[#0f1a3c] hover:text-[#6b9b5a]"
                  : "text-white/90 hover:text-white"
              }`}
            >
              Palestrantes
            </a>
            <a
              href="#investimento"
              className={`text-sm font-medium transition-colors ${
                isScrolled
                  ? "text-[#0f1a3c] hover:text-[#6b9b5a]"
                  : "text-white/90 hover:text-white"
              }`}
            >
              Investimento
            </a>
            <a
              href="#faq"
              className={`text-sm font-medium transition-colors ${
                isScrolled
                  ? "text-[#0f1a3c] hover:text-[#6b9b5a]"
                  : "text-white/90 hover:text-white"
              }`}
            >
              Dúvidas
            </a>
          </nav>

          {/* CTA Button */}
          <a
            href="#investimento"
            className="bg-[#6b9b5a] hover:bg-[#5a8a4a] text-white px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl font-semibold text-base sm:text-lg transition-all hover:shadow-lg whitespace-nowrap"
          >
            Inscrever-se
          </a>
        </div>
      </div>
    </header>
  );
}
