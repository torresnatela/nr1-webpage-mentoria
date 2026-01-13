"use client";

import { useState } from "react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Para quem é este webinário?",
      answer:
        "Este webinário é ideal para psicólogos, profissionais de saúde, técnicos de segurança do trabalho, gestores de RH, consultores e qualquer profissional que deseja se especializar em Análise de Riscos Psicossociais conforme a nova NR-1.",
    },
    {
      question: "Preciso ter experiência prévia?",
      answer:
        "Não é necessário experiência prévia em riscos psicossociais. O conteúdo foi desenvolvido para ser acessível a iniciantes, mas também traz insights valiosos para quem já atua na área.",
    },
    {
      question: "O webinário será ao vivo ou gravado?",
      answer:
        "O webinário será transmitido ao vivo no dia 29 de Novembro de 2026, às 19:30 (horário de Brasília). A gravação ficará disponível por 7 dias para quem se inscrever e não puder participar ao vivo.",
    },
    {
      question: "Como funciona o pagamento?",
      answer:
        "Você pode pagar via PIX (aprovação instantânea) ou cartão de crédito em 1x de R$89,90. O processamento é feito pela Stripe, uma das plataformas mais seguras do mundo.",
    },
    {
      question: "Após a compra, como recebo o acesso?",
      answer:
        "Após a confirmação do pagamento, você receberá um e-mail de confirmação. Nossa equipe entrará em contato para enviar o link de acesso ao webinário e todas as instruções necessárias.",
    },
    {
      question: "Vou receber certificado?",
      answer:
        "Sim! Todos os participantes que assistirem ao webinário receberão um certificado de participação digital, válido como comprovante de capacitação.",
    },
    {
      question: "E se eu não gostar do conteúdo?",
      answer:
        "Oferecemos garantia de satisfação. Se você assistir ao webinário e sentir que o conteúdo não atendeu suas expectativas, basta solicitar o reembolso em até 7 dias após o evento.",
    },
    {
      question: "Posso tirar dúvidas durante o webinário?",
      answer:
        "Sim! Haverá uma sessão exclusiva de perguntas e respostas ao final do webinário, onde você poderá interagir diretamente com os especialistas e esclarecer todas as suas dúvidas.",
    },
  ];

  return (
    <section id="faq" className="py-24 sm:py-32 bg-[#f5f5f7]">
      <div className="max-w-5xl mx-auto px-8 sm:px-12 lg:px-16">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-[#0f1a3c]/10 text-[#0f1a3c] text-sm font-semibold px-5 py-2 rounded-full mb-6">
            Dúvidas Frequentes
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0f1a3c] mb-6">
            Perguntas e Respostas
          </h2>
          <p className="text-lg sm:text-xl text-[#6b7280]">
            Tire suas dúvidas sobre o webinário
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-5">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden transition-all shadow-sm"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left"
              >
                <span className="font-semibold text-[#0f1a3c] text-lg pr-6">
                  {faq.question}
                </span>
                <svg
                  className={`w-6 h-6 text-[#6b9b5a] flex-shrink-0 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-96" : "max-h-0"
                }`}
              >
                <p className="px-8 pb-6 text-[#6b7280] text-lg leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-16 text-center">
          <p className="text-[#6b7280] text-lg mb-6">Ainda tem dúvidas?</p>
          <a
            href="https://wa.me/5531994931022?text=Olá! Tenho dúvidas sobre o webinário de Riscos Psicossociais"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
