"use client"
import Link from "next/link";
import {
    ArrowUpRight,
    Clock3,
    FileCheck,
    FileText,
    Mail,
    MapPin,
    Phone,
    Scale,
    ShieldCheck,
    Cookie,
    BriefcaseBusiness,
} from "lucide-react";
import { useEffect, useState } from "react";
import Image from "next/image";

const navigationLinks = [
    { label: "Atendimento", href: "/contacto" },
    { label: "Contactos", href: "/contacto" },
    { label: "Perguntas frequentes", href: "/#faq" },
];

const serviceLinks = [
    { label: "Marcar consulta", href: "/marcar-consulta" },
    { label: "Pedido de diligência", href: "/pedido-de-diligencia" },
    { label: "Pedido institucional", href: "/pedido-institucional" },
];

const legalLinks = [
    {
        label: "Política de Privacidade",
        href: "/politica-de-privacidade",
        icon: ShieldCheck,
    },
    {
        label: "Aviso Legal",
        href: "/aviso-legal",
        icon: Scale,
    },
    {
        label: "Termos e Condições",
        href: "/termos-e-condicoes",
        icon: FileCheck,
    },
    {
        label: "Política de Cookies",
        href: "/politica-de-cookies",
        icon: Cookie,
    },
];

const contacts = [
    {
        icon: Phone,
        label: "",
        value: "+258 84 448 6666",
        href: "tel:+258844486666",
    },
    {
        icon: Mail,
        label: "",
        value: "geral@nhampule.com",
        href: "mailto:geral@nhampule.com",
    },
    {
        icon: Mail,
        label: "",
        value: "consultas@nhampule.com",
        href: "mailto:consultas@nhampule.com",
    },
    {
        icon: MapPin,
        label: "",
        value: "Maputo, Moçambique",
        href: undefined,
    },
    {
        icon: Clock3,
        label: "",
        value: "Segunda a Sexta-feira",
        href: undefined,
    },
];

export function Footer() {

    const [currentYear, setCurrentYear] = useState<number | null>(null);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setCurrentYear(new Date().getFullYear());
    }, []);

    return (
        <footer className="bg-[#172B46] text-white">
            {/* Main footer */}
            <div className="px-4 lg:px-10 py-16 lg:py-20">
                <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">

                    {/* Institutional identity */}
                    <div className="lg:col-span-4">
                        <Link href="/" className="inline-flex flex-col gap-2">
                            <Image
                                src={"/nhampule-logo-white.png"}
                                width={300}
                                height={300}
                                alt="Nhampule Advocacia"
                                priority
                                quality={100}
                                className="h-auto w-9 object-contain transition-all duration-300"
                            />
                            <div
                                className="text-xl md:text-2xl lg:text-xl mt-2 font-medium text-white leading-tight"
                            // initial={{ opacity: 0, y: 40 }}
                            // animate={{ opacity: 1, y: 0 }}
                            // transition={{ duration: 0.9 }}
                            >
                                <b>NHAMPULE</b>{" "}<br />
                                <span className="mt-2 font-normal block max-w-sm text-sm text-slate-300">
                                    {/* | Advocacia &amp; Solicitadoria Jurídica */}
                                    Escritório de Advocacia e Solicitadoria Jurídica
                                </span>
                                <span className="font-normal block max-w-sm text-sm text-slate-300">
                                    {/* | Advocacia &amp; Solicitadoria Jurídica */}
                                    Paulino Nhampule, Advogado
                                </span>
                                <span className="font-normal block max-w-sm text-sm text-slate-300">
                                    {/* | Advocacia &amp; Solicitadoria Jurídica */}
                                    Ordem dos Advogados de Moçambique, carteira profissional n.º 1468
                                </span>
                            </div>
                        </Link>

                        <p className="mt-6 max-w-sm text-sm leading-7 text-slate-300">
                            NHAMPULE
                        </p>

                        <div className="mt-8 flex items-center gap-3 text-sm text-slate-300">
                            <Scale strokeWidth={0.9} className="h-6 w-6 text-[#B69A62]" />
                            <span></span>
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="lg:col-span-2">
                        <h3 className="mb-6 text-sm uppercase font-semibold text-white">
                            
                        </h3>

                        <ul className="space-y-3">
                            {navigationLinks.map((link) => (
                                <li key={`${link.label}-${link.href}`}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-slate-300 transition-colors hover:text-[#C6A96C]"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div className="lg:col-span-3">
                        <h3 className="mb-6 text-sm uppercase font-semibold text-white">
                            
                        </h3>

                        <ul className="space-y-3">
                            {serviceLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-slate-300 transition-colors hover:text-[#C6A96C]"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contacts */}
                    <div className="lg:col-span-3">
                        <h3 className="mb-6 text-sm uppercase font-semibold text-white">
                            Atendimento
                        </h3>

                        <ul className="space-y-5">
                            {contacts.map((contact) => {
                                const Icon = contact.icon;

                                return (
                                    <li key={`${contact.value}-${contact.href ?? "text"}`} className="flex gap-3">
                                        {/* <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#B69A62]" /> */}

                                        <div>
                                            <p className="text-sm text-slate-400">
                                                {contact.label}
                                            </p>

                                            {contact.href ? (
                                                <a
                                                    href={contact.href}
                                                    className="mt-1 block text-sm text-slate-200 transition-colors hover:text-[#C6A96C]"
                                                >
                                                    {contact.value}
                                                </a>
                                            ) : (
                                                <p className="mt-1 text-sm text-slate-200">
                                                    {contact.value}
                                                </p>
                                            )}
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>

                {/* Legal information */}
                <div className="mt-16 border-t border-white/10 pt-8">
                    <div className="mb-5 flex items-center gap-2">
                        <FileText strokeWidth={0.9} className="h-6 w-6 text-[#B69A62]" />
                        <h3 className="text-sm uppercase font-semibold">
                            Informação legal
                        </h3>
                    </div>

                    <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:gap-x-8">
                        {legalLinks.map((link) => {
                            const Icon = link.icon;

                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="inline-flex items-center gap-2 text-sm text-slate-300 transition-colors hover:text-[#C6A96C]"
                                >
                                    {/* <Icon className="h-4 w-4 text-[#B69A62]" /> */}
                                    {link.label}
                                    <ArrowUpRight className="h-3 w-3 opacity-50" />
                                </Link>
                            );
                        })}
                    </div>
                </div>

                {/* Institutional disclaimer */}
                <div className="hidden mt-8 rounded-lg border border-white/10 bg-white p-5">
                    <p className="text-sm text-[#B69A62]">
                        A informação disponibilizada neste website tem natureza
                        meramente informativa e não constitui, por si só,
                        aconselhamento jurídico. A análise de cada situação
                        depende das respectivas circunstâncias concretas e do
                        enquadramento legal aplicável.
                    </p>
                </div>
            </div>

            {/* Copyright */}
            <div className="border-t border-white/10">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-center sm:flex-row sm:text-left lg:px-8">
                    <p className="text-sm text-slate-400">
                        © NHAMPULE.
                        Todos os direitos reservados.
                    </p>

                    <p className="text-sm text-slate-400">
                        Maputo, Moçambique
                    </p>
                </div>
            </div>
        </footer>
    );
}
