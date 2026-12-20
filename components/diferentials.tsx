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
import { Avocado, BriefcaseBusiness, ChartNoAxesCombined, FileBadge, FileCheck, Handshake, MessageCircleMore, MonitorSmartphone, Scale } from "lucide-react"
import Link from "next/link"


export default function Diferentials() {
    return (
        <section id='services' className='bg-white'>
            <div className='relative flex flex-col gap-5 w-full py-25'>
                <div className='space-y-2'>
                    {/* <p className='flex items-center gap-6 text-xl font-normal text-[#1C2F45]'><div className='w-6 h-0.5 bg-[#1C2F45]' /> Áreas de actuação</p> */}
                    <div className='flex items-center gap-6'>
                        <div className='w-6 h-0.5 bg-[#1C2F45]' />
                        <p className='text-xl font-normal text-[#1C2F45]'> Porque nos escolher?</p>
                    </div>
                    <h2 className='text-2xl font-medium text-[#1C2F45]'>Nossos <br />Diferenciais</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-4 py-5">
                    <Card size="sm" className="relative w-full rounded-none border-0 shadow-none">
                        <CardHeader>
                            <div className="flex">
                                <MonitorSmartphone size={40} strokeWidth={0.9} className="text-[#B69A62]" />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <CardTitle className="text-[#1C2F45]">Atendimento Digital e Presencial</CardTitle>
                        </CardContent>
                    </Card>

                    <Card size="sm" className="relative w-full rounded-none border-0 shadow-none">
                        <CardHeader>
                            <div className="flex">
                                <MessageCircleMore size={40} strokeWidth={0.9} className="text-[#B69A62]" />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <CardTitle className="text-[#1C2F45]">Comunicação Clara e Orientação Prática</CardTitle>
                        </CardContent>
                    </Card>

                    <Card size="sm" className="relative w-full rounded-none border-0 shadow-none">
                        <CardHeader>
                            <div className="flex">
                                <FileBadge size={40} strokeWidth={0.9} className="text-[#B69A62]" />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <CardTitle className="text-[#1C2F45]">Experiência em Matéria Regulada e Documental</CardTitle>
                        </CardContent>
                    </Card>

                    <Card size="sm" className="relative w-full rounded-none border-0 shadow-none">
                        <CardHeader>
                            <div className="flex">
                                <ChartNoAxesCombined size={40} strokeWidth={0.9} className="text-[#B69A62]" />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <CardTitle className="text-[#1C2F45]"> Acompanhamento Estratégico e Contínuo</CardTitle>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>

    )
}