import { Suspense } from "react";
import { cookies } from "next/headers";
import { ServicePageLayout } from "@/components/pages/service-page-layout";
import ConsultaFluxo from "@/components/consultas/consulta-fluxo";
import {
  CONSULTA_COOKIE_NAME,
  CONSULTA_SESSION_COOKIE_NAME,
  lerSessaoPedido,
  obterPedidoPorReferencia,
} from "@/lib/consultas/pedidos-store.server";
import { buildPropostaViewData } from "@/lib/consultas/proposta-view.server";

export const metadata = {
  title: "Marcar consulta | NHAMPULE",
  description:
    "Indique o tema que pretende esclarecer e a sua disponibilidade. Confirmaremos consigo a data, a hora e a forma de atendimento.",
};

async function ConsultaFluxoLoader() {
  const cookieStore = await cookies();
  const sessaoToken = cookieStore.get(CONSULTA_SESSION_COOKIE_NAME)?.value ?? "";
  const refCookie = cookieStore.get(CONSULTA_COOKIE_NAME)?.value ?? "";
  const pedidoInicial =
    (sessaoToken ? lerSessaoPedido(sessaoToken) : null) ??
    (refCookie ? obterPedidoPorReferencia(refCookie) : null);

  // Só carrega os dados da proposta quando já existe um pedido reconhecido automaticamente
  const propostaInicial = pedidoInicial ? buildPropostaViewData() : null;

  return (
    <ConsultaFluxo
      pedidoInicial={pedidoInicial}
      propostaInicial={propostaInicial}
    />
  );
}

export default function Page() {
  return (
    <ServicePageLayout
      showSectionLogo
      eyebrow="NHAMPULE"
      title="Marcar consulta"
      description="Indique o tema que pretende esclarecer e a sua disponibilidade. Confirmaremos consigo a data, a hora e a forma de atendimento."
    >
      <section className="px-6 py-12 md:px-10 md:py-16">
        <div className="mx-auto max-w-4xl">
          <Suspense fallback={<ConsultaFluxo />}>
            <ConsultaFluxoLoader />
          </Suspense>
        </div>
      </section>
    </ServicePageLayout>
  );
}
