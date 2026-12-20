
import Link from "next/link";
import {
    ArrowUpRight,
    FileCheck2,
    FileText,
    Landmark,
    ShieldCheck,
} from "lucide-react";

const services = [
    {
        icon: FileText,
        title: "Formalização de actos",
        description:
            "Preparação, organização e formalização de actos e documentos jurídicos.",
    },
    {
        icon: Landmark,
        title: "Processos registrais e administrativos",
        description:
            "Acompanhamento de procedimentos junto de entidades públicas e instituições.",
    },
    {
        icon: ShieldCheck,
        title: "Segurança documental",
        description:
            "Atenção à conformidade, autenticidade e correcta instrução documental.",
    },
];

export default function SolicitoriaSection() {
    return (
        <section className="relative overflow-hidden bg-white py-20 lg:py-28">
            <div className="w-full px-4 lg:px-10">
                <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
                    {/* Conteúdo principal */}
                    <div className="relative">
                        <div className="mb-6 flex items-center gap-3">
                            <span className="h-px w-10 bg-[#B69A62]" />
                            <span className="text-base font-medium text-[#B69A62]">
                                Solicitadoria Jurídica
                            </span>
                        </div>

                        <h2 className="max-w-xl text-3xl font-semibold leading-[1.2] tracking-tight text-[#172B46] md:text-4xl">
                            Solicitadoria Jurídica 
                            <span className="inline-flex font-light text-slate-600">
                             com rigor, celeridade e segurança.
                            </span>
                        </h2>

                        <p className="mt-6 max-w-xl text-base leading-7 text-slate-600">
                            Apoio jurídico e documental a particulares, empresas e instituições, incluindo os
                            departamentos de Operações, Administração, Secretariado, Recursos Humanos e Financeiro.
                        </p>

                        <p className="mt-2 max-w-xl text-base leading-7 text-slate-600">
                            Preparação e acompanhamento de pedidos de certidões, registos, licenciamentos e
                            regularizações; elaboração de procurações e outros documentos; organização de obrigações
                            societárias e acompanhamento de diligências perante as entidades competentes.
                        </p>

                        <div className="mt-8">
                            <Link
                                href="#contacto"
                                className="group inline-flex items-center gap-3 bg-[#172B46] px-7 py-4 rounded-full text-sm font-medium text-white transition-colors hover:bg-[#243D5D]"
                            >
                                Agendar Consulta
                                {/* <ArrowUpRight
                                    size={17}
                                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                /> */}
                            </Link>
                        </div>

                        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-gray-200 pt-6">
                            <span className="text-sm text-gray-500">
                                Para particulares
                            </span>
                            <span className="h-1 w-1 rounded-full bg-[#B69A62]" />
                            <span className="text-sm text-gray-500">
                                Para empresas
                            </span>
                            <span className="h-1 w-1 rounded-full bg-[#B69A62]" />
                            <span className="text-sm text-gray-500">
                                Para instituições
                            </span>
                        </div>
                    </div>

                    {/* Painel visual */}
                    <div className="relative">
                        <div className="relative overflow-hidden bg-[#F8F8F6] px-7 py-10 sm:px-10 sm:py-12">
                            {/* Grafismo geométrico */}
                            <svg
                                className="pointer-events-none absolute right-0 top-0 h-64 w-64 text-[#B69A62] opacity-20"
                                viewBox="0 0 260 260"
                                fill="none"
                                aria-hidden="true"
                            >
                                <circle cx="260" cy="0" r="95" stroke="currentColor" />
                                <circle cx="260" cy="0" r="135" stroke="currentColor" />
                                <circle cx="260" cy="0" r="175" stroke="currentColor" />
                                <path d="M85 0L260 175M125 0L260 135M165 0L260 95" stroke="currentColor" />
                                <path d="M260 0V260M0 0H260" stroke="currentColor" />
                            </svg>

                            <div className="relative">
                                <div className="mb-10 flex h-16 w-16 items-center justify-center border border-[#B69A62]/40 bg-white">
                                    <FileCheck2
                                        size={30}
                                        strokeWidth={0.9}
                                        className="text-[#172B46]"
                                    />
                                </div>

                                <p className="mb-3 text-base font-medium text-[#B69A62]">
                                    A nossa intervenção
                                </p>

                                <h3 className="max-w-sm text-3xl font-semibold leading-snug text-[#172B46]">
                                    Segurança jurídica em cada procedimento.
                                </h3>

                                <p className="mt-4 max-w-md text-base leading-7 text-gray-500">
                                    Acompanhamento em cada etapa com atenção aos requisitos legais,
                                    aos documentos necessários e aos procedimentos aplicáveis.
                                </p>

                                <div className="mt-9 hidden space-y-0">
                                    {services.map((service, index) => {
                                        const Icon = service.icon;

                                        return (
                                            <div
                                                key={service.title}
                                                className="flex gap-5 border-t border-gray-200 py-5"
                                            >
                                                <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center bg-white">
                                                    <Icon
                                                        size={19}
                                                        strokeWidth={1.5}
                                                        className="text-[#172B46]"
                                                    />
                                                </div>

                                                <div>
                                                    <h4 className="text-sm font-semibold text-[#172B46]">
                                                        {service.title}
                                                    </h4>
                                                    <p className="mt-1 text-sm leading-6 text-gray-500">
                                                        {service.description}
                                                    </p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* Elemento decorativo exterior */}
                        <div
                            className="absolute -bottom-3 -right-3 -z-10 h-28 w-28 border-b border-r border-[#B69A62]/50"
                            aria-hidden="true"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
