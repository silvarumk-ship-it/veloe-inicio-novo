import Link from "next/link";
import { CONTATO, LINKS } from "@/lib/constants";

function LogoIcon() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="none"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="4"
        stroke="white"
        strokeWidth="2"
      />

      <path
        d="M7 8H17"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
      />

      <path
        d="M7 12H17"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
      />

      <path
        d="M7 16H13"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] text-slate-300">

      <div className="mx-auto max-w-7xl px-5 py-14">

        <div className="grid gap-12 lg:grid-cols-4">

          {/* Marca */}

          <div>

            <div className="flex items-center gap-4">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#17328F] shadow-lg">

                <LogoIcon />

              </div>

              <div>

                <h3 className="text-xl font-bold text-white">
                  Central de Atendimento
                </h3>

                <p className="text-sm font-semibold uppercase tracking-wider text-[#19C6B4]">
                  Atendimento Especializado
                </p>

              </div>

            </div>

            <p className="mt-6 leading-8 text-slate-400">
              Atendimento rápido, seguro e transparente.
              Nossa equipe está disponível para esclarecer dúvidas e oferecer suporte sempre que necessário.
            </p>

          </div>

          {/* Contato */}

          <div>

            <h4 className="mb-5 text-xl font-bold text-white">
              Contato
            </h4>

            <div className="space-y-4 text-slate-400">

              <p>{CONTATO.telefone}</p>

              <p className="break-all">
                {CONTATO.email}
              </p>

              <p>
                {CONTATO.enderecoCompleto}
              </p>

              <p>
                CNPJ: {CONTATO.cnpj}
              </p>

            </div>

          </div>

          {/* Navegação */}

          <div>

            <h4 className="mb-5 text-xl font-bold text-white">
              Navegação
            </h4>

            <div className="space-y-4">

              <Link
                href="/"
                className="block transition hover:text-white"
              >
                Início
              </Link>

              <Link
                href="#servicos"
                className="block transition hover:text-white"
              >
                Serviços
              </Link>

              <Link
                href="#como-funciona"
                className="block transition hover:text-white"
              >
                Como Funciona
              </Link>

              <Link
                href="#duvidas"
                className="block transition hover:text-white"
              >
                Perguntas Frequentes
              </Link>

            </div>

          </div>

          {/* Atendimento */}

          <div>

            <h4 className="mb-5 text-xl font-bold text-white">
              Atendimento
            </h4>

            <p className="leading-8 text-slate-400">
              Nossa equipe está pronta para atender você pelo WhatsApp.
            </p>

            <a
              href={LINKS.linkWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-14 w-full items-center justify-center rounded-full bg-[#25D366] px-6 text-lg font-bold text-white transition hover:bg-[#1FC15A]"
            >
              Falar com um especialista
            </a>

          </div>

        </div>

        <div className="my-10 h-px bg-slate-700"></div>

        <div className="flex flex-col items-center justify-between gap-4 text-center text-sm text-slate-500 lg:flex-row">

          <p>
            © {new Date().getFullYear()} {CONTATO.razaoSocial}. Todos os direitos reservados.
          </p>

          <div className="flex flex-wrap justify-center gap-6">

            <Link
              href={LINKS.politicaPrivacidade}
              className="hover:text-white"
            >
              Política de Privacidade
            </Link>

            <Link
              href={LINKS.termosUso}
              className="hover:text-white"
            >
              Termos de Uso
            </Link>

            <Link
              href={LINKS.avisoCookies}
              className="hover:text-white"
            >
              Cookies
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
}