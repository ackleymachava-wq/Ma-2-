import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/pages/service-page-layout";

export default function PerfilPaulinoResumo() {
  return (
    <section className="px-6 py-24 md:px-10" id="perfil-paulino-resumo">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[0.8fr_1.2fr] md:items-center">
        <div className="relative min-h-[380px] overflow-hidden bg-[#172B46]">
          <Image src="/himself.png" alt="Paulino Nhampule" fill sizes="(max-width: 767px) 100vw, 40vw" className="object-cover" />
        </div>
        <div>
          <SectionHeading eyebrow="Perfil Paulino Nhampule" title="Paulino Nhampule" />
          <div className="space-y-5 text-base leading-8 text-slate-600">
            <p>Advogado responsável.</p>
            <p>Inscrito na Ordem dos Advogados de Moçambique (OAM) desde 2013, é titular da carteira profissional n.º 1468.</p>
            <Link href="/perfil-paulino-nhampule" className="inline-flex bg-[#172B46] px-6 py-4 text-sm font-semibold text-white">Conhecer o perfil completo</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
