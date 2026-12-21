"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  BriefcaseBusiness,
  Building2,
  ChevronDown,
  Home,
  Mail,
  Menu,
  Newspaper,
  Scale,
  Users,
} from "lucide-react"

import {
  LiquidGlassSpotlightNavigation,
  type SpotlightItem,
} from "@/components/ui/liquid-glass-spotlight-navigation"
import Image from "next/image"
import { Button } from "./ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet"
import { useEffect, useState, type CSSProperties, type MouseEvent } from "react"

const components: { title: string; href: string; description: string }[] = [
  {
    title: "Advocacia e Contencioso",
    href: "/docs/primitives/alert-dialog",
    description:
      "A modal dialog that interrupts the user with important content and expects a response.",
  },
  {
    title: "Solicitadoria Juridica",
    href: "/docs/primitives/hover-card",
    description:
      "For sighted users to preview content available behind a link.",
  },
  {
    title: "Direito Bancario, Financeiro e Regulatorio",
    href: "/docs/primitives/progress",
    description:
      "Displays an indicator showing the completion progress of a task, typically displayed as a progress bar.",
  },
  {
    title: "Compliance, Risco Regulatorio e Controlo Interno",
    href: "/docs/primitives/scroll-area",
    description: "Visually or semantically separates content.",
  },
  {
    title: "Contratos e Instrumentos Juridicos",
    href: "/docs/primitives/tabs",
    description:
      "A set of layered sections of content—known as tab panels—that are displayed one at a time.",
  },
  {
    title: "Arbitragem e Resolucao Alternativa de Litigios",
    href: "/docs/primitives/tooltip",
    description:
      "A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.",
  },
  {
    title: "Propriedade Intelectual e Industrial",
    href: "/docs/primitives/tooltip",
    description:
      "A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.",
  },
  {
    title: "Contacto / Consulta Online",
    href: "/docs/primitives/tooltip",
    description:
      "A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.",
  },
]


const navLinks = [
  { name: "Início", href: "#home" },
  { name: "Serviços", href: "#services" },
  { name: "Empresas e banca", href: "/empresas-e-banca" },
  { name: "Perfil do Advogado", href: "#perfil" },
  { name: "Contactos", href: "/contact" },
];


// Substituir pelo número oficial do escritório, sem "+" ou espaços.
const WHATSAPP_NUMBER = "258XXXXXXXXX";

const serviceLinks = [
  {
    title: "Advocacia e Contencioso",
    description:
      "Assessoria jurídica, patrocínio forense e resolução de litígios.",
    href: "/areas-de-actuacao/advocacia-contencioso",
  },
  {
    title: "Solicitadoria Jurídica",
    description:
      "Formalização de actos e acompanhamento de procedimentos legais.",
    href: "/solicitadoria-juridica",
  },
  {
    title: "Direito Bancário e Financeiro",
    description:
      "Assessoria jurídica em matérias bancárias e financeiras.",
    href: "/areas-de-actuacao/direito-bancario",
  },
  {
    title: "Contratos e Compliance",
    description:
      "Contratualização, conformidade legal e gestão de riscos.",
    href: "/areas-de-actuacao/contratos-compliance",
  },
  {
    title: "Arbitragem e Resolução de Litígios",
    description:
      "Acompanhamento de procedimentos de resolução alternativa de conflitos.",
    href: "/arbitragem",
  },
  {
    title: "Propriedade Intelectual e Industrial",
    description:
      "Registo, protecção e defesa de marcas e outros direitos.",
    href: "/areas-de-actuacao/propriedade-industrial",
  },
];

const mainLinks = [
  { name: "Início", href: "/#inicio" },
  { name: "Advocacia e Solicitadoria", href: "/#advocacia" },
  { name: "Áreas de Actuação", href: "/areas-de-actuacao" },
  { name: "Empresas e Banca", href: "/#empresas" },
  { name: "Sobre Nós", href: "/#sobre" },
  { name: "Notícias", href: "/#noticias" },
  { name: "Contactos", href: "/#contactos" },
];

const spotlightPrimaryItems: SpotlightItem[] = [
  { id: "inicio", label: "Início", href: "/#inicio", icon: <Home /> },
  { id: "advocacia", label: "Advocacia", href: "/#advocacia", icon: <Scale /> },
  { id: "areas", label: "Áreas", href: "/areas-de-actuacao", icon: <BriefcaseBusiness /> },
  { id: "empresas", label: "Empresas", href: "/#empresas", icon: <Building2 /> },
  { id: "sobre", label: "Sobre Nós", href: "/#sobre", icon: <Users /> },
  { id: "noticias", label: "Notícias", href: "/#noticias", icon: <Newspaper /> },
];

