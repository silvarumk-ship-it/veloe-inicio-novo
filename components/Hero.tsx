import { IMAGENS, LINKS } from "@/lib/constants";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pt-4 pb-8 lg:pt-10 lg:pb-16">

      <div className="absolute -top-40 right-0 h-72 w-72 rounded-full bg-cyan-100/50 blur-3xl"></div>
      <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-blue-100/50 blur-3xl"></div>

      <div className="relative container mx-auto px-5">

        <div className="grid items-center gap-6 lg:gap-10 lg:grid-cols-2">


          {/* TEXTO */}

          <div className="order-1">


            <div className="space-y-2.5">


              <div className="flex items-center rounded-full border border-slate-200 bg-white px-4 py-2.5 shadow-sm">

                <span className="mr-3 h-3 w-3 rounded-full bg-green-500"></span>

                <span className="text-sm font-semibold text-green-600 lg:text-base">
                  Atendimento disponível agora
                </span>

              </div>


              <div className="flex items-center rounded-full border border-slate-200 bg-white px-4 py-2.5 shadow-sm">

                <span className="mr-3 text-lg text-orange-500">
                  ⚡
                </span>

                <span className="text-sm font-semibold text-orange-500 lg:text-base">
                  Resposta média: 2 minutos
                </span>

              </div>


            </div>



            <h1 className="mt-6 text-4xl font-extrabold leading-[0.95] text-[#17328F] lg:mt-8 lg:text-[56px]">

              Precisa de

              <br />

              <span className="text-[#19C6B4]">
                ajuda?
              </span>

            </h1>



            <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 lg:mt-6 lg:text-lg lg:leading-8">

              Resolva problemas com sua tag, pagamentos,
              segunda via e outros serviços com atendimento humano.

            </p>



            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-8 lg:gap-4">


              <a
                href={LINKS.linkWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-14 w-full items-center justify-center rounded-full bg-[#25D366] px-8 text-base font-bold text-white shadow-xl transition hover:bg-[#1FC15A] lg:text-lg"
              >
                Falar com um atendente
              </a>



              <a
                href="https://veloeintermedias.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-14 w-full flex-col items-center justify-center rounded-full bg-[#17328F] px-8 text-white shadow-xl transition hover:bg-[#10256b]"
              >

                <span className="text-base font-bold lg:text-lg">
                  Solicitar TAG Grátis
                </span>

                <span className="text-[11px] font-medium opacity-90">
                  verificar disponibilidade
                </span>

              </a>


            </div>


          </div>




          {/* IMAGEM */}


          <div className="order-2 flex justify-center lg:justify-end">


            <div className="relative w-full max-w-[280px] lg:max-w-[350px]">


              <div className="absolute inset-0 scale-105 rounded-[36px] bg-gradient-to-br from-cyan-100 via-white to-blue-100 opacity-60 blur-2xl"></div>



              <div className="relative overflow-hidden rounded-[34px] bg-white p-3 shadow-[0_25px_60px_rgba(15,23,42,.15)]">


                <img
                  src={IMAGENS.tagVeloe}
                  alt="Aplicativo"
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