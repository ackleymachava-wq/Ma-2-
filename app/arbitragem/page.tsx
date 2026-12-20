
import {
  Gavel,
  Handshake,
  Scale,
  FileCheck2,
  ShieldCheck,
  MessagesSquare,
} from "lucide-react";

import {
  ServicePageLayout,
  SectionHeading,
  ServiceCard,
} from "@/components/pages/service-page-layout";

export default function ArbitragemPage() {
  return (
    <ServicePageLayout showSectionLogo
      eyebrow="Resolução de conflitos"
      title="Arbitragem, mediação"
      highlight="e conciliação."
      description="Análise das alternativas de resolução de conflitos, representação de partes em procedimentos arbitrais e apoio na preparação de negociações e acordos."
      icon={<Gavel size={54} strokeWidth={1} />}
    >
      <section className="px-6 py-24 md:px-10">
        <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Resolução alternativa de litígios"
              title="Identificar a via adequada para cada conflito."
            />
          </div>

          <div className="space-y-5 text-base leading-8 text-slate-600">
            <p>
              Nem todos os conflitos têm de seguir o mesmo percurso. A
              natureza da relação jurídica, os termos contratuais e as
              circunstâncias do caso são elementos importantes para
              identificar a forma de resolução adequada.
            </p>
            <p>
              O escritório analisa convenções de arbitragem, avalia as vias
              disponíveis e presta representação jurídica a partes em
              procedimentos arbitrais.
            </p>
            <p>
              Quando se justifique, também acompanha a preparação de
              negociações e a formalização dos acordos alcançados.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Modalidades de resolução"
            title="Diferentes mecanismos, diferentes enquadramentos."
            description="A escolha do mecanismo depende da matéria, da vontade das partes e dos requisitos legais e contratuais aplicáveis."
          />

          <div className="grid gap-5 md:grid-cols-3">
            <ServiceCard
              number="01"
              title="Arbitragem"
              description="Análise da convenção de arbitragem e representação jurídica de partes em procedimentos arbitrais."
            />
            <ServiceCard
              number="02"
              title="Mediação"
              description="Apoio jurídico na preparação e participação em processos de negociação assistida, quando aplicáveis."
            />
            <ServiceCard
              number="03"
              title="Conciliação"
              description="Acompanhamento da procura de soluções consensuais e formalização dos acordos alcançados."
            />
          </div>
        </div>
      </section>

      <section className="px-6 py-24 md:px-10">
        <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="A nossa intervenção"
              title="Acompanhamento jurídico ao longo do procedimento."
              description="A intervenção é definida em função da questão apresentada e da fase em que se encontra o conflito."
            />

            <div className="space-y-7">
              {[
                {
                  icon: FileCheck2,
                  title: "Análise da convenção",
                  text: "Verificação das cláusulas de resolução de conflitos e das condições de recurso à arbitragem.",
                },
                {
                  icon: Scale,
                  title: "Escolha da via adequada",
                  text: "Análise das alternativas disponíveis à luz da natureza do litígio e do enquadramento jurídico.",
                },
                {
                  icon: ShieldCheck,
                  title: "Representação das partes",
                  text: "Preparação e acompanhamento da posição jurídica da parte no procedimento arbitral.",
                },
                {
                  icon: Handshake,
                  title: "Negociação e acordos",
                  text: "Apoio na preparação das negociações e formalização dos acordos alcançados.",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex gap-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#B69A62]/50 text-[#B69A62]">
                      <Icon size={23} strokeWidth={1.3} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#172B46]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-slate-600">
                        {item.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative flex min-h-[420px] flex-col justify-between overflow-hidden bg-[#172B46] p-9 text-white md:p-12">
            <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full border border-[#B69A62]/30" />
            <div className="absolute -right-6 -top-6 h-52 w-52 rounded-full border border-white/10" />

            <div className="relative">
              <MessagesSquare
                size={42}
                strokeWidth={1}
                className="text-[#C7AD78]"
              />
              <span className="mt-8 block text-xs font-semibold uppercase tracking-[0.2em] text-[#C7AD78]">
                Análise jurídica
              </span>
              <h3 className="mt-4 text-3xl font-light leading-tight">
                Cada conflito exige uma avaliação própria.
              </h3>
            </div>

            <p className="relative mt-12 text-sm leading-8 text-white/70">
              A possibilidade de intervenção de um terceiro independente,
              incluindo eventual designação para funções arbitrais, exige
              avaliação específica da imparcialidade, independência e
              existência de eventuais conflitos de interesses.
            </p>
          </div>
        </div>
      </section>

      <section className="hidden bg-[#F0F0ED] px-6 py-20 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#A58A55]">
              Informação importante
            </span>
            <h2 className="mt-4 text-3xl font-light leading-tight text-[#172B46]">
              A representação jurídica e as funções de árbitro são
              intervenções distintas.
            </h2>
            <p className="mt-5 text-sm leading-7 text-slate-600">
              A representação de uma parte num litígio não se confunde com
              o exercício de funções de árbitro ou de outro terceiro
              independente. Qualquer eventual designação para estas funções
              está sujeita à avaliação dos requisitos de imparcialidade e
              de conflitos de interesses.
            </p>
          </div>
        </div>
      </section>
    </ServicePageLayout>
  );
}
