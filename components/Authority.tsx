export default function Authority() {
  const credentials = [
    {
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
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      ),
      title: "Desde 2021",
      description:
        "Realizando análises de riscos psicossociais antes mesmo da obrigatoriedade legal.",
    },
    {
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
      title: "+50 Empresas",
      description:
        "Atendidas com nossa metodologia proprietária de análise de riscos.",
    },
    {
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
            d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
          />
        </svg>
      ),
      title: "Metodologia Própria",
      description:
        "Desenvolvemos uma metodologia validada e reconhecida no mercado.",
    },
    {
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
            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
          />
        </svg>
      ),
      title: "Capacitação Completa",
      description:
        "Formamos profissionais que hoje atuam de forma independente no mercado.",
    },
  ];

  const clients = [
    "Fundação São Francisco de Assis",
    "We Food Alimentos",
    "Restaurante Griletto",
    "UFMG Informática Júnior",
  ];

  return (
    <section className="py-24 sm:py-32 bg-[#f5f5f7]">
      <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="inline-block bg-[#0f1a3c]/10 text-[#0f1a3c] text-sm font-semibold px-5 py-2 rounded-full mb-6">
            Por Que a Renovi Saúde
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0f1a3c] mb-6">
            Referência em Riscos Psicossociais
          </h2>
          <p className="text-lg sm:text-xl text-[#6b7280] max-w-3xl mx-auto leading-relaxed">
            A Renovi Saúde é pioneira em análise de riscos psicossociais no
            Brasil, com histórico comprovado de resultados.
          </p>
        </div>

        {/* Credentials Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {credentials.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 text-center hover-lift"
            >
              <div className="w-16 h-16 bg-[#6b9b5a]/10 rounded-xl flex items-center justify-center text-[#6b9b5a] mx-auto mb-6">
                {item.icon}
              </div>
              <h3 className="text-xl lg:text-2xl font-bold text-[#0f1a3c] mb-4">
                {item.title}
              </h3>
              <p className="text-[#6b7280] leading-relaxed mt-2">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Clients Section */}
        <div className="bg-white rounded-2xl p-10 md:p-14 mb-12">
          <h3 className="text-xl lg:text-2xl font-bold text-[#0f1a3c] text-center mb-10">
            Empresas que Confiam na Renovi Saúde
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {clients.map((client, index) => (
              <div
                key={index}
                className="bg-[#f5f5f7] rounded-xl p-6 lg:p-8 text-center"
              >
                <p className="font-semibold text-[#0f1a3c]">{client}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonial */}
        <div className="bg-gradient-to-r from-[#0f1a3c] to-[#1a2a5c] rounded-2xl p-10 md:p-14">
          <div className="max-w-3xl mx-auto text-center">
            <svg
              className="w-14 h-14 text-[#6b9b5a] mx-auto mb-8"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
            <p className="text-xl lg:text-2xl text-white/90 italic mb-8 leading-relaxed">
              &ldquo;Com o trabalho da Renovi foi possível mapear os riscos
              psicossociais e ainda oferecer suporte psicológico para todos os
              colaboradores. Reduzimos em 40% o absenteísmo relacionado à saúde
              mental.&rdquo;
            </p>
            <div>
              <p className="text-white font-semibold text-lg">Lilian Torres</p>
              <p className="text-white/60">Diretora - We Food Alimentos</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
