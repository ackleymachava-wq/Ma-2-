
import Link from "next/link";
import type { ReactNode } from "react";
import {
    ArrowUpRight,
    CheckCircle2,
    Scale,
} from "lucide-react";

type ServicePageLayoutProps = {
    eyebrow: string;
    title: string;
    highlight?: string;
    sectionMode?: boolean;
    description: string;
    icon?: ReactNode;
    primaryLabel?: string;
    primaryHref?: string;
    showSectionLogo?: boolean;
    showHeroActions?: boolean;
    compact?: boolean;
    headingLevel?: "h1" | "h2";
    children: ReactNode;
};

export function ServicePageLayout({
    eyebrow,
    title,
    highlight,
    sectionMode = false,
    description,
    icon,
    primaryLabel = "Marcar consulta",
    primaryHref = "/marcar-consulta",
    showSectionLogo = false,
    showHeroActions = true,
    compact = false,
    headingLevel = "h1",
    children,
}: ServicePageLayoutProps) {
    return (
        <main className={`${sectionMode ? "" : "min-h-screen"} bg-[#F8F8F6] text-[#172B46]`}>
            {/* Hero */}
            <section className="relative isolate overflow-hidden bg-[#172B46] text-white">
                <div className="pointer-events-none absolute -right-32 -top-32 z-0 h-[520px] w-[520px] rounded-full border border-white/10" />
                <div className="pointer-events-none absolute -right-16 -top-16 z-0 h-[390px] w-[390px] rounded-full border border-[#B69A62]/30" />
                <div className="pointer-events-none absolute -bottom-48 left-1/3 z-0 h-[420px] w-[420px] rounded-full border border-white/10" />

                <div className={`relative z-10 mx-auto grid max-w-7xl gap-12 px-6 ${compact ? "pb-12 pt-10 md:pb-16 md:pt-14" : "pb-24 pt-20 md:pb-32 md:pt-28"} md:grid-cols-[1.2fr_0.8fr] md:items-center md:px-10`}>
                    <div>
                        <div className="mb-7 flex items-center gap-3">
                            <span className="h-px w-10 bg-[#B69A62]" />
                            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D6C29B]">
                                {eyebrow}
                            </span>
                        </div>

                        {headingLevel === "h2" ? (
                            <h2 className="max-w-3xl text-4xl font-light leading-[1.15] tracking-tight md:text-6xl">
                                {title} {" "}
                                <span className="font-semibold text-[#C7AD78]">{highlight}</span>
                            </h2>
                        ) : (
                            <h1 className="max-w-3xl text-4xl font-light leading-[1.15] tracking-tight md:text-6xl">
                            {title}{" "}
                            <span className="font-semibold text-[#C7AD78]">
                                {highlight}
                            </span>
                        </h1>
                        )}

                        <p className="mt-7 max-w-2xl text-base leading-8 text-white/70 md:text-lg">
                            {description}
                        </p>

                        {showHeroActions && (
                            <div className="hero-actions mt-9 flex flex-wrap gap-3">
                                <Link
                                    href={primaryHref}
                                    className="inline-flex items-center gap-3 bg-[#B69A62] px-6 py-4 text-sm font-semibold text-[#172B46] transition hover:bg-white"
                                >
                                    {primaryLabel}
                                    <ArrowUpRight size={17} />
                                </Link>

                                <Link
                                    href="/pedido-de-diligencia"
                                    className="inline-flex items-center gap-3 border border-white/40 px-6 py-4 text-sm font-semibold text-white transition hover:border-[#B69A62] hover:text-[#C7AD78]"
                                >
                                    Pedir diligência
                                    <ArrowUpRight size={17} />
                                </Link>
                            </div>
                        )}
                    </div>

                    <div className={`relative z-10 mx-auto flex w-full ${compact ? "max-w-[220px]" : "max-w-[340px]"} flex-col items-center justify-center`}>
                        <div className="relative aspect-square w-full">
                            <div className="absolute inset-0 rounded-full border border-white/10" />
                            <div className="absolute inset-7 rounded-full border border-[#B69A62]/40" />
                            <div className="absolute inset-14 rounded-full border border-white/10" />
                            <div className="absolute h-40 w-40 rounded-full bg-[#B69A62]/10 blur-3xl" />
                            <div className="absolute inset-0 m-auto flex h-32 w-32 items-center justify-center rounded-full border border-[#B69A62]/60 bg-white/[0.04] text-[#C7AD78]">
                                {icon ?? <Scale size={54} strokeWidth={1} />}
                            </div>
                        </div>
                        {showSectionLogo ? (
                            <img
                                src="/logo2bg.png"
                                alt="NHAMPULE"
                                className="relative z-20 mt-[-80px] h-auto w-full max-w-[150px] object-contain"
                            />
                        ) : (
                            <span className="text-[10px] uppercase tracking-[0.3em] text-white/40">
                                Nhampule Advocacia
                            </span>
                        )}
                    </div>
                </div>

                <div className="absolute bottom-0 left-0 z-20 h-1 w-1/3 bg-[#B69A62]" />
            </section>

            {/* Conteúdo */}
            {children}

        </main>
    );
}

export function SectionHeading({
    eyebrow,
    title,
    description,
}: {
    eyebrow: string;
    title: string;
    description?: string;
}) {
    return (
        <div className="mb-12 max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#A58A55]">
                {eyebrow}
            </span>
            <h2 className="mt-4 text-3xl font-light leading-tight tracking-tight text-[#172B46] md:text-4xl">
                {title}
            </h2>
            {description && (
                <p className="mt-5 text-base leading-8 text-slate-600">
                    {description}
                </p>
            )}
        </div>
    );
}

export function ServiceCard({
    number,
    title,
    description,
}: {
    number: string;
    title: string;
    description: string;
}) {
    return (
        <article className="group border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#B69A62] hover:shadow-xl hover:shadow-[#172B46]/5">
            <span className="text-sm font-semibold tracking-widest text-[#B69A62]">
                {number}
            </span>
            <h3 className="mt-6 text-xl font-semibold text-[#172B46]">{title}</h3>
            <p className="mt-4 text-sm leading-7 text-slate-600">{description}</p>
            <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#172B46]">
                    Nhampule Advocacia
                </span>
                <ArrowUpRight
                    size={18}
                    className="text-[#B69A62] transition group-hover:translate-x-1 group-hover:-translate-y-1"
                />
            </div>
        </article>
    );
}

export function CheckItem({ children }: { children: ReactNode }) {
    return (
        <li className="flex items-start gap-3 text-sm leading-7 text-slate-600">
            <CheckCircle2
                size={18}
                className="mt-1 shrink-0 text-[#B69A62]"
            />
            <span>{children}</span>
        </li>
    );
}
