
import Link from "next/link";
import {
  ArrowUpRight,
  Scale,
  Gavel,
  Handshake,
  ShieldCheck,
  FileCheck2,
  Landmark,
  ShieldHouse,
} from "lucide-react";

const arbitrationServices = [
  {
    number: "01",
    icon: Scale,
    title: "Resolução de Litígios",
    description:
      "Acompanhamento jurídico de conflitos submetidos a arbitragem e outros mecanismos de resolução alternativa de litígios.",
  },
  {
    number: "02",
    icon: FileCheck2,
    title: "Apoio Jurídico às Partes",
    description:
      "Orientação sobre os procedimentos arbitrais, os direitos envolvidos e as alternativas disponíveis para a resolução de conflitos.",
  },
  {
    number: "03",
    icon: Handshake,
    title: "Acompanhamento de Procedimentos",
    description:
      "Apoio nas diferentes fases dos procedimentos de arbitragem, considerando as regras aplicáveis e as particularidades de cada caso.",
  },
];

export default function ArbitrationSection() {
  return (
    <section className="relative overflow-hidden bg-white py-20 md:py-28">
      <div className="w-full px-4 lg:px-10">

        {/* Main introduction */}
        <div className="grid gap-14 lg:grid-cols-[1fr_0.85fr] lg:items-center">

          <div>
            <span className="mb-5 inline-flex items-center gap-3 text-base font-medium text-[#B69A62]">
              <span className="h-px w-8 bg-[#B69A62]" />
              Arbitragem
            </span>

            <h2 className="max-w-2xl text-3xl font-semibold leading-[1.2] tracking-tight text-[#172B46] md:text-4xl">
              Certificação como <br />Juiz Arbitral
            </h2>

            <p className="mt-6 max-w-xl text-base leading-7 text-slate-600">
              {/* A arbitragem representa uma alternativa à via judicial
              tradicional, permitindo a resolução de determinados litígios
              através de procedimentos próprios. A nossa actuação neste
              domínio assenta no rigor jurídico, na compreensão das regras
              aplicáveis e na atenção aos interesses das partes envolvidas. */}

              Qualificação como Juiz Arbitral pelo Centro de Arbitragem e Mediação de Moçambique (CAMC)
            </p>

            <div className="mt-10 flex flex-col justify-between gap-6 border-t border-gray-200 pt-8 md:flex-row md:items-center">
              <div>
                <h3 className="text-xl font-semibold text-[#172B46]">
                  Procura orientação sobre arbitragem?
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  Entre em contacto para apresentar a sua situação.
                </p>
              </div>

              {/* <Link
                href="/contactos"
                className="group inline-flex w-fit items-center gap-3 bg-[#172B46] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#243e60]"
              >
                Falar com o escritório
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link> */}
            </div>

            <div className="flex items-center gap-8 mt-8">
              <Link
                href="#contacto"
                className="group inline-flex items-center gap-3 bg-[#172B46] px-7 py-4 rounded-full text-sm font-medium text-white transition-colors hover:bg-[#243D5D]"
              >
                Pedir Assistência
              </Link>

              <Link
                href={`https://wa.me/+258844486666`}
                className="group inline-flex items-center gap-3 border-b border-[#B69A62] pb-2 text-sm font-semibold text-[#172B46] transition-colors hover:text-[#B69A62]"
              >
                Falar por WhatsApp
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>

          {/* Institutional graphic */}
          <div className="relative flex min-h-[340px] items-center justify-center overflow-hidden bg-[#F8F8F6] p-8 md:min-h-[400px]">

            <svg
              viewBox="0 0 500 400"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute inset-0 h-full w-full"
              preserveAspectRatio="xMidYMid meet"
              aria-hidden="true"
            >
              <path
                d="M-40 320 L170 110 L380 320"
                stroke="#172B46"
                strokeOpacity="0.07"
                strokeWidth="1"
              />
              <path
                d="M40 400 L250 190 L460 400"
                stroke="#172B46"
                strokeOpacity="0.07"
                strokeWidth="1"
              />
              <path
                d="M170 -30 L380 180 L590 -30"
                stroke="#B69A62"
                strokeOpacity="0.22"
                strokeWidth="1"
              />
              <path
                d="M250 -30 L460 180 L670 -30"
                stroke="#172B46"
                strokeOpacity="0.07"
                strokeWidth="1"
              />
              <path
                d="M0 200 H500"
                stroke="#172B46"
                strokeOpacity="0.07"
                strokeWidth="1"
              />
              <path
                d="M250 0 V400"
                stroke="#172B46"
                strokeOpacity="0.07"
                strokeWidth="1"
              />
              <circle
                cx="250"
                cy="200"
                r="116"
                stroke="#B69A62"
                strokeOpacity="0.3"
                strokeWidth="1"
              />
              <circle
                cx="250"
                cy="200"
                r="142"
                stroke="#172B46"
                strokeOpacity="0.08"
                strokeWidth="1"
                strokeDasharray="3 7"
              />
              <path
                d="M250 44 V72 M250 328 V356 M94 200 H122 M378 200 H406"
                stroke="#B69A62"
                strokeWidth="1.5"
              />
            </svg>

            <div className="relative z-10 flex h-36 w-36 items-center justify-center border border-[#B69A62]/40 bg-white shadow-sm">
              <div className="flex h-28 w-28 items-center justify-center border border-[#172B46]/10">
                <ShieldHouse
                  size={57}
                  strokeWidth={1}
                  className="text-[#172B46]"
                />
              </div>
            </div>

            {/* <div className="absolute bottom-6 left-7 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#172B46]/45">
              Arbitragem · Moçambique
            </div> */}
            <div className="absolute right-7 top-6 h-2 w-2 bg-[#B69A62]" />
          </div>
        </div>

        {/* Certification */}
        <div className="relative hidden mt-20 overflow-hidden border border-[#172B46]/10 bg-[#F8F8F6] p-7 md:mt-24 md:p-10">

          <svg
            viewBox="0 0 500 260"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="pointer-events-none absolute -right-20 -top-24 h-[300px] w-[500px] opacity-70"
            aria-hidden="true"
          >
            <path
              d="M200 -50 L450 200 L700 -50"
              stroke="#B69A62"
              strokeOpacity="0.3"
            />
            <path
              d="M150 -50 L400 200 L650 -50"
              stroke="#172B46"
              strokeOpacity="0.08"
            />
            <path
              d="M100 -50 L350 200 L600 -50"
              stroke="#172B46"
              strokeOpacity="0.08"
            />
            <circle
              cx="400"
              cy="200"
              r="115"
              stroke="#B69A62"
              strokeOpacity="0.2"
            />
          </svg>

          <div className="relative grid gap-8 md:grid-cols-[auto_1fr] md:items-center">
            <div className="flex h-16 w-16 items-center justify-center border border-[#B69A62]/50 bg-white text-[#B69A62]">
              <ShieldCheck size={31} strokeWidth={1.3} />
            </div>

            <div className="max-w-3xl">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B69A62]">
                Qualificação profissional
              </span>

              <h3 className="mt-3 text-xl font-semibold text-[#172B46] md:text-2xl">
                Certificação como Juiz Arbitral
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                O profissional titular da certificação possui qualificação
                como Juiz Arbitral pelo Centro de Arbitragem e Mediação de
                Moçambique (CAMC), constituindo esta uma referência relevante
                na sua formação no domínio da arbitragem.
              </p>
            </div>
          </div>
        </div>

        {/* Areas of intervention */}
        <div className="hidden mt-20 md:mt-24">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B69A62]">
                Âmbito de intervenção
              </span>

              <h3 className="mt-3 text-2xl font-semibold text-[#172B46] md:text-3xl">
                Arbitragem e acompanhamento jurídico
              </h3>
            </div>

            <p className="max-w-md text-sm leading-7 text-gray-500">
              Apoio jurídico orientado pelas características de cada
              procedimento e pelo enquadramento legal aplicável.
            </p>
          </div>

          <div className="grid gap-8 border-t border-gray-200 pt-8 md:grid-cols-3 md:gap-10">
            {arbitrationServices.map((service) => {
              const Icon = service.icon;

              return (
                <article key={service.number} className="group">
                  <div className="flex items-center justify-between">
                    <Icon
                      size={25}
                      strokeWidth={1.4}
                      className="text-[#B69A62]"
                    />
                    <span className="text-xs tracking-widest text-gray-400">
                      {service.number}
                    </span>
                  </div>

                  <h4 className="mt-6 text-lg font-semibold text-[#172B46]">
                    {service.title}
                  </h4>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {service.description}
                  </p>

                  <div className="mt-7 h-px w-10 bg-[#B69A62] transition-all duration-300 group-hover:w-20" />
                </article>
              );
            })}
          </div>
        </div>

        {/* Closing CTA */}
        <div className="mt-20 hidden flex-col justify-between gap-6 border-t border-gray-200 pt-8 md:flex-row md:items-center">
          <div>
            <h3 className="text-xl font-semibold text-[#172B46]">
              Procura orientação sobre arbitragem?
            </h3>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              Entre em contacto para apresentar a sua situação.
            </p>
          </div>

          <Link
            href="/contactos"
            className="group inline-flex w-fit items-center gap-3 bg-[#172B46] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#243e60]"
          >
            Falar com o escritório
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
