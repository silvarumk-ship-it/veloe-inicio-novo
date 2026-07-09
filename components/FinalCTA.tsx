import { IMAGENS, LINKS } from "@/lib/constants";

export default function FinalCTA() {
  return (
    <section className="bg-[#17328F] py-14 lg:py-20 text-white">

      <div className="container mx-auto px-5">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* Texto */}

          <div>

            <h2 className="text-3xl lg:text-5xl font-extrabold leading-tight">
              Ainda precisa de ajuda?
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-200 max-w-xl">
              Nossa equipe está pronta para atender você.
              Tire dúvidas, solicite informações ou fale com um especialista
              agora mesmo pelo WhatsApp.
            </p>

            <a
              href={LINKS.linkWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex h-14 items-center justify-center rounded-full bg-[#25D366] px-8 text-lg font-bold text-white shadow-xl transition hover:bg-[#1FC15A]"
            >
              Atendimento Imediato
            </a>

          </div>

          {/* Imagem */}

          <div className="flex justify-center">

            <div className="relative w-full max-w-[360px]">

              {/* brilho */}

              <div className="absolute inset-0 scale-105 rounded-[36px] bg-cyan-300/20 blur-3xl"></div>

              {/* cartão */}

              <div className="relative overflow-hidden rounded-[34px] bg-white p-3 shadow-[0_25px_60px_rgba(0,0,0,.35)]">

                <img
                  src={IMAGENS.fundoPagina}
                  alt="Atendimento"
                  className="w-full rounded-[28px] object-cover"
                />

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}