import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Avocado, BriefcaseBusiness, FileCheck, Handshake, Scale } from "lucide-react"
import Link from "next/link"


export default function Services() {
    return (
        <section id='services' className='bg-white'>
            <div className='relative flex flex-col gap-5 w-full py-25 px-4 lg:px-10'>
                <div className='space-y-2'>
                    {/* <p className='flex items-center gap-6 text-xl font-normal text-[#B69A62]'><div className='w-6 h-0.5 bg-[#1C2F45]' /> Áreas de actuação</p> */}
                    <div className='flex items-center gap-6'>
                        <div className='w-6 h-0.5 bg-[#1C2F45]' />
                        <p className='text-2xl font-normal text-[#1C2F45]'> Serviços</p>
                    </div>
                    {/* <h2 className='text-3xl font-medium text-black/85'>Nossos serviços</h2> */}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-4 py-5">
                    <Card size="sm" className="relative w-full rounded-sm shadow-sm">
                        <CardHeader>
                            <div className="flex">
                                <Scale size={40} strokeWidth={0.9} className="text-[#B69A62]" />
                            </div>
                            <CardAction>
                                {/* <Badge variant="secondary" className="text-[#B69A62]" slot="end" className="h-8">Saber mais</Badge> */}
                                <Button variant="secondary" className="text-[#1C2F45]" aria-label="Saber mais sobre Advocacia e Contencioso" render={
                                    <Badge variant={"secondary"} className="text-[#1C2F45]" render={<Link href="/services/advocacia-e-contencioso">Saiba mais</Link>} />
                                } />
                            </CardAction>
                        </CardHeader>
                        <CardContent>
                            <CardTitle className="text-[#1C2F45]">Advocacia e
                                Contencioso</CardTitle>
                            <CardDescription className="line-clamp-3">
                                Prestação de serviços de assessoria e representação jurídica, com acompanhamento de processos judiciais e extrajudiciais, defesa de interesses e resolução de litígios.
                            </CardDescription>

                        </CardContent>
                    </Card>

                    <Card size="sm" className="relative w-full rounded-sm shadow-sm">
                        <CardHeader>
                            <div className="flex">
                                <BriefcaseBusiness size={40} strokeWidth={0.9} className="text-[#B69A62]" />
                            </div>
                            <CardAction>
                                <Button variant="secondary" className="text-[#1C2F45]" aria-label="Saber mais sobre Advocacia e Contencioso" render={
                                    <Badge variant={"secondary"} className="text-[#1C2F45]" render={<Link href="/services/advocacia-e-contencioso">Saiba mais</Link>} />
                                } />
                            </CardAction>
                        </CardHeader>
                        <CardContent>
                            <CardTitle className="text-[#1C2F45]">Solicitadoria Jurídica</CardTitle>
                            <CardDescription className="line-clamp-3">
                                Apoio na realização de actos jurídicos e administrativos, gestão documental, representação perante instituições e acompanhamento de procedimentos legais.
                            </CardDescription>
                        </CardContent>
                    </Card>

                    <Card size="sm" className="relative w-full rounded-sm shadow-sm">
                        <CardHeader>
                            <div className="flex">
                                <FileCheck size={40} strokeWidth={0.9} className="text-[#B69A62]" />
                            </div>
                            <CardAction>
                                {/* <Badge variant="secondary" className="text-[#B69A62]" slot="end" className="h-8">Saber mais</Badge> */}
                                <Button variant="secondary" className="text-[#1C2F45]" aria-label="Saber mais sobre Advocacia e Contencioso" render={
                                    <Badge variant={"secondary"} className="text-[#1C2F45]" render={<Link href="/services/advocacia-e-contencioso">Saiba mais</Link>} />
                                } />
                            </CardAction>
                        </CardHeader>
                        <CardContent>
                            <CardTitle className="text-[#1C2F45]">Contratos e Compliance</CardTitle>
                            <CardDescription className="line-clamp-3">
                                Elaboração, revisão e análise de contratos, bem como implementação de mecanismos de conformidade legal e regulatória.
                            </CardDescription>
                        </CardContent>
                    </Card>

                    <Card size="sm" className="relative w-full rounded-sm shadow-sm">
                        <CardHeader>
                            <div className="flex">
                                <Handshake size={40} strokeWidth={0.9} className="text-[#B69A62]" />
                            </div>
                            <CardAction>
                                <Button variant="secondary" className="text-[#1C2F45]" aria-label="Saber mais sobre Advocacia e Contencioso" render={
                                    <Badge variant={"secondary"} className="text-[#1C2F45]" render={<Link href="/services/advocacia-e-contencioso">Saiba mais</Link>} />
                                } />
                            </CardAction>
                        </CardHeader>
                        <CardContent>
                            <CardTitle className="text-[#1C2F45]">Arbitragem e Propriedade Industrial</CardTitle>
                            <CardDescription className="line-clamp-3">
                                Assistência na resolução alternativa de conflitos, bem como protecção e gestão de direitos de propriedade industrial, incluindo marcas, patentes e outros activos intangíveis.
                            </CardDescription>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>

    )
}