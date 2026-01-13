"use client";

import { useState, useEffect } from "react";

function SpeakerImage({
  src,
  alt,
  initials,
}: {
  src: string;
  alt: string;
  initials: string;
}) {
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    // Tenta carregar a imagem silenciosamente usando Image object
    const img = new Image();
    img.onload = () => setShouldLoad(true);
    img.onerror = () => {
      // Silenciosamente falha - não faz nada, apenas não carrega
    };
    img.src = src;
  }, [src]);

  // Mostra placeholder até que a imagem seja carregada com sucesso
  if (!shouldLoad) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#0f1a3c] to-[#1a2a5c] flex items-center justify-center">
        <span className="text-5xl font-bold text-white/30">{initials}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className="absolute inset-0 w-full h-full object-cover object-top"
    />
  );
}

function TeamImage({ src, alt }: { src: string; alt: string }) {
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    // Tenta carregar a imagem silenciosamente usando Image object
    const img = new Image();
    img.onload = () => setShouldLoad(true);
    img.onerror = () => {
      // Silenciosamente falha - não faz nada, apenas não carrega
    };
    img.src = src;
  }, [src]);

  // Mostra placeholder até que a imagem seja carregada com sucesso
  if (!shouldLoad) {
    return (
      <div className="w-full aspect-[2/1] bg-gradient-to-br from-[#0f1a3c] to-[#1a2a5c] flex items-center justify-center rounded-2xl">
        <span className="text-xl font-semibold text-white/50">
          Equipe Renovi Saúde
        </span>
      </div>
    );
  }

  return (
    <div className="relative rounded-2xl overflow-hidden">
      <img src={src} alt={alt} className="w-full h-auto object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0f1a3c]/60 to-transparent flex items-end justify-center pb-10 pointer-events-none">
        <p className="text-white text-xl font-semibold">Equipe Renovi Saúde</p>
      </div>
    </div>
  );
}

export default function Speakers() {
  const speakers = [
    {
      name: "Gabriel Torres",
      role: "CEO da Renovi Saúde",
      image: "/gabriel-torres.jpg",
      initials: "GT",
      bio: "Especialista em saúde ocupacional e gestão de riscos psicossociais. Lidera a Renovi Saúde desde 2021, tendo realizado análises em empresas como Fundação São Francisco de Assis. Desenvolveu a metodologia proprietária de análise que é referência no mercado.",
      highlights: [
        "CEO da Renovi Saúde",
        "+50 análises realizadas",
        "Criador da metodologia Renovi",
      ],
    },
    {
      name: "Dra. Ana Paula",
      role: "Médica Psiquiatra e Diretora de Saúde Mental",
      image: "/ana-paula.jpg",
      initials: "AP",
      bio: "Médica psiquiatra e diretora de saúde mental da Renovi Saúde. Ela atualmente coordena os programas de saúde mental da Renovi e nossa Análise de Riscos Psicossociais.",
      highlights: [
        "Médica Psiquiatra",
        "Diretora de Saúde Mental",
        "Coordenadora de Análise de Riscos Psicossociais",
      ],
    },
  ];

  return (
    <section id="palestrantes" className="py-24 sm:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="inline-block bg-[#0f1a3c]/10 text-[#0f1a3c] text-sm font-semibold px-5 py-2 rounded-full mb-6">
            Quem Vai Apresentar
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0f1a3c] mb-6">
            Conheça os Especialistas
          </h2>
          <p className="text-lg sm:text-xl text-[#6b7280] max-w-3xl mx-auto leading-relaxed">
            Aprenda com profissionais que atuam na linha de frente da Análise de
            Riscos Psicossociais no Brasil.
          </p>
        </div>

        {/* Speakers Grid */}
        <div className="grid md:grid-cols-2 gap-10 lg:gap-14">
          {speakers.map((speaker, index) => (
            <div
              key={index}
              className="bg-[#f5f5f7] rounded-2xl overflow-hidden hover-lift"
            >
              <div className="flex flex-col lg:flex-row">
                {/* Image */}
                <div className="lg:w-2/5 relative">
                  <div className="aspect-[3/4] lg:aspect-auto lg:h-full relative bg-gradient-to-br from-[#0f1a3c] to-[#1a2a5c]">
                    <SpeakerImage
                      src={speaker.image}
                      alt={speaker.name}
                      initials={speaker.initials}
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="lg:w-3/5 p-8 lg:p-10 flex flex-col justify-center">
                  <h3 className="text-2xl lg:text-3xl font-bold text-[#0f1a3c] mb-2">
                    {speaker.name}
                  </h3>
                  <p className="text-[#6b9b5a] font-semibold text-lg mb-6">
                    {speaker.role}
                  </p>
                  <p className="text-[#6b7280] mb-8 leading-relaxed">
                    {speaker.bio}
                  </p>

                  <div className="space-y-3">
                    {speaker.highlights.map((highlight, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 text-[#0f1a3c]"
                      >
                        <svg
                          className="w-5 h-5 text-[#6b9b5a] flex-shrink-0"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        {highlight}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Team Photo */}
        <div className="mt-20 text-center">
          <p className="text-[#6b7280] text-lg mb-8">
            Faça parte do time de profissionais capacitados pela Renovi Saúde
          </p>
          <div className="max-w-4xl mx-auto">
            <TeamImage src="/equipe-renovi.jpeg" alt="Equipe Renovi Saúde" />
          </div>
        </div>
      </div>
    </section>
  );
}
