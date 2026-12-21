import { Suspense } from "react";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Lock } from "lucide-react";
import { ServicePageLayout } from "@/components/pages/service-page-layout";
import ConsultaFluxo from "@/components/consultas/consulta-fluxo";
import {
  CONSULTA_COOKIE_NAME,
  CONSULTA_SESSION_COOKIE_NAME,
  lerSessaoPedido,
  obterPedidoPorReferencia,
} from "@/lib/consultas/pedidos-store.server";
import { buildPropostaViewData } from "@/lib/consultas/proposta-view.server";

export const metadata: Metadata = {
  title: "Área Reservada — Consulta e Pagamento | NHAMPULE",
  description: "Consulta privada da proposta de honorários e acompanhamento de pagamento.",
  robots: {
    index: false,
    follow: false,
  },
};

async function AreaReservadaConsultaLoader() {
  const cookieStore = await cookies();
  const sessaoToken = cookieStore.get(CONSULTA_SESSION_COOKIE_NAME)?.value ?? "";
  const refCookie = cookieStore.get(CONSULTA_COOKIE_NAME)?.value ?? "";
  const pedidoInicial =
    (sessaoToken ? lerSessaoPedido(sessaoToken) : null) ??
    (refCookie ? obterPedidoPorReferencia(refCookie) : null);

  // Sem pedido reconhecido automaticamente, segue directamente para /marcar-consulta
  // (sem ecrã de bloqueio a pedir email e referência).
  if (!pedidoInicial) {
    redirect("/marcar-consulta");
  }

  const proposta = buildPropostaViewData();

  return (
    <ConsultaFluxo
      pedidoInicial={pedidoInicial}
      propostaInicial={proposta}
    />
  );
}

export default function AreaReservadaConsultaPage() {
  return (
    <ServicePageLayout
      showSectionLogo
      eyebrow="Marcar consulta"
      title="Detalhes da consulta e proposta"
      description="Consulte os honorários, prazos e condições da sua opção de atendimento. Depois de confirmar, seguirá para o checkout."
      icon={<Lock size={54} strokeWidth={1} />}
    >
      <section className="px-6 py-12 md:px-10 md:py-16">
        <div className="mx-auto max-w-4xl">
          <Suspense
            fallback={
              <div className="mx-auto max-w-3xl bg-white p-8 text-sm text-slate-600">
                A carregar detalhes da consulta...
              </div>
            }
          >
            <AreaReservadaConsultaLoader />
          </Suspense>
        </div>
      </section>
    </ServicePageLayout>
  );
}
