
import {
  MonitorSmartphone,
  MessageCircleMore,
  FileBadge,
  ChartNoAxesCombined,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";

const differentials = [
  {
    number: "01",
    title: "Atendimento Digital e Presencial",
    description:
      "Disponibilizamos diferentes modalidades de atendimento, conciliando ferramentas digitais com acompanhamento presencial, de acordo com as necessidades de cada situação.",
    icon: MonitorSmartphone,
  },
  {
    number: "02",
    title: "Comunicação Clara e Orientação Prática",
    description:
      "Privilegiamos uma comunicação acessível e objectiva, procurando explicar as questões jurídicas e indicar os procedimentos e alternativas disponíveis.",
    icon: MessageCircleMore,
  },
  {
    number: "03",
    title: "Experiência em Matéria Regulada e Documental",
    description:
      "A nossa actuação abrange questões que exigem atenção ao enquadramento legal, aos requisitos regulamentares e ao rigor na preparação e análise documental.",
    icon: FileBadge,
  },
  {
    number: "04",
    title: "Acompanhamento Estratégico e Contínuo",
    description:
      "Procuramos acompanhar cada assunto de forma estruturada, considerando a sua evolução, os interesses envolvidos e as necessidades jurídicas que possam surgir.",
    icon: ChartNoAxesCombined,
  },
];

export default function DifferentialsSection() {
  return (
    <section className="bg-[#F8F8F6] py-20 md:py-28">
      <div className="w-full px-4 lg:px-10">

        {/* Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="mb-4 inline-block text-base font-medium text-[#B69A62]">
            A nossa forma de actuar
          </span>

          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#172B46] md:text-4xl">
            Forma de Atendimento
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-600">
            A qualidade dos serviços jurídicos também se reflecte na forma
            como cada assunto é tratado. Valorizamos uma abordagem assente
            na clareza, proximidade e responsabilidade profissional.
          </p>
        </div>

        {/* Differentials */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {differentials.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.number}
                className="group relative flex flex-col border border-gray-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#B69A62]/60 hover:shadow-lg hover:shadow-[#172B46]/5 md:p-8"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center bg-[#172B46]/5 text-[#172B46] transition-colors duration-300 group-hover:bg-[#172B46] group-hover:text-white">
                    <Icon size={23} strokeWidth={1.5} />
                  </div>

                  {/* <span className="text-xs font-medium tracking-wider text-[#B69A62]">
                    {item.number}
                  </span> */}
                </div>

                <h3 className="mt-8 text-lg font-semibold leading-snug text-[#172B46]">
                  {item.title}
                </h3>

                <p className="mt-4 flex-1 text-sm leading-7 text-gray-600">
                  {item.description}
                </p>

                <div className="mt-8 h-px w-full bg-gray-100 transition-colors group-hover:bg-[#B69A62]/50" />
              </article>
            );
          })}
        </div>

        {/* Closing statement */}
        <div className="mt-14 hidden flex-col justify-between gap-6 border-t border-gray-200 pt-8 md:flex-row md:items-center">
          <p className="max-w-2xl text-sm leading-7 text-gray-600">
            Cada situação merece atenção própria, análise cuidada e uma
            resposta jurídica adequada às suas circunstâncias.
          </p>

          <Link
            href="/sobre-nos"
            className="group inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#172B46] transition-colors hover:text-[#B69A62]"
          >
            Conheça melhor o escritório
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
