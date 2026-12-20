import { ServicePageLayout } from "@/components/pages/service-page-layout";
import RequestForm from "@/components/request-form";
export const metadata={title:"Marcar consulta | NHAMPULE",description:"Indique o tema que pretende esclarecer e a sua disponibilidade. Confirmaremos consigo a data, a hora e a forma de atendimento."};
export default function Page(){return <ServicePageLayout showSectionLogo eyebrow="NHAMPULE" title="Marcar consulta" description="Indique o tema que pretende esclarecer e a sua disponibilidade. Confirmaremos consigo a data, a hora e a forma de atendimento." primaryLabel="Preencher o pedido" primaryHref="#primeiro-campo"><section className="px-6 py-24 md:px-10"><div className="mx-auto max-w-4xl"><RequestForm kind="consulta" /></div></section></ServicePageLayout>}
