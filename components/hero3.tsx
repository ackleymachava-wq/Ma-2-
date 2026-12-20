"use client";

// import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
    return (
        <section
            id="home"
            className="relative min-h-screen h-auto md:flex"
        >
            <Image
                src="/himself.png"
                alt="Escritório jurídico moderno"
                fill
                className="hidden md:inline bottom-0 right-0 md:bottom-auto object-cover sm:object-scale-down"
                priority
            />
            <div className="relative flex flex-col justify-center z-10 max-w-5xl px-4 lg:px-10 h-auto py-15 md:py-0 bg-white md:bg-transparent">
                <div>
                    <h1
                        className="text-3xl md:text-5xl lg:text-5xl font-medium text-[#172B46] md:text-white text-center md:text-left"
                    >
                        <b>NHAMPULE</b>
                        <span className="block font-normal text-xl text-gray-600 md:text-white text-center md:text-left">
                            Advocacia & Solicitadoria Jurídica
                        </span>
                    </h1>

                    <p
                        className="mt-5 text-base text-gray-600 md:text-white max-w-3xl leading-relaxed text-center md:text-left">
                        Paulino Nhampule | Advogado <br />
                        OAM n.º 1468 &middot; Exercício individual &middot; Maputo, Moçambique
                    </p>
                </div>
                <p
                    className="mt-10 md:mt-10 text-base text-gray-600 md:text-white max-w-3xl leading-relaxed text-center md:text-left"
                >
                    Precisa de orientação jurídica, de tratar de um registo ou de representar a sua empresa perante uma instituição? O escritório presta consulta, patrocínio e acompanhamento documental a particulares, empresas e instituições em Moçambique.
                </p>

                <div className="flex flex-col sm:flex-row sm:justify-center md:justify-start gap-4 md:gap-6 w-full mt-8">
                    <Button variant={"default"} className={"h-12 px-7 font-medium text-base bg-[#1C2F45] hover:bg-[#1C2F45] rounded-xs"} render={
                        <Link href='/consultas'>Marcar consulta</Link>
                    } nativeButton={false}></Button>
                    <Button variant={"secondary"} className="h-12 px-7 font-medium text-base text-[#1C2F45] rounded-xs border-[#172B46]" render={
                        <Link href='/solicitadoria-juridica#pedido'>Pedir diligência</Link>
                    } nativeButton={false}></Button>
                </div>

            </div>
            <div className="relative md:hidden h-screen md:h-auto overflow-hidden z-20">
                <Image
                    src="/himself.png"
                    alt="Escritório jurídico moderno"
                    fill
                    className="absolute md:relative bottom-0 md:bottom-auto object-cover sm:object-scale-down"
                    priority
                />
            </div>
            <div className="hidden md:inline-flex absolute inset-0 bg-black/55" />

        </section>
    );
}
