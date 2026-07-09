import { LINKS } from "@/lib/constants";

export default function HowItWorks() {
  const passos = [
    {
      numero: "01",
      titulo: "Primeiro contato",
      descricao:
        "Entre em contato com nossa equipe para apresentar sua necessidade e receber as primeiras orientações."
    },
    {
      numero: "02",
      titulo: "Análise",
      descricao:
        "Avaliamos cuidadosamente sua solicitação para identificar a melhor solução para o seu caso."
    },
    {
      numero: "03",
      titulo: "Atendimento",
      descricao:
        "Nossa equipe fornece todas as informações necessárias de forma clara, segura e transparente."
    },
    {
      numero: "04",
      titulo: "Acompanhamento",
      descricao:
        "Continuamos disponíveis para oferecer suporte sempre que você precisar."
    }
  ];

  return (
    <section
      id="como-funciona"
      className="bg-white py-24"
    >
      <div className="container mx-auto px-5">

        <div className="max-w-3xl mx-auto text-center mb-16">

          <span className="text-[#19C6B4] uppercase tracking-[0.2em] text-sm font-semibold">
            COMO FUNCIONA
          </span>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-[#17328F]">
            Um processo simples, rápido e seguro
          </h2>

          <p className="mt-6 text-lg text-gray-600 leading-8">
            Organizamos nosso atendimento em etapas objetivas para oferecer uma
            experiência ágil, transparente e eficiente.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {passos.map((item) => (

            <div
              key={item.numero}
              className="bg-[#f8fafc] rounded-[28px] p-8 border border-gray-100 hover:shadow-xl transition-all duration-300"
            >

              <div className="w-16 h-16 rounded-full bg-[#17328F] text-white flex items-center justify-center text-lg font-bold mb-8">
                {item.numero}
              </div>

              <h3 className="text-2xl font-bold text-[#17328F] mb-4">
                {item.titulo}
              </h3>

              <p className="text-gray-600 leading-8">
                {item.descricao}
              </p>

            </div>

          ))}

        </div>

        <div className="text-center mt-16">

          <a
            href={LINKS.linkWhatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-[#17328F] hover:bg-[#122770] transition-all px-8 py-4 text-white font-semibold shadow-lg"
          >
            Entrar em contato
          </a>

        </div>

      </div>
    </section>
  );
}