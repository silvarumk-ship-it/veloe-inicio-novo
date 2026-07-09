import { LINKS } from "@/lib/constants";

const servicos = [
  {
    titulo: "Ativar TAG",
    descricao: "Ativação, vinculação ao veículo e primeiros passos para utilização.",
  },
  {
    titulo: "Problemas de Pagamento",
    descricao: "Cobranças, pagamentos recusados, débitos e outras dúvidas.",
  },
  {
    titulo: "2ª Via de Contas",
    descricao: "Emissão de comprovantes, faturas e histórico de pagamentos.",
  },
  {
    titulo: "Outros Serviços",
    descricao: "Atualização cadastral, suporte e demais solicitações.",
  },
];

export default function Services() {
  return (
    <section id="servicos" className="bg-[#F8FAFC] py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-5">

        <div className="mx-auto mb-12 max-w-2xl text-center">

          <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#19C6B4]">
            SERVIÇOS
          </span>

          <h2 className="mt-4 text-3xl lg:text-5xl font-extrabold text-[#17328F]">
            Serviços mais procurados
          </h2>

          <p className="mt-5 text-lg text-slate-600">
            Escolha o atendimento desejado e fale com um especialista.
          </p>

        </div>

        <div className="grid gap-5 md:grid-cols-2">

          {servicos.map((item) => (
            <div
              key={item.titulo}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h3 className="text-xl font-bold text-[#17328F]">
                {item.titulo}
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                {item.descricao}
              </p>
            </div>
          ))}

        </div>

        <div className="mt-12 text-center">

          <a
            href={LINKS.linkWhatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-14 items-center justify-center rounded-full bg-[#17328F] px-8 text-lg font-bold text-white"
          >
            Solicitar Atendimento
          </a>

        </div>

      </div>
    </section>
  );
}