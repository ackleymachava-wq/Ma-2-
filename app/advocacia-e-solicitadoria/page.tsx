import { Scale } from "lucide-react";
import Link from "next/link";
import { ServicePageLayout, SectionHeading } from "@/components/pages/service-page-layout";

export const metadata = { title: "Advocacia e Solicitadoria Jurídica | NHAMPULE", description: "Advocacia e Solicitadoria Jurídica." };

export default function Page({ sectionMode = false }: { sectionMode?: boolean }) {
  return <ServicePageLayout compact={sectionMode} headingLevel={sectionMode ? "h2" : "h1"} eyebrow="Advocacia e Solicitadoria" title="Advocacia e Solicitadoria Jurídica" description="" icon={<Scale size={54} strokeWidth={1} />} showSectionLogo>
    <section className="px-6 py-24 md:px-10"><div className="mx-auto max-w-7xl">
      <SectionHeading eyebrow="" title="Como se complementam?" /><p className="mb-8 max-w-4xl text-base leading-8 text-slate-600">Na NHAMPULE, a solicitadoria jurídica é a vertente da advocacia em que damos seguimento à orientação prestada ao cliente. Preparamos documentos, apresentamos requerimentos e acompanhamos os pedidos junto das entidades competentes.</p>
      <p className="mb-8 max-w-4xl text-base leading-8 text-slate-600">Quando nos pede que tratemos de um registo, por exemplo, começamos por identificar o direito que pretende assegurar. É isso que nos permite determinar que acto deve ser praticado e que documentos são necessários.</p>
      <div className="grid gap-5 md:grid-cols-2">
        <article className="border border-slate-200 bg-white p-8"><h3 className="text-xl font-semibold text-[#172B46]">O que faz o advogado?</h3><p className="mt-4 text-sm leading-7 text-slate-600">Analisamos os factos e os documentos, explicamos as opções e aconselhamos o cliente sobre o caminho a seguir. Quando é necessário intervir em seu nome, negociamos, acompanhamos procedimentos administrativos ou exercemos o patrocínio em tribunal, dentro dos poderes que nos forem conferidos.</p></article>
        <article className="border border-slate-200 bg-white p-8"><h3 className="text-xl font-semibold text-[#172B46]">Como funciona uma diligência?</h3><p className="mt-4 text-sm leading-7 text-slate-600">Na compra de um apartamento, verificamos a legitimidade do vendedor e os encargos inscritos sobre o imóvel. Preparamos os elementos para a escritura, acompanhamos o acto no cartório e apresentamos o pedido de registo na conservatória.</p><p className="mt-4 text-sm leading-7 text-slate-600">Se a conservatória pedir uma correcção, explicamos o que falta. Concluído o registo, conferimos a inscrição e entregamos ao cliente o respectivo comprovativo.</p></article>
      </div>
      <div className="mt-10 border-t border-slate-200 pt-10"><SectionHeading eyebrow="" title="Consulta ou diligência?"/><p className="max-w-4xl text-base leading-8 text-slate-600">Se precisa de decidir como agir, peça uma consulta. Se já sabe que documento ou acto pretende obter, indique a diligência e a entidade a que se destina.</p><div className="mt-8 flex flex-wrap gap-3"><Link href="/marcar-consulta" className="bg-[#172B46] px-6 py-4 text-sm font-semibold text-white">Marcar consulta</Link><Link href="/pedido-de-diligencia" className="border border-[#172B46] px-6 py-4 text-sm font-semibold text-[#172B46]">Pedir diligência</Link></div></div>
    </div></section>
  </ServicePageLayout>;
}
