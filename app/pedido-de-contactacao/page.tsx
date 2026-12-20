import { ServicePageLayout } from "@/components/pages/service-page-layout";
import RequestForm from "@/components/request-form";
export const metadata={title:"O seu pedido | NHAMPULE",description:"Como podemos contactá-lo?"};
export default function Page({ sectionMode = false }: { sectionMode?: boolean }){return <ServicePageLayout showSectionLogo compact={sectionMode} headingLevel={sectionMode ? "h2" : "h1"} eyebrow="NHAMPULE" title="O seu pedido" description="Como podemos contactá-lo?"><section className="px-6 py-24 md:px-10"><div className="mx-auto max-w-4xl"><RequestForm kind="contacto" /></div></section></ServicePageLayout>}
