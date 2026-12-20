
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";

const areas = [
  {
    category: "Consulta e contencioso",
    title: "Consulta e pareceres jurídicos",
    description:
      "Interpretação de documentos, avaliação de direitos e obrigações e definição dos próximos passos. A consulta pode realizar-se presencialmente ou por videochamada. Os pareceres escritos têm âmbito previamente acordado.",
    keywords: "consulta parecer advogado direitos obrigações",
  },
  {
    category: "Consulta e contencioso",
    title: "Direito civil e contencioso",
    description:
      "Representação em acções declarativas, executivas e providências cautelares. Análise de responsabilidade contratual e extracontratual, indemnizações, incumprimento, defesa em juízo e recursos.",
    keywords: "processo tribunal conflito indemnização dívida acção",
  },
  {
    category: "Consulta e contencioso",
    title: "Direito penal",
    description:
      "Assistência a pessoas chamadas a depor, defesa de arguidos e patrocínio de ofendidos nas fases de investigação, instrução e julgamento.",
    keywords: "crime arguido ofendido investigação julgamento notificação",
  },
  {
    category: "Consulta e contencioso",
    title: "Direito do trabalho",
    description:
      "Preparação de contratos, regulamentos e procedimentos disciplinares. Assessoria em remunerações, cessação da relação de trabalho, conflitos laborais, negociação, conciliação e representação.",
    keywords: "trabalho trabalhador despedimento salário contrato disciplina",
  },
  {
    category: "Consulta e contencioso",
    title: "Família e sucessões",
    description:
      "Acompanhamento de divórcio, união de facto, adopção, tutela, responsabilidades parentais, alimentos, habilitação de herdeiros, inventários, testamentos e partilhas.",
    keywords: "família divórcio herança herdeiros sucessão testamento partilha filhos",
  },
  {
    category: "Imóveis, contratos e empresas",
    title: "Imóveis, património e DUAT",
    description:
      "Verificação de titularidade de construções e benfeitorias, registos, ónus e posse. Acompanhamento da aquisição, transmissão ou oneração de direitos admissíveis, regularização de títulos e divisão de coisa comum.",
    keywords: "casa terreno imóvel propriedade DUAT posse compra venda",
  },
  {
    category: "Imóveis, contratos e empresas",
    title: "Cadastro e condomínio",
    description:
      "Acompanhamento do cadastro, demarcação e georreferenciação por técnicos habilitados. Apoio à propriedade horizontal, administração de condomínios, assembleias, actas, quotas e conflitos.",
    keywords: "cadastro demarcação georreferenciação condomínio prédio quotas",
  },
  {
    category: "Imóveis, contratos e empresas",
    title: "Contratos e arrendamentos",
    description:
      "Redacção, revisão e negociação de contratos civis e comerciais, incluindo fornecimento, prestação de serviços, empreitada, mútuo, comodato, doação, permuta e promessa de compra e venda. Apoio em matérias de arrendamento.",
    keywords: "renda arrendamento contrato senhorio arrendatário empreitada prestação serviços",
  },
  {
    category: "Imóveis, contratos e empresas",
    title: "Sociedades e governação",
    description:
      "Constituição, alteração e dissolução de sociedades. Apoio em estatutos, acordos de sócios, sede, quotas, administradores, fusões, cisões, deliberações, actas, registos e beneficiário efectivo.",
    keywords: "empresa sociedade sócios quotas administrador constituição registo beneficiário efectivo",
  },
  {
    category: "Imóveis, contratos e empresas",
    title: "Direito tributário",
    description:
      "Assessoria em procedimentos fiscais, notificações, reclamações e impugnações. Enquadramento de benefícios fiscais, tributação de rendimentos, imposto do selo e tributação de imóveis e transmissões.",
    keywords: "imposto fiscal tributário selo rendimento benefícios fiscais",
  },
  {
    category: "Banca, crédito e conformidade",
    title: "Direito bancário e financeiro",
    description:
      "Análise de financiamentos, locação financeira, condições de desembolso, hipotecas, penhores e outras garantias. Representação em litígios entre bancos e consumidores de serviços financeiros.",
    keywords: "banco crédito financiamento hipoteca penhor garantia locação financeira",
  },
  {
    category: "Banca, crédito e conformidade",
    title: "Crédito, reestruturação e insolvência",
    description:
      "Revisão de títulos, vencimentos, garantias e comunicações ao devedor. Preparação de interpelações, negociação de planos de pagamento, cobrança, execução, reclamação e verificação de créditos.",
    keywords: "dívida dívida cobrança crédito insolvência recuperação reestruturação execução",
  },
  {
    category: "Banca, crédito e conformidade",
    title: "Direito digital e conformidade",
    description:
      "Revisão de contratos digitais, utilização de dados pessoais, documentação interna e riscos jurídicos associados à tecnologia. Apoio no controlo interno e na prevenção do branqueamento de capitais e financiamento do terrorismo.",
    keywords: "digital tecnologia dados pessoais compliance conformidade branqueamento",
  },
  {
    category: "Direitos intelectuais e resolução de conflitos",
    title: "Propriedade intelectual e industrial",
    description:
      "Apoio à protecção de marcas, sinais distintivos, logótipos e invenções, pedidos de registo, renovações, oposições, transmissões, direitos de autor e contratos de exploração.",
    keywords: "marca logótipo invenção patente direitos autor concorrência contrafacção",
  },
  {
    category: "Direitos intelectuais e resolução de conflitos",
    title: "Arbitragem, mediação e conciliação",
    description:
      "Análise de convenções de arbitragem, escolha da via de resolução de conflitos, representação de partes em procedimentos arbitrais, preparação de negociações e formalização de acordos.",
    keywords: "arbitragem árbitro mediação conciliação conflito acordo",
  },
];

