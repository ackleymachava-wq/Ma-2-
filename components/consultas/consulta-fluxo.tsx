"use client";

import { useEffect, useRef, useState } from "react";
import RequestForm, { type ConsultaCriadaPayload } from "@/components/request-form";
import AreaReservadaConsulta, {
  type ConsultaOpcaoView,
  type MudancaExemploView,
  type PedidoConsultaResumo,
} from "@/components/consultas/area-reservada-consulta";

export type PropostaViewData = {
  opcoes: ConsultaOpcaoView[];
  mudancaExemplo: MudancaExemploView;
  duracaoMaximaMinutos: number;
  prestadorPrevisto: string;
};

type Props = {
  pedidoInicial?: PedidoConsultaResumo | null;
  propostaInicial?: PropostaViewData | null;
};

/**
 * Mantém os 3 passos (1. Pedido -> 2. Detalhes e proposta -> 3. Checkout)
 * no mesmo contentor, sem recarregar página nem saltar para o topo/fundo.
 */
export default function ConsultaFluxo({
  pedidoInicial = null,
  propostaInicial = null,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pedido, setPedido] = useState<PedidoConsultaResumo | null>(pedidoInicial);
  const [proposta, setProposta] = useState<PropostaViewData | null>(propostaInicial);
  const [formValues, setFormValues] = useState<Record<string, string>>({});
  const [modo, setModo] = useState<"PEDIDO" | "PROPOSTA">(
    pedidoInicial && propostaInicial ? "PROPOSTA" : "PEDIDO"
  );
  const [etapaProposta, setEtapaProposta] = useState<"DETALHES" | "CHECKOUT">("DETALHES");
  const prevTransitionKey = useRef<string>(`${modo}:${etapaProposta}`);

  useEffect(() => {
    const key = `${modo}:${etapaProposta}`;
    if (prevTransitionKey.current === key) return;
    prevTransitionKey.current = key;

    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    // Só alinha o topo do cartão abaixo da barra fixa quando saiu fora do ecrã.
    if (rect.top < 72 || rect.top > window.innerHeight - 160) {
      el.scrollIntoView({ behavior: "instant", block: "start" });
    }
  }, [modo, etapaProposta]);

  function handleConsultaCriada(payload: ConsultaCriadaPayload) {
    setPedido(payload.pedido);
    setProposta(payload.proposta);
    setFormValues(payload.valoresFormulario);
    setEtapaProposta("DETALHES");
    setModo("PROPOSTA");
  }

  function handleCorrigirPedido() {
    setEtapaProposta("DETALHES");
    setModo("PEDIDO");
  }

  async function handleNovoPedido() {
    await fetch("/api/consultas/aceder", { method: "DELETE" }).catch(() => undefined);
    setPedido(null);
    setProposta(null);
    setFormValues({});
    setEtapaProposta("DETALHES");
    setModo("PEDIDO");
  }

  return (
    <div ref={containerRef} id="consulta-fluxo" className="scroll-mt-24">
      {modo === "PEDIDO" || !pedido || !proposta ? (
        <RequestForm
          kind="consulta"
          defaultValues={formValues}
          onConsultaCriada={handleConsultaCriada}
        />
      ) : (
        <AreaReservadaConsulta
          opcoes={proposta.opcoes}
          mudancaExemplo={proposta.mudancaExemplo}
          duracaoMaximaMinutos={proposta.duracaoMaximaMinutos}
          prestadorPrevisto={proposta.prestadorPrevisto}
          pedidoInicial={pedido}
          dadosFormulario={formValues}
          etapaInicial={etapaProposta}
          onEtapaChange={setEtapaProposta}
          onCorrigirPedido={handleCorrigirPedido}
          onNovoPedido={handleNovoPedido}
        />
      )}
    </div>
  );
}
