export default function Pricing() {
  const includes = [
    "Acesso ao webinário ao vivo em 29/11/2026",
    "Mais de 3 horas de conteúdo prático",
    "Material de apoio em PDF",
    "Sessão de perguntas e respostas ao vivo",
    "Certificado de participação",
    "Gravação disponível por 7 dias",
  ];

  return (
    <section id="investimento" className="py-24 sm:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-[#6b9b5a]/10 text-[#6b9b5a] text-sm font-semibold px-5 py-2 rounded-full mb-6">
            Investimento
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0f1a3c] mb-6">
            Garanta Sua Vaga no Webinário
          </h2>
          <p className="text-lg sm:text-xl text-[#6b7280] max-w-2xl mx-auto leading-relaxed">
            Um investimento acessível para dar o primeiro passo rumo à
            especialização em Análise de Riscos Psicossociais.
          </p>
        </div>

        {/* Pricing Card */}
        <div className="max-w-xl mx-auto">
          <div className="bg-gradient-to-br from-[#0f1a3c] via-[#1a2a5c] to-[#0f1a3c] rounded-3xl p-1.5">
            <div className="bg-white rounded-[20px] p-10 md:p-12">
              {/* Price */}
              <div className="text-center mb-10">
                <p className="text-[#6b7280] text-lg mb-3">
                  Webinário Completo
                </p>
                <div className="flex items-center justify-center gap-3 mb-2">
                  <span className="text-2xl text-[#6b7280] line-through">
                    R$197
                  </span>
                  <span className="bg-[#6b9b5a] text-white text-sm font-bold px-3 py-1.5 rounded-lg">
                    -54%
                  </span>
                </div>
                <div className="flex items-baseline justify-center gap-1 mt-3">
                  <span className="text-2xl text-[#0f1a3c]">R$</span>
                  <span className="text-7xl font-bold text-[#0f1a3c]">89</span>
                  <span className="text-3xl text-[#0f1a3c]">,90</span>
                </div>
                <p className="text-[#6b7280] mt-4">
                  Pagamento único • PIX ou Cartão
                </p>
              </div>

              {/* Includes */}
              <div className="space-y-5 mb-10">
                {includes.map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-6 h-6 bg-[#6b9b5a]/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg
                        className="w-4 h-4 text-[#6b9b5a]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <span className="text-[#0f1a3c] text-lg leading-relaxed">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <button className="w-full bg-[#6b9b5a] hover:bg-[#5a8a4a] text-white px-8 py-4 rounded-xl font-bold text-xl transition-all hover:shadow-xl flex items-center justify-center gap-3">
                Garantir Minha Vaga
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
              </button>

              {/* Security badges */}
              <div className="flex items-center justify-center gap-8 mt-8 pt-8 border-t border-gray-100">
                <div className="flex items-center gap-2 text-sm text-[#6b7280]">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                  Pagamento Seguro
                </div>
                <div className="flex items-center gap-2 text-sm text-[#6b7280]">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                  SSL Certificado
                </div>
              </div>
            </div>
          </div>

          {/* Guarantee */}
          <div className="mt-10 text-center">
            <div className="inline-flex items-center gap-4 bg-[#f5f5f7] rounded-2xl px-8 py-6">
              <div className="w-14 h-14 bg-[#6b9b5a]/10 rounded-full flex items-center justify-center">
                <svg
                  className="w-7 h-7 text-[#6b9b5a]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <div className="text-left">
                <p className="font-semibold text-[#0f1a3c] text-lg">
                  Garantia de Satisfação
                </p>
                <p className="text-[#6b7280]">
                  Se não gostar, devolvemos 100% do valor
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
