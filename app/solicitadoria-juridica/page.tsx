
import {
  FileText,
  Building2,
  ClipboardList,
  BriefcaseBusiness,
} from "lucide-react";
import {
  ServicePageLayout,
  SectionHeading,
  ServiceCard,
  CheckItem,
} from "@/components/pages/service-page-layout";

export default function SolicitadoriaJuridicaPage() {
  return (
    <ServicePageLayout showSectionLogo
      eyebrow="Acompanhamento jurídico e documental"
      title="Solicitadoria"
      highlight="Jurídica."
      description="Apoio na preparação, organização e acompanhamento de assuntos jurídicos e documentais, com atenção aos procedimentos e às necessidades de cada cliente."
      icon={<FileText size={54} strokeWidth={1} />}
    >
      <section className="px-6 py-24 md:px-10">
        <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="O serviço"
              title="Apoio jurídico para tratar de cada detalhe."
            />
          </div>
          <div className="space-y-5 text-base leading-8 text-slate-600">
            <p>
              A solicitadoria jurídica compreende um conjunto de serviços
              de apoio na preparação, análise e acompanhamento de assuntos
              jurídicos e documentais.
            </p>
            <p>
              O serviço procura facilitar a gestão de procedimentos,
              assegurar a organização da documentação e orientar o cliente
              quanto aos passos necessários em cada situação.
            </p>
            <p>
              Cada pedido é apreciado de acordo com a sua natureza,
              complexidade e enquadramento legal, garantindo uma abordagem
              adequada às necessidades apresentadas.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Âmbito dos serviços"
            title="Em que podemos prestar apoio?"
            description="A assistência é definida em função da natureza do assunto e dos procedimentos legalmente aplicáveis."
          />

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <ServiceCard
              number="01"
              title="Documentação jurídica"
              description="Preparação, organização e análise de documentos e instrumentos jurídicos."
            />
            <ServiceCard
              number="02"
              title="Contratos"
              description="Apoio na elaboração, revisão e análise de contratos e outros documentos negociais."
            />
            <ServiceCard
              number="03"
              title="Procedimentos administrativos"
              description="Orientação e acompanhamento de procedimentos junto de entidades públicas e privadas."
            />
            <ServiceCard
              number="04"
              title="Assuntos imobiliários"
              description="Apoio documental em matérias relacionadas com imóveis e respectivas transacções."
            />
            <ServiceCard
              number="05"
              title="Empresas e sociedades"
              description="Apoio na organização e regularização documental de assuntos empresariais."
            />
            <ServiceCard
              number="06"
              title="Requerimentos e declarações"
              description="Preparação de requerimentos, declarações e outros documentos de natureza jurídica."
            />
          </div>
        </div>
      </section>

      <section className="px-6 py-24 md:px-10">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div className="relative flex min-h-[360px] flex-col justify-center overflow-hidden bg-[#172B46] p-10 text-white md:p-14">
            <div className="absolute -bottom-24 -right-20 h-72 w-72 rounded-full border border-[#B69A62]/30" />
            <div className="relative">
              <ClipboardList
                size={44}
                className="text-[#C7AD78]"
                strokeWidth={1}
              />
              <h3 className="mt-8 max-w-md text-3xl font-light leading-tight">
                Organização e acompanhamento em cada procedimento.
              </h3>
              <p className="mt-5 max-w-md text-sm leading-7 text-white/65">
                Uma comunicação clara permite ao cliente compreender a
                documentação necessária e os passos a seguir.
              </p>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="Acompanhamento"
              title="Um processo claro, desde o primeiro contacto."
              description="O atendimento é orientado por etapas, para que cada assunto seja analisado e acompanhado de forma organizada."
            />

            <ol className="space-y-7">
              {[
                ["01", "Contacto inicial", "Conhecimento da questão e das necessidades apresentadas."],
                ["02", "Análise", "Avaliação da documentação e do enquadramento jurídico."],
                ["03", "Orientação", "Identificação dos procedimentos e documentos necessários."],
                ["04", "Acompanhamento", "Seguimento do assunto dentro do âmbito acordado."],
              ].map(([number, title, description]) => (
                <li key={number} className="flex gap-5">
                  <span className="text-sm font-semibold text-[#B69A62]">
                    {number}
                  </span>
                  <div>
                    <h3 className="font-semibold text-[#172B46]">{title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-[#F0F0ED] px-6 py-20 md:px-10">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
          <div>
            <Building2 size={30} className="text-[#B69A62]" />
            <h3 className="mt-5 text-lg font-semibold">Empresas</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Apoio documental e jurídico em assuntos relacionados com a
              actividade empresarial.
            </p>
          </div>
          <div>
            <BriefcaseBusiness size={30} className="text-[#B69A62]" />
            <h3 className="mt-5 text-lg font-semibold">Profissionais</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Assistência na organização de documentação e procedimentos
              ligados à actividade profissional.
            </p>
          </div>
          <div>
            <FileText size={30} className="text-[#B69A62]" />
            <h3 className="mt-5 text-lg font-semibold">Particulares</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Orientação e apoio na preparação de documentos e tratamento
              de assuntos jurídicos.
            </p>
          </div>
        </div>
      </section>
    </ServicePageLayout>
  );
}
