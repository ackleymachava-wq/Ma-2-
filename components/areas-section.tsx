import {
  Scale,
} from "lucide-react";
import Link from "next/link";

const areas = [
  {
    number: "01",
    title: "Direito Civil e Contencioso Geral",
    services: [
      "Patrocínio forense em todas as instâncias",
      "Cobranças judiciais e extrajudiciais",
      "Acções declarativas, executivas e cautelares",
      "Responsabilidade civil contratual e extracontratual",
    ],
  },
  {
    number: "02",
    title: "Solicitadoria Jurídica",
    services: [
      "Legalização de documentos junto de Conservatórias, Registos e Notariado",
      "Averbações e registos de bens imóveis e móveis",
      "Reconhecimento de assinaturas, certidões e procurações",
      "Trâmites legais diversos junto de repartições públicas",
    ],
  },
  {
    number: "03",
    title: "Direito da Família e Sucessões",
    services: [
      "Divórcios, regulações parentais e pensões alimentares",
      "Inventários, partilhas e testamentos",
      "União de facto, adopção e tutelas",
    ],
  },
  {
    number: "04",
    title: "Direito Comercial e Societário",
    services: [
      "Constituição de empresas e alterações estatutárias",
      "Fusões, cisões e reestruturações societárias",
      "Acordos de sócios e de investimento",
      "Recuperação de empresas e insolvência",
    ],
  },
  {
    number: "05",
    title: "Direito Bancário e Financeiro",
    services: [
      "Assessoria jurídica a instituições de crédito e financeiras",
      "Elaboração e revisão de contratos bancários (crédito, leasing, garantias)",
      "Representação em litígios bancários e de consumidores",
      "Pareceres sobre regulação financeira nacional e internacional",
    ],
  },
  {
    number: "06",
    title: "Compliance, Risco Regulatório e Controlo Interno",
    services: [
      "Diagnóstico e implementação de políticas de compliance",
      "Prevenção ao branqueamento de capitais e financiamento ao terrorismo",
      "Conformidade com regulamentos do Banco de Moçambique e reguladores sectoriais",
      "Análise de risco jurídico e reporte à gestão",
    ],
  },
  {
    number: "07",
    title: "Contratualização Corporativa e Financeira",
    services: [
      "Criação de minutas contratuais uniformizadas (modelos institucionais)",
      "Revisão de contratos de prestação de serviços, fornecimento e parceria",
      "Reforço técnico externo em processos de contratação empresarial",
      "Apoio a auditorias internas e externas",
    ],
  },
  {
    number: "08",
    title: "Apoio Jurídico Externo a Empresas e Instituições",
    services: [
      "Apoio a Departamentos Jurídicos de Bancos e Empresas",
      "Suporte à gestão de colaterais, garantias e registos",
      "Terceirização de processos legais e acompanhamento de execuções",
    ],
  },
  {
    number: "09",
    title: "Inovação Regulatória e Jurídica para Instituições",
    services: [
      "Acompanhamento em matérias de conformidade",
      "Análises periódicas de normativos legais e regulatórios",
      "Consultoria preventiva e estratégica a administradores e comités",
      "Estudo de impacto jurídico de novos produtos ou serviços",
    ],
  },
  {
    number: "10",
    title: "Propriedade Intelectual e Industrial",
    services: [
      "Registo de marcas, patentes e logótipos",
      "Oposição e defesa de direitos junto ao IPI",
      "Licenciamento e cessão de direitos",
      "Combate à concorrência desleal e contrafacção",
    ],
  },
];

export default function AreasSection() {
  return (
    <section className="relative overflow-hidden bg-[#172B46] py-24 text-white lg:py-32">
      {/* Grafismo decorativo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full border border-white/[0.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-[390px] w-[390px] rounded-full border border-white/[0.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#B69A62]/40 to-transparent"
      />

      <div className="relative w-full px-4 lg:px-10">
        {/* Cabeçalho */}
        <div className="mb-20 grid gap-10 lg:grid-cols-[1fr_0.65fr] lg:items-end">
          <div>
            <div className="mb-7 flex items-center gap-4">
              <span className="h-px w-10 bg-[#B69A62]" />
              <span className="text-base font-medium text-[#C8AD79]">
                Áreas de Actuação
              </span>
            </div>

            <h2 className="max-w-2xl text-3xl font-medium leading-tight md:text-4xl">
              <span className="block font-light text-white/55">
                Diferentes
              </span>
              {/* Conhecimento jurídico. */}
              Áreas de Actuação
            </h2>
          </div>

          <div className="max-w-md hidden lg:justify-self-end">
            <p className="text-sm leading-8 text-white/65">
              Uma abordagem jurídica orientada para responder a diferentes
              necessidades, com acompanhamento em matérias pessoais,
              profissionais, empresariais e institucionais.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <span className="h-px w-8 bg-[#B69A62]" />
              <span className="text-sm text-white/45">
                As nossas especialidades
              </span>
            </div>
          </div>
        </div>

        {/* Directório de áreas */}
        <div className="grid grid-cols-1 gap-x-16 lg:grid-cols-2">
          {areas.map((area) => (
            <article
              key={area.number}
              className="group border-t border-white/15 py-8 transition-colors duration-300 hover:border-[#B69A62]/70"
            >
              <div className="grid grid-cols-[42px_1fr] gap-4 sm:grid-cols-[52px_1fr] sm:gap-6">
                <span className="pt-1 font-mono text-xl tracking-wider text-[#B69A62]">
                  {area.number}
                </span>

                <div>
                  <h3 className="max-w-md text-xl font-medium leading-snug text-white transition-colors group-hover:text-[#D4BD91] sm:text-xl">
                    {area.title}
                  </h3>

                  <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                    {area.services.map((service) => (
                      <li
                        key={service}
                        className="flex items-start gap-3 text-sm leading-6 text-white/55"
                      >
                        <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[#B69A62]" />
                        <span>{service}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Fecho da secção */}
        <div className="mt-16 flex flex-col justify-between gap-7 border-t border-white/15 pt-9 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center border border-white/15">
              <Scale
                size={22}
                strokeWidth={1.2}
                className="text-[#C8AD79]"
              />
            </div>

            <p className="max-w-md text-sm font-normal text-white/60">
              Cada situação merece uma análise jurídica atenta às suas
              particularidades.
            </p>
          </div>

          <Link
            href="/areas-de-actuacao"
            className="group inline-flex items-center gap-3 text-[#172B46] bg-white px-7 py-4 rounded-full text-sm font-medium transition-colors hover:bg-neutral-100"
          >
            Pedir Assistência
          </Link>
        </div>
      </div>
    </section>
  );
}
