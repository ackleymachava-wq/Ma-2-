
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

        <div className="lg:col-span-5">
          {/* <div className="inline-flex items-center gap-2 rounded-full border border-[#172B46] bg-[#172B46] p-4">
            <Scale strokeWidth={1.2} className="h-6 w-6 text-white" />
          </div> */}
          <div className="flex items-center gap-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#172B46] bg-[#172B46] py-8 px-4">
              <Scale strokeWidth={1.5} className="size-7 text-white" />
            </div>
            <h2
              id="about-heading"
              className="text-3xl font-semibold leading-tight text-[#172B46] md:text-4xl"
            >
              Perfil <br />Paulino Nhampule
            </h2>
          </div>

                      <CardTitle
                className="mt-8 text-xl font-semibold leading-tight text-[#172B46]"
              >
                Paulino Nhampule
              </CardTitle>


          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-8">
            <div>
              <CardDescription className="text-base leading-6 text-slate-600">
                Advogado, inscrito na Ordem dos Advogados de Moçambique desde 2013. Carteira profissional n.º 1468. Experiência profissional ligada ao setor bancário, com percurso em instituições como BCI, Absa e Banco MAIS, nas áreas jurídica, de garantias, contratos e recuperação de crédito.
              </CardDescription>
              <CardTitle
                className="mt-8 text-base font-semibold leading-tight text-[#172B46] md:text-lg"
              >
                Docência e Ordem dos Advogados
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
            </div>

            <div>
              {/* <CardDescription className="text-base leading-6 text-slate-600">
                Advogado inscrito na Ordem dos Advogados de Moçambique, carteira profissional n.º 1468. Exerce advocacia em regime individual, em Maputo. Acompanha particulares, empresas e instituições em matérias contratuais, bancárias, imobiliárias e contenciosas.
              </CardDescription> */}
              <CardTitle
                className="text-base font-semibold leading-tight text-[#172B46] md:text-lg"
              >
                Docência e Ordem dos Advogados
              </CardTitle>
              <CardDescription className="mt-3 text-base leading-6 text-slate-600">
                É docente de Direito das Tecnologias de Informação e Comunicação na Universidade Técnica de Moçambique. Para o triénio 2026–2029, exerce o cargo de Vice-Presidente Regional Sul da Comissão de Defesa e Reforço das Prerrogativas dos Advogados (CDRPA) da OAM.
              </CardDescription>
              <CardTitle
                className="mt-8 text-base font-semibold leading-tight text-[#172B46] md:text-lg"
              >
                Formação e publicações
              </CardTitle>
              <CardDescription className="mt-3 text-base leading-6 text-slate-600">
                Licenciado em Ciências Jurídicas, Económicas e Empresariais pela Universidade Técnica de Moçambique, tem formação avançada em conformidade e formação em propriedade intelectual. Em 2024 publicou o artigo «A Solicitadoria Jurídica no Ordenamento Jurídico Moçambicano».
              </CardDescription>
            </div>
          </div>

        </div>


        {/* Section header */}
        <div className="hidden grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-20">

          <div className="lg:col-span-5">
            {/* <div className="inline-flex items-center gap-2 rounded-full border border-[#B69A62]/30 bg-[#B69A62]/10 px-4 py-2">
              <Scale className="h-4 w-4 text-[#96783F]" />
              <span className="text-xs font-medium uppercase tracking-[0.15em] text-[#96783F]">
                Identidade institucional
              </span>
            </div> */}

            <div className="inline-flex items-center gap-2 rounded-full border border-[#172B46] bg-[#172B46] p-4">
              <Scale strokeWidth={1.2} className="size-10 text-white" />
            </div>


            <h2
              id="about-heading"
              className="mt-7 text-3xl font-semibold leading-tight text-[#172B46] md:text-4xl"
            >
              Perfil <br />Paulino Nhampule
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

      </div>
    </section>
  );
}
