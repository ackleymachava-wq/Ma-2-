
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Scale } from "lucide-react";

export type LegalSection = {
    id: string;
    title: string;
    content: React.ReactNode;
};

type LegalPageProps = {
    title: string;
    subtitle: string;
    updatedAt: string;
    sections: LegalSection[];
};

const legalLinks = [
    { label: "Política de Privacidade", href: "/politica-de-privacidade" },
    { label: "Aviso Legal", href: "/aviso-legal" },
    { label: "Termos e Condições", href: "/termos-e-condicoes" },
    { label: "Política de Cookies", href: "/politica-de-cookies" },
];

export function LegalPage({
    title,
    subtitle,
    updatedAt,
    sections,
}: LegalPageProps) {
    return (
        <main className="min-h-screen bg-[#F8F8F6] text-[#172B46]">
            {/* Cabeçalho da página */}
            <section className="relative overflow-hidden border-b border-[#172B46]/10 bg-white">
                <div className="pointer-events-none absolute -right-24 -top-28 h-96 w-96 rounded-full border border-[#B69A62]/20" />
                <div className="pointer-events-none absolute -right-12 -top-16 h-72 w-72 rounded-full border border-[#B69A62]/20" />

                <div className="relative w-full mx-auto max-w-5xl px-4 pb-16 pt-16 md:pb-20">
                    {/* <Link
                        href="/"
                        className="mb-10 inline-flex items-center gap-2 text-sm text-[#172B46]/60 transition-colors hover:text-[#B69A62]"
                    >
                        <ArrowLeft size={15} />
                        Voltar à página inicial
                    </Link> */}

                    {/* <div className="mb-6 flex items-center gap-3">
                        <span className="h-px w-9 bg-[#B69A62]" />
                        <span className="text-sm font-normal text-[#9A7B45]">
                            Informação institucional
                        </span>
                    </div> */}

                    <div className="max-w-3xl">
                        <h1 className="text-4xl font-medium leading-tight tracking-tight md:text-5xl">
                            {title}
                        </h1>
                        <p className="mt-6 max-w-2xl text-sm font-light leading-8 text-[#172B46]/65 md:text-base">
                            {subtitle}
                        </p>
                    </div>

                    <div className="mt-9 flex flex-wrap items-center gap-3 text-sm text-[#172B46]/50">
                        <Scale size={16} className="text-[#B69A62]" />
                        <span>Nhampule Advocacia</span>
                        <span className="text-[#B69A62]">/</span>
                        <span>Actualizado em {updatedAt}</span>
                    </div>
                </div>
            </section>

            {/* Conteúdo jurídico */}
            <section className="w-full mx-auto max-w-5xl grid gap-12 px-4 py-14 md:py-20 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-20">
                <aside className="h-fit lg:sticky lg:top-28">
                    <p className="mb-5 text-sm font-normal uppercase text-[#9A7B45]">
                        Documentação jurídica
                    </p>

                    <nav className="space-y-1">
                        {legalLinks.map((item) => {
                            const active = item.label === title;

                            return (
                                <span
                                    key={item.href}
                                    className={`group flex items-center justify-between border-l-2 px-4 py-3 text-sm ${active
                                            ? "border-[#B69A62] bg-white font-normal text-[#172B46]"
                                            : "border-transparent text-[#172B46]/55"
                                        }`}
                                >
                                    {item.label}
                                </span>
                            );
                        })}
                    </nav>


                    <div className="mt-9 border-t border-[#172B46]/10 pt-7">
                        <p className="mb-4 text-sm font-normal uppercase text-[#9A7B45]">
                            Nesta página
                        </p>

                        <nav className="space-y-3">
                            {sections.map((section, index) => (
                                <a
                                    key={section.id}
                                    href={`#${section.id}`}
                                    className="flex items-start gap-3 text-sm text-[#172B46]/55 transition-colors hover:text-[#9A7B45]"
                                >
                                    <span className="text-xs text-[#B69A62]">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                    {section.title}
                                </a>
                            ))}
                        </nav>
                    </div>


                    <div className="mt-10 border-t border-[#172B46]/10 pt-6">
                        <p className="text-sm leading-6 text-[#172B46]/60">
                            Para esclarecimentos adicionais sobre estes documentos, entre em
                            contacto com a Nhampule Advocacia & Solicitadoria Jurídica.
                        </p>
                        <Link
                            href="/contacto"
                            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#172B46] transition-colors hover:text-[#9A7B45]"
                        >
                            Pedir Assistência
                            <ArrowUpRight size={15} />
                        </Link>
                    </div>
                </aside>

                <article className="min-w-0">
                    <div className="mb-10 border-b border-[#172B46]/10 pb-8">
                        <p className="text-sm max-w-xl leading-7 text-[#172B46]/65">
                            O presente documento estabelece as informações e condições
                            aplicáveis à utilização deste website. Recomendamos a sua leitura
                            integral.
                        </p>
                    </div>

                    <div className="space-y-12">
                        {sections.map((section, index) => (
                            <section
                                key={section.id}
                                id={section.id}
                                className="scroll-mt-28"
                            >
                                <div className="mb-4 flex items-start gap-4">
                                    <span className="pt-1 text-sm text-[#B69A62]">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                    <h2 className="text-xl font-medium leading-snug md:text-2xl">
                                        {section.title}
                                    </h2>
                                </div>

                                <div className="space-y-4 pl-8 text-[15px] leading-8 text-[#172B46]/70 [&_a]:text-[#9A7B45] [&_a]:underline [&_a]:underline-offset-4 [&_li]:ml-5 [&_li]:list-disc [&_strong]:font-semibold [&_strong]:text-[#172B46]">
                                    {section.content}
                                </div>
                            </section>
                        ))}
                    </div>

                    <div className="mt-16 border-t border-[#172B46]/10 pt-8">
                        <p className="text-sm leading-7 text-[#172B46]/55">
                            A Nhampule Advocacia & Solicitadoria Jurídica poderá actualizar este documento sempre que
                            se justifique, designadamente em resultado de alterações legais,
                            regulamentares ou operacionais. A versão publicada nesta página
                            corresponde à versão actualmente disponibilizada.
                        </p>
                    </div>
                </article>
            </section>
        </main>
    );
}