const categories = [
  "Todas",
  ...Array.from(new Set(areas.map((area) => area.category))),
];

function createAnchor(title: string) {
  return title
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function AreasCatalog() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("Todas");

  const filteredAreas = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("pt");

    return areas.filter((area) => {
      const matchesCategory =
        activeCategory === "Todas" || area.category === activeCategory;

      const searchableText =
        `${area.title} ${area.description} ${area.keywords}`.toLocaleLowerCase("pt");

      return matchesCategory && searchableText.includes(normalized);
    });
  }, [query, activeCategory]);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full max-w-xl">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Pesquise por assunto, por exemplo: herança, casa ou dívida..."
            className="h-14 w-full border border-slate-200 bg-white pl-12 pr-12 text-sm text-[#172B46] outline-none transition placeholder:text-slate-400 focus:border-[#B69A62]"
            aria-label="Pesquisar áreas de actuação"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Limpar pesquisa"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#172B46]"
            >
              <X size={18} />
            </button>
          )}
        </div>

        <span className="text-sm text-slate-500">
          {filteredAreas.length} {filteredAreas.length === 1 ? "área" : "áreas"}
        </span>
      </div>

      <div className="mb-10 flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            type="button"
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`border px-4 py-3 text-xs font-semibold transition ${
              activeCategory === category
                ? "border-[#172B46] bg-[#172B46] text-white"
                : "border-slate-200 bg-white text-slate-600 hover:border-[#B69A62]"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {filteredAreas.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2">
          {filteredAreas.map((area, index) => (
            <article
            id={createAnchor(area.title)}
              key={area.title}
              className="group flex flex-col border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#B69A62] hover:shadow-xl hover:shadow-[#172B46]/5 md:p-8"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#A58A55]">
                  {area.category}
                </span>
                <span className="text-xs font-semibold text-slate-400">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="mt-6 text-xl font-semibold text-[#172B46]">
                {area.title}
              </h3>

              <p className="mt-4 flex-1 text-sm leading-7 text-slate-600">
                {area.description}
              </p>

              <Link
                href="/marcar-consulta"
                className="mt-7 inline-flex items-center gap-2 border-t border-slate-100 pt-5 text-xs font-bold uppercase tracking-wider text-[#172B46] transition group-hover:text-[#A58A55]"
              >
                Pedir consulta sobre esta área
                <ArrowUpRight size={16} />
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
          <Search size={28} className="mx-auto text-[#B69A62]" />
          <h3 className="mt-5 font-semibold text-[#172B46]">
            Não encontrámos resultados.
          </h3>
          <p className="mt-2 text-sm text-slate-500">
            Experimente outra palavra ou seleccione uma categoria diferente.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveCategory("Todas");
            }}
            className="mt-5 text-sm font-semibold text-[#A58A55] underline underline-offset-4"
          >
            Limpar filtros
          </button>
        </div>
      )}
    </div>
  );
}
