
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  MessageCircle,
} from "lucide-react";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

import { Button } from "@/components/ui/button";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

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
  { name: "Início", href: "/#home" },
  { name: "Sobre Nós", href: "/sobre-nos" },
  { name: "Áreas de Actuação", href: "/areas-de-actuacao" },
  { name: "Contacto", href: "/contactos" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navText = scrolled
    ? "text-[#172B46] hover:bg-[#172B46]/5"
    : "text-white hover:bg-white/10";

  const triggerStyle = `
    ${navigationMenuTriggerStyle()}
    bg-transparent
    ${navText}
    hover:text-[#B69A62]
    data-[state=open]:bg-white
    data-[state=open]:text-[#172B46]
    font-medium text-[14px]
    transition-colors
  `;

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 w-full border-b transition-all duration-300 ${
        scrolled
          ? "border-gray-100 bg-white/95 shadow-sm backdrop-blur-xl"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 w-full items-center justify-between px-4 lg:px-10">

        {/* Logótipo */}
        <Link
          href="/"
          aria-label="Página inicial"
          className="relative z-10 shrink-0"
        >
          <Image
            src={
              scrolled
                ? "/nhampule-logo.png"
                : "/nhampule-logo-03-white.png"
            }
            width={500}
            height={500}
            alt="Nhampule Advocacia"
            priority
            quality={100}
            className={`${scrolled ? "w-16 h-auto object-cover" : "h-auto w-[138px] object-contain lg:w-[165px]"} transition-all duration-300`}
          />
        </Link>

        {/* Navegação desktop */}
        <div className="hidden items-center gap-5 lg:flex">
          <NavigationMenu>
            <NavigationMenuList className="gap-1">

              {/* Início */}
              <NavigationMenuItem>
                <NavigationMenuLink
                  className={`${navigationMenuTriggerStyle()} ${navText} bg-transparent font-medium text-sm hover:text-[#B69A62]`}
                  render={<Link href="/#home">Início</Link>}
                />
              </NavigationMenuItem>

              {/* Sobre */}
              <NavigationMenuItem>
                <NavigationMenuLink
                  className={`${navigationMenuTriggerStyle()} ${navText} bg-transparent font-medium text-sm hover:text-[#B69A62]`}
                  render={<Link href="#sobre-nos">Sobre Nós</Link>}
                />
              </NavigationMenuItem>

              {/* Áreas de actuação */}
              <NavigationMenuItem>
                <NavigationMenuLink
                  className={`${navigationMenuTriggerStyle()} ${navText} bg-transparent font-medium text-sm hover:text-[#B69A62]`}
                  render={
                    <Link href="/areas-de-actuacao">
                      Áreas de Actuação
                    </Link>
                  }
                />
              </NavigationMenuItem>

              {/* Serviços - Mega menu */}
              <NavigationMenuItem>
                <NavigationMenuTrigger className={triggerStyle}>
                  Serviços
                </NavigationMenuTrigger>

                <NavigationMenuContent>
                  <div className="w-[min(760px,calc(100vw-2rem))] p-6 lg:p-8">

                    <div className="mb-6 flex items-center justify-between">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B69A62]">
                          O que fazemos
                        </p>
                        <h3 className="mt-2 text-xl font-semibold text-[#172B46]">
                          Serviços Jurídicos
                        </h3>
                      </div>

                      <Link
                        href="/areas-de-actuacao"
                        className="hidden items-center gap-2 text-sm font-medium text-[#172B46] transition-colors hover:text-[#B69A62] sm:flex"
                      >
                        Todas as áreas
                        <ArrowUpRight size={15} />
                      </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-x-8 gap-y-2">
                      {serviceLinks.map((service, index) => (
                        <Link
                          key={service.title}
                          href={service.href}
                          className="group flex gap-4 border-t border-gray-100 py-4 transition-colors hover:border-[#B69A62]/50"
                        >
                          <span className="pt-0.5 font-mono text-xs text-[#B69A62]">
                            0{index + 1}
                          </span>

                          <div>
                            <h4 className="text-sm font-semibold text-[#172B46] transition-colors group-hover:text-[#B69A62]">
                              {service.title}
                            </h4>

                            <p className="mt-1 text-xs leading-5 text-gray-500">
                              {service.description}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-5 sm:hidden">
                      <Link
                        href="/areas-de-actuacao"
                        className="text-sm font-medium text-[#172B46]"
                      >
                        Ver todas as áreas
                      </Link>
                      <ArrowUpRight
                        size={17}
                        className="text-[#B69A62]"
                      />
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {/* Contacto */}
              <NavigationMenuItem>
                <NavigationMenuLink
                  className={`${navigationMenuTriggerStyle()} ${navText} bg-transparent font-medium text-sm hover:text-[#B69A62]`}
                  render={<Link href="/contactos">Contacto</Link>}
                />
              </NavigationMenuItem>

            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Acções desktop */}
        <div className="hidden items-center gap-3 lg:flex">
          <Button
            variant="outline"
            className={`h-10 rounded-sm border px-5 text-[13px] font-medium transition-all ${
              scrolled
                ? "border-[#172B46]/20 bg-transparent text-[#172B46] hover:bg-[#172B46] hover:text-white"
                : "border-white/40 bg-white/5 text-white hover:bg-white hover:text-[#172B46]"
            }`}
          render={
            <Link href="/contactos">
              Agendar Consulta
            </Link>}>
          </Button>

          <Button
            className="h-10 rounded-sm bg-[#172B46] px-5 text-[13px] font-medium text-white hover:bg-[#243D5D]"
          render={
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={16} />
              WhatsApp
            </a>}>
          </Button>
        </div>

        {/* Navegação mobile */}
        <div className="lg:hidden">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger render={
              <Button
                variant="ghost"
                size="icon"
                aria-label="Abrir menu"
                className={`h-10 w-10 ${
                  scrolled
                    ? "text-[#172B46] hover:bg-[#172B46]/5"
                    : "text-white hover:bg-white/10"
                }`}
              >
                <Menu size={25} strokeWidth={1.6} />
              </Button>}>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="flex w-[88%] flex-col overflow-y-auto border-l-0 bg-white p-0 sm:max-w-[400px]"
            >
              <SheetHeader className="border-b border-gray-100 px-6 py-6 text-left">
                <SheetTitle>
                  <Image
                    src="/nhampule-logo-03.png"
                    width={300}
                    height={300}
                    alt="Nhampule Advocacia"
                    className="h-auto w-[145px] object-contain"
                  />
                </SheetTitle>
                <p className="text-xs font-normal text-gray-500">
                  Advocacia e Serviços Jurídicos
                </p>
              </SheetHeader>

              <div className="flex-1 px-6 py-7">

                <nav className="space-y-1">
                  {mainLinks.map((link, index) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between border-b border-gray-100 py-4 text-base font-medium text-[#172B46] transition-colors hover:text-[#B69A62]"
                    >
                      <span>{link.name}</span>
                      <span className="font-mono text-xs text-[#B69A62]">
                        0{index + 1}
                      </span>
                    </Link>
                  ))}

                  {/* Serviços expansíveis */}
                  <div className="border-b border-gray-100">
                    <button
                      type="button"
                      onClick={() => setServicesOpen(!servicesOpen)}
                      aria-expanded={servicesOpen}
                      className="flex w-full items-center justify-between py-4 text-base font-medium text-[#172B46]"
                    >
                      Serviços

                      <ChevronDown
                        size={18}
                        className={`text-[#B69A62] transition-transform duration-300 ${
                          servicesOpen ? "rotate-180" : ""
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
                  <Button
                    className="h-12 w-full rounded-sm bg-[#172B46] text-sm font-medium text-white hover:bg-[#243D5D]"
                    render={
                    <Link
                      href="/contactos"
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
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle size={17} />
                      Contactar pelo WhatsApp
                    </a>
                  }>
                  </Button>
                </div>
              </div>

              <div className="border-t border-gray-100 px-6 py-5">
                <p className="text-xs text-gray-400">
                  Nhampule Advocacia · Maputo, Moçambique
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.nav>
  );
}
