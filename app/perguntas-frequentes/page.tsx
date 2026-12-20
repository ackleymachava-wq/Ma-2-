import FAQPageClient from "@/components/faq-page-client";
export const metadata={title:"Perguntas frequentes | NHAMPULE",description:"Perguntas frequentes do escritório NHAMPULE."};
export default function Page({ sectionMode = false }: { sectionMode?: boolean }){return <FAQPageClient sectionMode={sectionMode}/>}
