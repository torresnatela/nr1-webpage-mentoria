export default function Content() {
  const modules = [
    {
      number: "01",
      title: "Fundamentos da NR-1",
      description:
        "Entenda as mudanças na legislação e o que sua empresa precisa fazer para estar em conformidade.",
      topics: ["Nova regulamentação", "Obrigatoriedades", "Prazos legais"],
    },
    {
      number: "02",
      title: "O Que São Riscos Psicossociais",
      description:
        "Aprenda a identificar e classificar corretamente os riscos psicossociais no ambiente de trabalho.",
      topics: ["Definição técnica", "Tipos de riscos", "Impactos na saúde"],
    },
    {
      number: "03",
      title: "Metodologia de Análise",
      description:
        "Domine o passo a passo da metodologia Renovi para realizar análises completas e precisas.",
      topics: ["9 etapas práticas", "COPSOQ II", "Ferramentas"],
    },
    {
      number: "04",
      title: "Aplicação Prática",
      description:
        "Veja casos reais e aprenda como aplicar a metodologia em diferentes contextos empresariais.",
      topics: ["Casos de sucesso", "Desafios comuns", "Soluções práticas"],
    },
    {
      number: "05",
      title: "Ferramentas e Relatórios",
      description:
        "Conheça as ferramentas que facilitam o trabalho e como entregar relatórios profissionais.",
      topics: ["Portal COPSOQ", "Templates", "Relatórios"],
    },
    {
      number: "06",
      title: "Oportunidades de Mercado",
      description:
        "Descubra como se posicionar e precificar seus serviços neste mercado em expansão.",
      topics: ["Precificação", "Prospecção", "Escala"],
    },
  ];

  return (
    <section id="conteudo" className="py-24 sm:py-32 bg-[#f5f5f7]">
      <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="inline-block bg-[#6b9b5a]/10 text-[#6b9b5a] text-sm font-semibold px-5 py-2 rounded-full mb-6">
            Conteúdo do Webinário
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0f1a3c] mb-6">
            O Que Você Vai Aprender
          </h2>
          <p className="text-lg sm:text-xl text-[#6b7280] max-w-3xl mx-auto leading-relaxed">
            Em aproximadamente 3 horas de conteúdo denso e prático, você vai
            dominar os fundamentos da Análise de Riscos Psicossociais.
          </p>
        </div>

        {/* Modules Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 mb-16">
          {modules.map((module, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 hover-lift group"
            >
              <div className="flex items-start gap-5 mb-6">
                <span className="text-5xl font-bold text-[#6b9b5a]/20 group-hover:text-[#6b9b5a]/40 transition-colors leading-none">
                  {module.number}
                </span>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-[#0f1a3c] mb-3">
                    {module.title}
                  </h3>
                  <p className="text-[#6b7280] text-sm leading-relaxed mt-2">
                    {module.description}
                  </p>
                </div>
              </div>
              <ul className="space-y-3 mt-6">
                {module.topics.map((topic, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 text-sm text-[#6b7280]"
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
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {topic}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bonus Section */}
        <div className="bg-white rounded-2xl p-10 md:p-12 border-2 border-[#6b9b5a]/20">
          <div className="flex flex-col md:flex-row items-center gap-10 text-center md:text-left">
            <div className="flex-shrink-0">
              <div className="w-24 h-24 bg-[#6b9b5a]/10 rounded-2xl flex items-center justify-center mx-auto md:mx-0">
                <svg
                  className="w-12 h-12 text-[#6b9b5a]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
                  />
                </svg>
              </div>
            </div>
            <div className="flex-1">
              <span className="inline-block bg-[#6b9b5a] text-white text-xs font-bold px-4 py-1.5 rounded-full mb-4">
                BÔNUS EXCLUSIVO
              </span>
              <h3 className="text-2xl lg:text-3xl font-bold text-[#0f1a3c] mb-4">
                Sessão de Perguntas e Respostas Ao Vivo
              </h3>
              <p className="text-[#6b7280] text-lg leading-relaxed">
                Ao final do webinário, você poderá tirar todas as suas dúvidas
                diretamente com os especialistas. Uma oportunidade única de
                interação direta.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
