
import Link from "next/link";
import {
  ArrowRight,
  Scale,
  ShieldCheck,
  Target,
  BriefcaseBusiness,
  Landmark,
} from "lucide-react";
import { CardDescription, CardTitle } from "./ui/card";

const principles = [
  {
    icon: Scale,
    title: "Rigor técnico",
    description:
      "Análise cuidada de cada situação, com atenção ao enquadramento jurídico e às particularidades de cada caso.",
  },
  {
    icon: ShieldCheck,
    title: "Ética profissional",
    description:
      "Actuação orientada pela integridade, confidencialidade, responsabilidade e respeito pelos princípios profissionais.",
  },
  {
    icon: Target,
    title: "Visão estratégica",
    description:
      "Soluções jurídicas pensadas para responder às necessidades actuais e antecipar desafios futuros.",
  },
];

const practiceAreas = [
  "Advocacia e Contencioso",
  "Solicitadoria Jurídica",
  "Assessoria Regulatória",
  "Contratos e Compliance",
  "Arbitragem e Resolução de Litígios",
  "Propriedade Industrial",
];

export function AboutSection() {
  return (
    <section
      id="perfil"
      aria-labelledby="about-heading"
      className="overflow-hidden bg-white py-20 md:py-28"
    >
      <div className="w-full px-4 lg:px-10">

        {/* Section header */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-20">

          <div className="lg:col-span-5">
            {/* <div className="inline-flex items-center gap-2 rounded-full border border-[#B69A62]/30 bg-[#B69A62]/10 px-4 py-2">
              <Scale className="h-4 w-4 text-[#96783F]" />
              <span className="text-xs font-medium uppercase tracking-[0.15em] text-[#96783F]">
                Identidade institucional
              </span>
            </div> */}

            <div className="inline-flex items-center gap-2 rounded-full border border-[#172B46] bg-[#172B46] p-4">
              <Scale strokeWidth={1.2} className="h-6 w-6 text-white" />
            </div>


            <h2
              id="about-heading"
              className="mt-7 text-3xl font-semibold leading-tight text-[#172B46] md:text-4xl"
            >
              Perfil <br />do Advogado
              {/* <span className="mt-2 block font-normal text-[#B69A62]">
                Compromisso com o Direito.
              </span> */}
            </h2>

            <CardDescription className="mt-3 text-base leading-6 text-slate-600">
              Advogado inscrito na Ordem dos Advogados de Moçambique, carteira profissional n.º 1468. Exerce advocacia em regime individual, em Maputo. Acompanha particulares, empresas e instituições em matérias contratuais, bancárias, imobiliárias e contenciosas.
            </CardDescription>

            <CardTitle
              className="mt-7 text-sm font-semibold leading-tight text-[#172B46] md:text-xl"
            >
              Da banca à prática do escritório
            </CardTitle>

            <CardDescription className="mt-3 text-base leading-6 text-slate-600">
              Iniciou o percurso na banca em 2010, no Banco Comercial e de Investimentos. Trabalhou na contratação de financiamentos e garantias e, depois, no contencioso e na recuperação de crédito. Essa experiência acompanha o seu trabalho actual sempre que um contrato, um registo ou um prazo condiciona o exercício de um direito.
            </CardDescription>

            <CardDescription className="mt-3 text-base leading-6 text-slate-600">
              Entre Abril de 2014 e Janeiro de 2023, dirigiu a área de Perfeição de Colaterais do segmento de banca de empresas e investimento do Absa Bank Moçambique. Acompanhou a validação, constituição, registo e custódia de garantias, incluindo hipotecas e penhores.
            </CardDescription>

            <CardDescription className="mt-3 text-base leading-6 text-slate-600">
              De 2023 a 2026, no Banco MAIS, exerceu funções de direcção jurídica e de conformidade. Assessorou os órgãos sociais, acompanhou matérias regulatórias e participou na transformação jurídico-societária da instituição.
            </CardDescription>

            {/* <Link
              href="/sobre-nos"
              className="group mt-8 inline-flex items-center gap-3 text-sm font-semibold text-[#172B46] transition-colors hover:text-[#96783F]"
            >
              Conheça melhor o escritório
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link> */}
          </div>

          {/* Institutional highlight */}
          <div className="relative lg:col-span-7">
            <div className="relative flex min-h-105 flex-col justify-between overflow-hidden rounded-none bg-[#172B46] p-8 md:min-h-[480px] md:p-12">

              <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />
              <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full border border-[#B69A62]/20" />

              <div className="relative z-10">
                {/* <p className="text-base font-medium text-[#C6A96C]">
                  A nossa actuação
                </p> */}

                <h3 className="mt-7 max-w-xl text-3xl font-medium leading-snug text-white md:text-4xl">
                  Da banca à prática do escritório
                </h3>

                <p className="mt-6 max-w-lg text-base leading-7 text-slate-300">
                  Iniciou o percurso na banca em 2010, no Banco Comercial e de Investimentos. Trabalhou na contratação de financiamentos e garantias e, depois, no contencioso e na recuperação de crédito. Essa experiência acompanha o seu trabalho actual sempre que um contrato, um registo ou um prazo condiciona o exercício de um direito.
                </p>
              </div>

              <div className="relative z-10 mt-12 grid grid-cols-1 gap-5 border-t border-white/15 pt-7 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <BriefcaseBusiness strokeWidth={0.9} className="mt-1 size-5 shrink-0 text-[#C6A96C]" />
                  <div>
                    <p className="text-sm text-white">
                      Particulares e empresas
                    </p>
                    <p className="mt-2 text-sm leading-snug text-slate-400">
                      Assistência jurídica ajustada a diferentes
                      necessidades.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Landmark strokeWidth={0.9} className="mt-1 size-5 shrink-0 text-[#C6A96C]" />
                  <div>
                    <p className="text-sm text-white">
                      Contexto moçambicano
                    </p>
                    <p className="mt-2 text-sm leading-snug text-slate-400">
                      Conhecimento do enquadramento jurídico nacional.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Institutional principles */}
        <div className="mt-24 border-t border-slate-200 pt-12">
          <div className="mb-10 max-w-xl">
            <p className="text-base font-medium text-[#96783F]">
              Os nossos princípios
            </p>

            <h3 className="mt-3 text-2xl font-semibold text-[#172B46] md:text-3xl">
              Os fundamentos da nossa actuação
            </h3>

            <p className="mt-3 text-base leading-7 text-slate-600">
              Princípios que orientam a forma como analisamos,
              acompanhamos e respondemos a cada questão jurídica.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {principles.map((principle, index) => {
              const Icon = principle.icon;

              return (
                <div
                  key={principle.title}
                  className="group border-t border-[#172B46]/15 pt-7"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#172B46]/5 transition-colors group-hover:bg-[#B69A62]/15">
                    <Icon strokeWidth={1.2} className="h-8 w-8 text-[#96783F]" />
                  </div>

                  {/* <p className="mt-6 text-base font-medium text-[#B69A62]">
                    0{index + 1}
                  </p> */}

                  <h4 className="mt-6 text-lg font-semibold text-[#172B46]">
                    {principle.title}
                  </h4>

                  <p className="mt-3 max-w-sm text-sm leading-7 text-slate-600">
                    {principle.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Practice areas */}
        <div className="mt-24 hidden grid-cols-1 gap-10 rounded-2xl border border-slate-200 bg-[#F8F8F6] p-8 md:grid-cols-12 md:p-12">
          <div className="md:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#96783F]">
              Âmbito de intervenção
            </p>

            <h3 className="mt-4 text-2xl font-semibold leading-snug text-[#172B46] md:text-3xl">
              Diferentes áreas jurídicas.
              <br />
              Uma abordagem integrada.
            </h3>

            <p className="mt-4 text-sm leading-7 text-slate-600">
              A nossa intervenção abrange diferentes domínios do
              Direito, permitindo responder a questões jurídicas
              de natureza pessoal, administrativa, comercial
              e regulatória.
            </p>

            <Link
              href="/areas-de-actuacao"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#172B46] hover:text-[#96783F]"
            >
              Explorar áreas de actuação
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 content-center gap-3 sm:grid-cols-2 md:col-span-7">
            {practiceAreas.map((area) => (
              <div
                key={area}
                className="flex items-center gap-3 border-b border-slate-200 py-4"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B69A62]" />
                <span className="text-sm font-medium text-[#172B46]">
                  {area}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
