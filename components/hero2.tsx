"use client";

// import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
    return (
        <section
            id="home"
            className="relative w-full min-h-screen h-auto flex flex-col md:flex-row md:items-end lg:items-center pb-5 lg:pb-0 overflow-hidden"
        >
            <div className="relative z-10 max-w-5xl px-4 lg:px-10 bg-white md:bg-transparent">
                <h1
                    className="text-4xl md:text-5xl lg:text-5xl font-medium text-black md:text-white"
                // initial={{ opacity: 0, y: 40 }}
                // animate={{ opacity: 1, y: 0 }}
                // transition={{ duration: 0.9 }}
                >
                    <b>NHAMPULE</b>
                    <span className="block font-normal text-2xl text-black md:text-white">
                        {/* | Advocacia &amp; Solicitadoria Jurídica */}
                        Advocacia & Solicitadoria Jurídica
                    </span>
                </h1>

                <p
                    className="mt-3.5 text-sm md:text-base text-black md:text-white max-w-3xl leading-relaxed">
                    Paulino Nhampule | Advogado <br />
                    OAM n.º 1468 &middot; Exercício individual &middot; Maputo, Moçambique
                </p>
                <p
                    className="mt-6 md:mt-10 text-sm md:text-base text-black md:text-white max-w-3xl leading-relaxed"
                // initial={{ opacity: 0, y: 20 }}
                // animate={{ opacity: 1, y: 0 }}
                // transition={{ duration: 1, delay: 0.2 }}
                >
                    {/* Excelência, ética e compromisso na defesa dos seus direitos.
          Consultoria e representação jurídica com integridade e confiança. */}
                    Precisa de orientação jurídica, de tratar de um registo ou de representar a sua empresa perante uma instituição? O escritório presta consulta, patrocínio e acompanhamento documental a particulares, empresas e instituições em Moçambique.
                </p>

                {/* <p
                    className="mt-2 text-sm md:text-base text-black md:text-white max-w-3xl leading-relaxed"
                >
                    Advocacia, solicitadoria jurídica, contratos, conformidade regulatória e resolução de litígios,
                    com orientação prática ajustada à realidade moçambicana.

                </p> */}

                <div
                    className="mt-10 hidden flex-col sm:flex-row gap-8 justify-center"
                // initial={{ opacity: 0, y: 20 }}
                // animate={{ opacity: 1, y: 0 }}
                // transition={{ duration: 1.1, delay: 0.4 }}
                >
                    <Button className="bg-[#E52320] hover:bg-[#E52320] cursor-pointer text-black md:text-white text-md px-10 py-5.5 rounded-xs shadow-lg transition-all duration-300" render={
                        <Link href='#contacto'>Agendar consulta</Link>
                    } nativeButton={false}>
                    </Button>
                    <Button
                        variant="outline"
                        className="border border-zinc-600 text-white hover:text-white cursor-pointer bg-white/10 hover:bg-white/20 text-md px-10 py-5.5 rounded-xs"
                        render={
                            <Link href='#perfil'>Conheça o escritório</Link>
                        } nativeButton={false}>
                    </Button>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 md:gap-6 mt-8">
                    <Button variant={"default"} className={"h-12 px-7 font-medium text-base bg-[#1C2F45] hover:bg-[#1C2F45] rounded-xs"} render={
                        <Link href='#contacto'>Marcar consulta</Link>
                    } nativeButton={false}></Button>
                    <Button variant={"secondary"} className="h-12 px-7 font-medium text-base text-[#1C2F45] rounded-xs" render={
                        <Link href='#perfil'>Pedir diligência</Link>
                    } nativeButton={false}></Button>
                </div>
            </div>
            <Image
                src="/himself.png"
                alt="Escritório jurídico moderno"
                fill
                className="object-cover md:object-scale-down"
                priority
            />
            <div className="hidden md:block absolute inset-0 bg-black/55" />

        </section>
    );
}
