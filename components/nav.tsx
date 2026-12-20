"use client"

import * as React from "react"
import Link from "next/link"
import {
    CircleAlertIcon,
    CircleCheckIcon,
    CircleDashedIcon,
} from "lucide-react"

import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
    navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import Image from "next/image"
import { Button } from "./ui/button"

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
    { name: "Sobre Nós", href: "#about" },
    { name: "Contacto", href: "#contact" },
];

export function Navbar() {
    return (
        <div className="flex items-center justify-between h-17 sticky top-0 left-0 border-b border-zinc-100 px-4 lg:px-10 bg-white z-50">
            <div className="flex items-center gap-6 lg:gap-15">
                <Link href="/">
                    {/* <Image
                        className="dark:invert w-[140px] lg:w-[170px]"
                        src="/nhampule-logo-03.png"
                        alt="Next.js logo"
                        width={300}
                        height={300}
                        priority
                    /> */}
                    <Image
                        className="dark:invert h-5 w-[100px]"
                        src="/next.svg"
                        alt="Next.js logo"
                        width={100}
                        height={20}
                        priority
                    />
                </Link>
                <NavigationMenu>
                    <NavigationMenuList className="text-lg gap-1">
                        <NavigationMenuItem>
                            <NavigationMenuLink className={navigationMenuTriggerStyle()} render={<Link href="/">Início</Link>} />
                        </NavigationMenuItem>
                        <NavigationMenuItem>
                            <NavigationMenuLink className={navigationMenuTriggerStyle()} render={<Link href="#services">Serviços</Link>} />
                        </NavigationMenuItem>
                        <NavigationMenuItem className="hidden md:flex">
                            <NavigationMenuLink className={navigationMenuTriggerStyle()} render={<Link href="#about">Sobre Nós</Link>} />
                        </NavigationMenuItem>
                        <NavigationMenuItem>
                            <NavigationMenuLink className={navigationMenuTriggerStyle()} render={<Link href="/">Contacto</Link>} />
                        </NavigationMenuItem>

                        <NavigationMenuItem>
                            <NavigationMenuTrigger>Mais</NavigationMenuTrigger>
                            <NavigationMenuContent>
                                <ul className="grid w-[400px] gap-2 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                                    {components.map((component) => (
                                        <ListItem
                                            key={component.title}
                                            title={component.title}
                                            href={component.href}
                                        >
                                            {component.description}
                                        </ListItem>
                                    ))}
                                </ul>
                            </NavigationMenuContent>
                        </NavigationMenuItem>

                        {/* <NavigationMenuItem>
                            <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
                            <NavigationMenuContent>
                                <ul className="w-96">
                                    <ListItem href="/docs" title="Introduction">
                                        Re-usable components built with Tailwind CSS.
                                    </ListItem>
                                    <ListItem href="/docs/installation" title="Installation">
                                        How to install dependencies and structure your app.
                                    </ListItem>
                                    <ListItem href="/docs/primitives/typography" title="Typography">
                                        Styles for headings, paragraphs, lists...etc
                                    </ListItem>
                                </ul>
                            </NavigationMenuContent>
                        </NavigationMenuItem> */}
                    </NavigationMenuList>
                </NavigationMenu>
            </div>

            <div className="flex gap-4">
                <Button variant={"secondary"} className="h-11 text-[#1C2F45]">Agendar Consulta</Button>
                <Button variant={"default"} className={"h-11 bg-green-500"}>WhatsApp</Button>
            </div>
        </div>
    )
}

function ListItem({
    title,
    children,
    href,
    ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
    return (
        <li {...props}>
            <NavigationMenuLink render={<Link href={href}><div className="flex flex-col gap-1 text-sm">
                <div className="leading-none font-medium">{title}</div>
                <div className="line-clamp-2 text-muted-foreground">{children}</div>
            </div></Link>} />
        </li>
    )
}