const spotlightSecondaryItems: SpotlightItem[] = [
  { id: "contactos", label: "Contactos", href: "/#contactos", icon: <Mail /> },
];

const spotlightThemeVars = {
  "--lgs-light": "#ffffff",
  "--lgs-shade": "#0b1626",
} as CSSProperties;

const HOME_SECTION_IDS = ["inicio", "advocacia", "empresas", "sobre", "noticias", "contactos"] as const;

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [activeHomeSection, setActiveHomeSection] = useState<string>("inicio");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;
    const elements = HOME_SECTION_IDS
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveHomeSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const activeId =
    pathname === "/"
      ? activeHomeSection
      : pathname?.startsWith("/areas-de-actuacao")
        ? "areas"
        : pathname?.startsWith("/noticias")
          ? "noticias"
          : pathname?.startsWith("/sobre")
            ? "sobre"
            : pathname?.startsWith("/contacto")
              ? "contactos"
              : pathname?.startsWith("/empresa")
                ? "empresas"
                : pathname?.startsWith("/advocacia")
                  ? "advocacia"
                  : undefined;

  const handleDesktopNavigate = (item: SpotlightItem, event: MouseEvent<HTMLAnchorElement>) => {
    if (item.href.startsWith("/#")) {
      const targetId = item.href.slice(2);
      if (pathname === "/") {
        event.preventDefault();
        setActiveHomeSection(targetId);
        document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
        window.history.replaceState(null, "", `#${targetId}`);
      } else {
        event.preventDefault();
        setActiveHomeSection(targetId);
        router.push(item.href);
      }
      return;
    }
    event.preventDefault();
    router.push(item.href);
  };

  return (
    <header className="grid grid-cols-3 lg:flex items-center justify-between gap-4 h-17 lg:h-auto lg:py-3.5 sticky lg:fixed top-0 left-0 lg:inset-x-0 border-b lg:border-b-0 border-zinc-100 px-4 lg:px-8 xl:px-10 bg-white lg:bg-transparent lg:pointer-events-none z-50">
      <div className="flex items-center shrink-0 lg:hidden">
        <Link href="/" aria-label="NHAMPULE Início">
          <Image
            className="w-9 h-auto object-cover"
            src="/nhampule-logo.png"
            alt="Nhampule Logo"
            width={300}
            height={300}
            quality={100}
            priority
          />
        </Link>
      </div>

      {/* Espaçador invisível no desktop para centrar a barra glass com o botão à direita */}
      <div className="hidden lg:block lg:w-[179px] shrink-0" aria-hidden="true" />

      {/* Navegação desktop — Liquid Glass Spotlight (azul do tema do site) */}
      <div className="hidden lg:flex flex-1 min-w-0 items-center justify-center px-2 lg:pointer-events-auto">
        <LiquidGlassSpotlightNavigation
          items={spotlightPrimaryItems}
          secondaryItems={spotlightSecondaryItems}
          activeId={activeId}
          label="Navegação principal"
          align="center"
          labels="auto"
          theme="dark"
          accent="#7EB6FF"
          beam="#CFE4FF"
          beamStrength={1}
          followPointer
          glass={{
            tint: "#172B46",
            blur: 10,
            opacity: 0.9,
            saturation: 1.45,
            edge: 0.95,
            distortion: 14,
          }}
          style={spotlightThemeVars}
          onNavigate={handleDesktopNavigate}
        />
      </div>

      {/* Navegação mobile */}
      <div className="flex justify-center lg:hidden">
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger render={
            <Button
              variant="ghost"
              size="icon"
              aria-label="Abrir menu"
              className={`h-10 w-10 ${scrolled
                ? "text-[#172B46] hover:bg-[#172B46]/5"
                : "text-white hover:bg-white/10"
                }`}
            >
              <Menu strokeWidth={1.3} className="size-6 text-black" />
            </Button>}>
          </SheetTrigger>

          <SheetContent
            side="right"
            className="flex w-[88%] flex-col overflow-y-auto border-l-0 bg-white p-0 sm:max-w-[400px]"
          >
            <SheetHeader className="border-b border-gray-100 px-6 py-3 text-left">
              <SheetTitle>
                <Image
                  src="/nhampule-logo.png"
                  width={300}
                  height={300}
                  alt="Nhampule Advocacia"
                  className="w-9 h-auto object-cover"
                />
              </SheetTitle>
              {/* <p className="text-xs font-normal text-gray-500">
                Advocacia e Serviços Jurídicos
              </p> */}
            </SheetHeader>

            <div className="flex-1 px-6 py-7">

              <nav className="space-y-1">
                {mainLinks.map((link, index) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between border-b border-gray-100 py-3 text-sm font-normal text-[#172B46] transition-colors hover:text-[#B69A62]"
                  >
                    <span>{link.name}</span>
                    {/* <span className="font-mono text-sm text-[#B69A62]">
                      0{index + 1}
                    </span> */}
                  </Link>
                ))}

                {/* Serviços expansíveis */}
                <div className="hidden border-b border-gray-100">
                  <button
                    type="button"
                    onClick={() => setServicesOpen(!servicesOpen)}
                    aria-expanded={servicesOpen}
                    className="flex w-full items-center justify-between py-4 text-base font-medium text-[#172B46]"
                  >
                    Serviços

                    <ChevronDown
                      size={18}
                      className={`text-[#B69A62] transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""
                        }`}
                    />
                  </button>

                  {servicesOpen && (
                    <div className="space-y-1 pb-4 pl-3">
                      {serviceLinks.map((service) => (
                        <Link
                          key={service.title}
                          href={service.href}
                          onClick={() => setMobileOpen(false)}
                          className="block border-l-2 border-gray-100 py-2 pl-4 text-sm text-gray-600 transition-colors hover:border-[#B69A62] hover:text-[#172B46]"
                        >
                          {service.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </nav>

              {/* Contactos mobile */}
              <div className="mt-10 space-y-3">
                <Link
                  href="/marcar-consulta"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-11 w-full items-center justify-center rounded-xs border border-[#172B46] bg-white px-7 text-base font-medium text-[#172B46] transition-colors hover:bg-neutral-100"
                >
                  Marcar consulta
                </Link>
                {/* <Button variant="ghost" className="w-full h-11 hover:bg-green-600 hover:text-white" render={
                  <Link
                    href={`https://wa.me/+258844486666`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-fit h-11 items-center justify-center gap-3 bg-green-500 hover:bg-green-700 px-6 text-sm font-medium text-white transition-colors"
                  >
                    <MessageCircle size={24} strokeWidth={1.3} className="size-6" />
                    Falar por WhatsApp
                  </Link>
                }></Button> */}
                {/* <Button
                  className="h-12 w-full rounded-sm bg-[#172B46] text-sm font-medium text-white hover:bg-[#243D5D]"
                  render={
                    <Link
                      href="#contacto"
                      onClick={() => setMobileOpen(false)}
                    >
                      Agendar Consulta
                      <ArrowUpRight size={16} />
                    </Link>
                  }>
                </Button>

                <Button
                  variant="outline"
                  className="h-12 w-full rounded-sm border-green-600/30 text-sm font-medium text-green-700 hover:bg-green-50"
                  render={
                    <Link
                      href={`https://wa.me/+258844486666`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle size={17} />
                      Contactar pelo WhatsApp
                    </Link>
                  }>
                </Button> */}
              </div>
            </div>

            <div className="border-t border-gray-100 px-6 py-5">
              {/* <p className="text-xs text-gray-400">
                Nhampule Advocacia · Maputo, Moçambique
              </p> */}
            </div>
          </SheetContent>
        </Sheet>
      </div>

      <div className="justify-self-end gap-4 shrink-0 lg:pointer-events-auto">
        <Link
          href="/marcar-consulta"
          className="inline-flex h-10 lg:h-11 w-fit whitespace-nowrap items-center justify-center rounded-xs border border-white/15 lg:border-white/20 bg-[#1C2F45] px-3 md:px-7 text-xs sm:text-sm md:text-base font-medium text-white shadow-sm lg:shadow-lg lg:shadow-[#0b1626]/25 transition-colors hover:bg-[#172B46]"
        >
          Marcar consulta
        </Link>
        {/* <Button variant="ghost" className="h-11 hover:bg-green-600 hover:text-white" render={
          <Link
            href={`https://wa.me/+258844486666`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit h-11 items-center justify-center gap-3 bg-green-500 hover:bg-green-700 px-6 text-sm font-medium text-white transition-colors"
          >
            <MessageCircle size={24} strokeWidth={1.3} className="size-6" />
            Falar por WhatsApp
          </Link>
        }></Button> */}
      </div>


    </header>
  )
}
