export default function FAQ() {
  const perguntas = [
    {
      pergunta: "Como posso falar com um atendente?",
      resposta:
        "Clique no botão de atendimento disponível nesta página. Nossa equipe está pronta para ajudar você.",
    },
    {
      pergunta: "Como solicitar uma TAG gratuita?",
      resposta:
        "Clique em Solicitar TAG Grátis e siga as orientações.",
    },
    {
      pergunta: "Meus dados estão protegidos?",
      resposta:
        "Sim. Utilizamos boas práticas de segurança para proteger suas informações.",
    },
    {
      pergunta: "Qual o horário de atendimento?",
      resposta:
        "Nossa equipe está disponível para atender suas dúvidas e solicitações.",
    },
  ];

  return (
    <section id="duvidas" className="bg-[#F8FAFC] py-20">
      <div className="mx-auto max-w-5xl px-5">

        <div className="mb-12 text-center">

          <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#19C6B4]">
            SUPORTE
          </span>

          <h2 className="mt-4 text-4xl font-extrabold text-[#17328F]">
            Perguntas frequentes
          </h2>

          <p className="mt-5 text-lg text-slate-600">
            Encontre respostas rápidas para as principais dúvidas.
          </p>

        </div>


        <div className="grid gap-5">

          {perguntas.map((item, index) => (
            <div
              key={item.pergunta}
              className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >

              <div className="flex gap-4">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#17328F] text-sm font-bold text-white">
                  0{index + 1}
                </div>

                <div>

                  <h3 className="text-lg font-bold text-[#17328F]">
                    {item.pergunta}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {item.resposta}
                  </p>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}