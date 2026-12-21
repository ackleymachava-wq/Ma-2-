"use client";

// import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
    return (
        <section
            className="relative min-h-screen h-auto md:flex"
        >
            <Image
                src="/himself.png"
                alt="Escritório jurídico moderno"
                fill
                sizes="(max-width: 767px) 0px, 100vw"
                className="hidden md:inline bottom-0 right-0 md:bottom-auto object-cover object-[70%_center] md:brightness-110 sm:object-scale-down"
                priority
            />
            <div className="relative flex flex-col justify-center z-10 max-w-5xl px-4 lg:px-10 h-auto py-15 md:py-0 md:pt-20 bg-white md:bg-transparent bg-[url('/theme1.jpg')] bg-cover bg-center bg-no-repeat md:bg-none">
                <div>
                    <h1 className="sr-only">
                        NHAMPULE — Escritório de Advocacia e Solicitadoria Jurídica
                    </h1>
                    <div className="relative mx-auto md:mx-0 w-[280px] sm:w-[340px] md:w-[410px] lg:w-[470px] aspect-[5/1] overflow-hidden">
                        <Image
                            src="/logo2bg.png"
                            alt="NHAMPULE — Advocacia & Solicitadoria Jurídica"
                            width={1600}
                            height={1600}
                            priority
                            className="absolute left-1/2 top-1/2 w-[186%] max-w-none -translate-x-1/2 -translate-y-[51.8%] brightness-0 md:brightness-100 select-none"
                        />
                    </div>
                </div>
                <div
                    className="mt-10 md:mt-10 text-base text-gray-600 md:text-white max-w-3xl leading-relaxed text-center md:text-left"
                >
                    <p>Prestamos assistência jurídica a particulares, empresas e outras instituições públicas e privadas.</p>
                    <p className="mt-4">Ajudamos a esclarecer os seus direitos, a tratar de documentos e a resolver litígios, por acordo ou em tribunal.</p>
                </div>

                <div className="flex flex-col sm:flex-row sm:justify-center md:justify-start gap-4 md:gap-6 w-full mt-8">
                    <Button variant={"default"} className={"h-12 px-7 font-medium text-base bg-[#1C2F45] hover:bg-[#1C2F45] rounded-xs"} render={
                        <Link href='/areas-de-actuacao'>Áreas de Actuação</Link>
                    } nativeButton={false}></Button>
                    <Button variant={"secondary"} className="h-12 px-7 font-medium text-base text-[#1C2F45] rounded-xs border-[#172B46]" render={
                        <Link href='/pedido-de-diligencia'>Pedir diligência</Link>
                    } nativeButton={false}></Button>
                </div>

            </div>
            <div className="relative md:hidden h-screen md:h-auto overflow-hidden z-20">
                <Image
                    src="/himself.png"
                    alt="Escritório jurídico moderno"
                    fill
                    sizes="(max-width: 767px) 100vw, 0px"
                    className="absolute md:relative bottom-0 md:bottom-auto object-cover sm:object-scale-down"
                    priority
                />
            </div>
            <div className="hidden md:inline-flex absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-transparent" />

        </section>
    );
}
