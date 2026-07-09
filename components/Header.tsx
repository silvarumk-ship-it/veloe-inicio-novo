import Link from "next/link";
import { LINKS } from "@/lib/constants";

function LogoIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="3"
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

function WhatsappIcon() {
  return (
    <svg
      width="18"
      height="18"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M20.52 3.48A11.86 11.86 0 0012.02 0C5.4 0 .03 5.38.03 12a11.9 11.9 0 001.63 6L0 24l6.2-1.62A12 12 0 0012.02 24C18.64 24 24 18.63 24 12c0-3.2-1.25-6.2-3.48-8.52z"/>
    </svg>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-sm">

      <div className="mx-auto max-w-7xl px-5">

        <div className="flex h-[78px] items-center justify-between">

          <Link
            href="/"
            className="flex items-center gap-3"
          >

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#17328F] shadow-lg">

              <LogoIcon />

            </div>

            <div className="leading-none">

              <h1 className="text-[15px] sm:text-[18px] font-bold text-[#17328F]">
                Central de Atendimento
              </h1>

              <p className="mt-1 text-[11px] font-bold uppercase tracking-wide text-[#18C8B7]">
                Atendimento Humano
              </p>

            </div>

          </Link>

          {/* Desktop */}

          <div className="hidden lg:flex items-center gap-10">

            <nav className="flex items-center gap-8 text-[15px] font-medium text-slate-700">

              <Link
                href="/"
                className="hover:text-[#17328F]"
              >
                Início
              </Link>

              <Link
                href="#servicos"
                className="hover:text-[#17328F]"
              >
                Serviços
              </Link>

              <Link
                href="#como-funciona"
                className="hover:text-[#17328F]"
              >
                Como Funciona
              </Link>

              <Link
                href="#duvidas"
                className="hover:text-[#17328F]"
              >
                Dúvidas
              </Link>

            </nav>

            <a
              href={LINKS.linkWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#22D65F] px-6 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:bg-[#1ec45a] hover:-translate-y-0.5"
            >

              <WhatsappIcon />

              Atendimento

            </a>

          </div>

          {/* Mobile */}

          <button
            aria-label="Abrir menu"
            className="flex lg:hidden h-12 w-12 items-center justify-center"
          >

            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-10 w-10 text-[#17328F]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>

          </button>

        </div>

      </div>

    </header>
  );
}