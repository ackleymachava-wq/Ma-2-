"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Copy,
  CreditCard,
  FileText,
  Landmark,
  Mail,
  RefreshCw,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

export type ConsultaOpcaoView = {
  codigo: "VN" | "VU" | "PN" | "PU";
  modalidade: "VIDEO" | "PRESENCIAL";
  modalidadeLabel: string;
  prioridade: "NORMAL" | "URGENTE";
  prioridadeLabel: string;
  prazoHorasCorridas: number;
  honorariosCentavos: number;
  limiteProvisaoCentavos: number;
  provisaoSugeridaCentavos: number;
  saldoSugeridoCentavos: number;
  honorariosFmt: string;
  provisaoFmt: string;
  saldoFmt: string;
  meios: {
    codigo: "TRANSFERENCIA" | "MPESA" | "EMOLA" | "CARTAO";
    nome: string;
    activo: boolean;
    aptoParaUrgente: boolean;
    disponivelParaPrioridade: boolean;
    motivoIndisponibilidade?: string;
  }[];
};

export type MudancaExemploView = {
  anterior: "PN";
  novo: "VN";
  honorariosFmt: string;
  provisaoAnteriorFmt: string;
  limiteNovoFmt: string;
  devolverAntesFmt: string;
  saldoFinalFmt: string;
};

type EstadoFluxo =
  | "PROVISAO"
  | "A_VERIFICAR"
  | "RESERVA_CONFIRMADA"
  | "SALDO"
  | "LIQUIDADA"
  | "FALHOU_SEM_DEBITO"
  | "REVISAO"
  | "EM_DEVOLUCAO"
  | "DEVOLVIDA";

type EtapaCliente = "DETALHES" | "CHECKOUT";

export type PedidoConsultaResumo = {
  referencia: string;
  codigoOpcao: ConsultaOpcaoView["codigo"];
  modalidade: "VIDEO" | "PRESENCIAL";
  prioridade: "NORMAL" | "URGENTE";
  dataPreferida: string;
  periodoPreferido: string;
  prazoLegal: string;
  alertaUrgencia: boolean;
  criadoEm: string;
  estadoInterno: "AGUARDA_VERIFICACAO" | "PROPOSTA_DISPONIVEL";
};

type Props = {
  opcoes: ConsultaOpcaoView[];
  mudancaExemplo: MudancaExemploView;
  duracaoMaximaMinutos: number;
  prestadorPrevisto: string;
  pedidoInicial?: PedidoConsultaResumo | null;
  dadosFormulario?: Record<string, string>;
  etapaInicial?: EtapaCliente;
  onEtapaChange?: (etapa: EtapaCliente) => void;
  onCorrigirPedido?: () => void;
  onNovoPedido?: () => void;
};

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex w-full sm:w-auto items-center justify-center gap-2 border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#172B46] transition hover:border-[#B69A62]"
    >
      {copied ? <Check size={14} className="text-emerald-700" /> : <Copy size={14} />}
      {copied ? "Copiado" : `Copiar ${label}`}
    </button>
  );
}

function StepBar({ etapa }: { etapa: EtapaCliente }) {
  const isCheckout = etapa === "CHECKOUT";
  return (
    <div className="flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A58A55]">
        {isCheckout ? "Passo 3 de 3 · Checkout" : "Passo 2 de 3 · Detalhes e proposta"}
      </p>
      <ol className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
        <li className="text-emerald-700">1. Pedido</li>
        <li aria-hidden="true">/</li>
        <li className={isCheckout ? "text-emerald-700" : "font-semibold text-[#172B46]"}>
          2. Detalhes e proposta
        </li>
        <li aria-hidden="true">/</li>
        <li className={isCheckout ? "font-semibold text-[#172B46]" : ""}>3. Checkout</li>
      </ol>
    </div>
  );
}

export default function AreaReservadaConsulta({
  opcoes,
  mudancaExemplo,
  duracaoMaximaMinutos,
  prestadorPrevisto,
  pedidoInicial = null,
  dadosFormulario = {},
  etapaInicial = "DETALHES",
  onEtapaChange,
  onCorrigirPedido,
  onNovoPedido,
}: Props) {
  const router = useRouter();
  const [pedidoAtivo] = useState<PedidoConsultaResumo | null>(pedidoInicial);
  const [etapa, setEtapaState] = useState<EtapaCliente>(etapaInicial);
  const [codigoAtivo, setCodigoAtivo] = useState<ConsultaOpcaoView["codigo"]>(
    pedidoInicial?.codigoOpcao ?? "VN"
  );
  const [estado, setEstado] = useState<EstadoFluxo>("PROVISAO");
  const [mostrarMudancaPnVn, setMostrarMudancaPnVn] = useState(false);
  const [faltaSalaOuImpedimento, setFaltaSalaOuImpedimento] = useState(false);

  function mudarEtapa(nova: EtapaCliente) {
    setEtapaState(nova);
    onEtapaChange?.(nova);
  }
  const [tentativaEmCurso, setTentativaEmCurso] = useState(false);
  const [testeInternoAberto, setTesteInternoAberto] = useState(false);
  const [finalizando, setFinalizando] = useState(false);
  const [finalizadoMsg, setFinalizadoMsg] = useState("");
  const [finalizadoErro, setFinalizadoErro] = useState("");
  const [finalizadoDestino, setFinalizadoDestino] = useState("consultas@nhampule.com");

  // Duas caixas de aceitação separadas e desmarcadas por defeito
  const [aceitaCondicoes, setAceitaCondicoes] = useState(false);
  const [aceitaInicioAntecipado, setAceitaInicioAntecipado] = useState(false);
  const [exigeRegimeConsumo, setExigeRegimeConsumo] = useState(true);
  const [acaoPropostaFeedback, setAcaoPropostaFeedback] = useState("");
  const [consultaEstadoMsg, setConsultaEstadoMsg] = useState("");

  async function handleFinalizarPedido() {
    if (finalizando || finalizadoMsg) return;
    setFinalizadoErro("");
    setFinalizando(true);
    try {
      const response = await fetch("/api/consultas/finalizar", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          referencia: referenciaFase,
          nome: dadosFormulario.nome || "",
          email: dadosFormulario.email || "",
          telefone: dadosFormulario.telefone || "",
          tema: dadosFormulario.tema || "",
          atendimento: opcao.modalidade,
          prioridade: opcao.prioridade,
          data: dadosFormulario.data || pedidoAtivo?.dataPreferida || "",
          periodo: dadosFormulario.periodo || pedidoAtivo?.periodoPreferido || "",
          prazo_legal: dadosFormulario.prazo_legal || pedidoAtivo?.prazoLegal || "",
          aceitaCondicoes,
          aceitaInicioAntecipado,
          exigeRegimeConsumo,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result?.ok !== true) {
        setFinalizadoErro(
          typeof result?.erro === "string"
            ? result.erro
            : "Não foi possível enviar o pedido automaticamente neste momento. Os seus dados foram mantidos; por favor, tente novamente ou contacte consultas@nhampule.com · +258 84 448 6666."
        );
        return;
      }
      if (typeof result.destino === "string" && result.destino) {
        setFinalizadoDestino(result.destino);
      }
      setFinalizadoMsg(
        typeof result.mensagem === "string"
          ? result.mensagem
          : `O seu pedido ${referenciaFase} foi finalizado e enviado automaticamente para consultas@nhampule.com.`
      );
    } catch {
      setFinalizadoErro(
        "Não foi possível enviar o pedido automaticamente neste momento. Os seus dados foram mantidos; por favor, tente novamente ou contacte consultas@nhampule.com · +258 84 448 6666."
      );
    } finally {
      setFinalizando(false);
    }
  }

  const opcao = opcoes.find((o) => o.codigo === codigoAtivo) ?? opcoes[0];
  const isUrgente = opcao.prioridade === "URGENTE";
  const isSaldo = estado === "SALDO";
  const pendenteBloqueado = estado === "A_VERIFICAR" || estado === "REVISAO";

  const baseRef = pedidoAtivo?.referencia ?? "NH-2026-842190";
  const referenciaFase =
    estado === "SALDO" || estado === "LIQUIDADA"
      ? `${baseRef}-${opcao.codigo}-S2`
      : `${baseRef}-${opcao.codigo}-P1`;
  const dataHoraProposta = pedidoAtivo?.dataPreferida
    ? `${pedidoAtivo.dataPreferida}${pedidoAtivo.periodoPreferido ? ` (${pedidoAtivo.periodoPreferido})` : ""}`
    : "24 de Dezembro de 2026, às 10:00";
  const expiracaoProposta = "22 de Dezembro de 2026, às 18:00";
  const valorAtualFmt = isSaldo ? opcao.saldoFmt : opcao.provisaoFmt;

  const aceitacaoValida =
    isSaldo || (aceitaCondicoes && (!exigeRegimeConsumo || aceitaInicioAntecipado));

  const meiosExternosAptosUrgente = opcao.meios.filter(
    (m) => m.codigo !== "TRANSFERENCIA" && m.aptoParaUrgente
  );
  const mostrarOpcaoExterna = !isUrgente || meiosExternosAptosUrgente.length > 0;
  const meiosVisiveis = opcao.meios.filter(
    (m) => m.codigo === "TRANSFERENCIA" || (!isUrgente || m.aptoParaUrgente)
  );
  const existeAlgumMeioActivo = meiosVisiveis.some((m) => m.disponivelParaPrioridade);

  async function handleSair() {
    if (onNovoPedido) {
      await onNovoPedido();
      return;
    }
    await fetch("/api/consultas/aceder", { method: "DELETE" }).catch(() => undefined);
    router.push("/marcar-consulta");
  }

  function handleConfirmarParaCheckout() {
    if (faltaSalaOuImpedimento || pendenteBloqueado) return;
    if (!aceitacaoValida) {
      setAcaoPropostaFeedback(
        "Assinale as caixas de aceitação acima para confirmar os detalhes e seguir para o checkout."
      );
      return;
    }
    setAcaoPropostaFeedback("");
    mudarEtapa("CHECKOUT");
  }

  function handleSimularTentativa(canal: "TRANSFERENCIA" | "PRESTADOR") {
    if (faltaSalaOuImpedimento || tentativaEmCurso || pendenteBloqueado) return;
    if (!aceitacaoValida) {
      setAcaoPropostaFeedback(
        "Para avançar, assinale as caixas de aceitação obrigatórias (ou escolha data posterior a sete dias / desistência sem cobrança)."
      );
      return;
    }
    setTentativaEmCurso(true);
    setAcaoPropostaFeedback(
      canal === "TRANSFERENCIA"
        ? "Simulação: aviso de transferência registado. O pagamento só é confirmado após conferência do crédito em conta pelo escritório."
        : `Simulação: redireccionamento para a página segura do prestador (${prestadorPrevisto}) bloqueado até activação da integração.`
    );
    setConsultaEstadoMsg("");
    setEstado("A_VERIFICAR");
    setTentativaEmCurso(false);
  }

  function handleConsultarEstado() {
    setConsultaEstadoMsg(
      "Simulação: estado consultado no servidor — nenhuma confirmação real recebida enquanto a integração com debito.co.mz não estiver activa."
    );
  }

  function trocarOpcao(novoCodigo: ConsultaOpcaoView["codigo"]) {
    setCodigoAtivo(novoCodigo);
    setMostrarMudancaPnVn(false);
    setFaltaSalaOuImpedimento(false);
    setEstado("PROVISAO");
    setAceitaCondicoes(false);
    setAceitaInicioAntecipado(false);
    setAcaoPropostaFeedback("");
    setConsultaEstadoMsg("");
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div className="bg-white p-7 md:p-10">
        <StepBar etapa={etapa} />

        {/* Confirmação exacta do PDF quando há pedido submetido */}
        {pedidoAtivo && (
          <div className="mt-6 border-l-2 border-emerald-600 bg-emerald-50/50 px-4 py-3.5 text-sm leading-6 text-[#172B46]">
            <p>
              Recebemos o seu pedido <strong>{pedidoAtivo.referencia}</strong>. Aguarde a
              confirmação. O pedido não suspende prazos legais.
            </p>
            {(pedidoAtivo.alertaUrgencia || pedidoAtivo.prazoLegal) && (
              <p className="mt-1 text-xs text-slate-700">
                {pedidoAtivo.alertaUrgencia ? "Alerta de urgência registado para o escritório." : ""}
                {pedidoAtivo.alertaUrgencia && pedidoAtivo.prazoLegal ? " " : ""}
                {pedidoAtivo.prazoLegal ? `Prazo legal indicado: ${pedidoAtivo.prazoLegal}.` : ""}
              </p>
            )}
          </div>
        )}

        {/* PASSO 2 — DETALHES E CONFIRMAÇÃO DA PROPOSTA (visão limpa para o lead) */}
        {etapa === "DETALHES" && (
          <div className="mt-7">
            <div className="flex flex-col gap-2 border-b border-slate-100 pb-6 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                  {opcao.codigo} · {opcao.modalidadeLabel} · {opcao.prioridadeLabel}
                </p>
                <h2 className="mt-1.5 text-2xl font-semibold text-[#172B46]">
                  Consulta {opcao.modalidadeLabel} — {opcao.prioridadeLabel}
                </h2>
              </div>
              <p className="text-sm font-medium text-slate-600">Ref. {referenciaFase}</p>
            </div>

            {/* Resumo claro e escaneável dos valores e prazo do PDF */}
            <dl className="mt-6 grid gap-5 border-b border-slate-100 pb-6 sm:grid-cols-2">
              <div className="bg-[#F8F8F6] p-4">
                <dt className="text-xs uppercase tracking-wider text-slate-500">
                  Honorários totais
                </dt>
                <dd className="mt-1 text-2xl font-semibold text-[#172B46]">
                  {opcao.honorariosFmt} MT
                </dd>
              </div>
              <div className="bg-[#F8F8F6] p-4">
                <dt className="text-xs uppercase tracking-wider text-slate-500">
                  Provisão a pagar agora (até 50%)
                </dt>
                <dd className="mt-1 text-2xl font-semibold text-[#A58A55]">
                  {isSaldo ? "0" : opcao.provisaoFmt} MT
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-slate-500">
                  Saldo após a consulta
                </dt>
                <dd className="mt-1 text-base font-semibold text-[#172B46]">
                  {opcao.saldoFmt} MT
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-slate-500">
                  Prazo e duração
                </dt>
                <dd className="mt-1 text-base font-semibold text-[#172B46]">
                  Até {opcao.prazoHorasCorridas} h · {duracaoMaximaMinutos} min
                </dd>
              </div>
            </dl>

            <div className="mt-6 space-y-2 border-l-2 border-[#B69A62] pl-5 text-sm leading-7 text-[#172B46]">
              <p>
                {dataHoraProposta}, hora de Maputo. Até {duracaoMaximaMinutos} minutos para uma
                questão.
              </p>
              <p>
                Validade até {expiracaoProposta}. Atendimento até {opcao.prazoHorasCorridas} h após
                confirmar a provisão.
              </p>
              {opcao.modalidade === "PRESENCIAL" && (
                <p className="text-slate-600">
                  Inclui custos ordinários de sala e deslocação. Sem taxa de reserva. As indicações
                  de acesso ao domicílio profissional na Cidade de Maputo são enviadas em privado.
                </p>
              )}
              {opcao.modalidade === "VIDEO" && (
                <p className="text-slate-600">
                  Sem taxa de reserva. A ligação privada de videoconferência é enviada após
                  confirmação da provisão.
                </p>
              )}
            </div>

            {faltaSalaOuImpedimento && (
              <div className="mt-6 border border-amber-200 bg-amber-50 p-5 text-sm leading-7 text-[#172B46]">
                <div className="flex items-start gap-3">
                  <AlertTriangle size={20} className="mt-0.5 shrink-0 text-amber-700" />
                  <p>
                    <strong>Sem vaga ou impedimento detectado.</strong>{" "}
                    {opcao.modalidade === "PRESENCIAL"
                      ? "Sem disponibilidade de sala ou havendo impedimento, não cobrar provisão. Proponha nova data e obtenha aceitação antes de cobrar."
                      : "Sem disponibilidade na agenda ou havendo impedimento, não cobrar provisão. Proponha nova data e obtenha aceitação antes de cobrar."}
                  </p>
                </div>
              </div>
            )}

            {/* Informação legal e institucional compacta */}
            <dl className="mt-7 grid gap-5 border-t border-slate-100 pt-6 text-xs leading-6 text-slate-600 sm:grid-cols-2">
              <div>
                <dt className="font-semibold uppercase tracking-wider text-[#172B46]">
                  Identificação profissional
                </dt>
                <dd className="mt-1">
                  Paulino Nhampule, Advogado · OAM n.º 1468 · Exercício individual · Maputo
                </dd>
              </div>
              <div>
                <dt className="font-semibold uppercase tracking-wider text-[#172B46]">
                  Contactos e reclamações
                </dt>
                <dd className="mt-1">consultas@nhampule.com · +258 84 448 6666</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="font-semibold uppercase tracking-wider text-[#172B46]">
                  Cancelamento e privacidade
                </dt>
                <dd className="mt-1">
                  Até ao início do serviço, pode remarcar ou cancelar com devolução integral da
                  provisão. Se não pudermos atendê-lo, pode escolher nova data ou a devolução.{" "}
                  <Link href="/politica-de-privacidade" className="underline underline-offset-4">
                    Política de Privacidade
                  </Link>
                  .
                </dd>
              </div>
            </dl>

            {/* Duas caixas de aceitação obrigatórias e desmarcadas */}
            {!isSaldo && (
              <div className="mt-7 space-y-4 border-t border-slate-100 pt-6">
                <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-[#172B46]">
                  <input
                    type="checkbox"
                    checked={aceitaCondicoes}
                    onChange={(e) => {
                      setAceitaCondicoes(e.target.checked);
                      setAcaoPropostaFeedback("");
                    }}
                    disabled={pendenteBloqueado}
                    className="mt-1 h-4 w-4 shrink-0 accent-[#172B46]"
                  />
                  <span>
                    Aceito o âmbito, o prazo, os honorários e as condições de cancelamento.
                  </span>
                </label>

                {exigeRegimeConsumo && (
                  <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-[#172B46]">
                    <input
                      type="checkbox"
                      checked={aceitaInicioAntecipado}
                      onChange={(e) => {
                        setAceitaInicioAntecipado(e.target.checked);
                        setAcaoPropostaFeedback("");
                      }}
                      disabled={pendenteBloqueado}
                      className="mt-1 h-4 w-4 shrink-0 accent-[#172B46]"
                    />
                    <span>
                      Solicito o início do serviço antes de decorridos sete dias. Compreendo que,
                      iniciado o serviço com o meu consentimento, pode deixar de se aplicar o
                      direito de cancelamento previsto para esse período.
                    </span>
                  </label>
                )}

                <p className="pl-7 text-xs leading-6 text-slate-500">
                  Lei n.º 3/2017, artigos 44.º a 46.º: sem este consentimento para início
                  antecipado, oferecemos data posterior aos sete dias ou desistência sem cobrança.
                </p>
              </div>
            )}

            {acaoPropostaFeedback && (
              <p role="alert" className="mt-5 text-sm font-medium text-red-700">
                {acaoPropostaFeedback}
              </p>
            )}

            {/* CTA principal único + acções secundárias discretas */}
            <div className="mt-8 space-y-4">
              <button
                type="button"
                disabled={faltaSalaOuImpedimento || pendenteBloqueado}
                onClick={handleConfirmarParaCheckout}
                className="inline-flex w-full items-center justify-center gap-2 bg-[#172B46] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#B69A62] hover:text-[#172B46] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Confirmar e ir para o checkout
                <ArrowRight size={16} />
              </button>

              <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
                  {onCorrigirPedido ? (
                    <button
                      type="button"
                      onClick={onCorrigirPedido}
                      className="inline-flex items-center gap-1.5 text-left text-xs font-semibold text-slate-600 underline underline-offset-4 hover:text-[#172B46]"
                    >
                      <ArrowLeft size={13} />
                      Corrigir pedido
                    </button>
                  ) : (
                    <Link
                      href="/marcar-consulta"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 underline underline-offset-4 hover:text-[#172B46]"
                    >
                      <ArrowLeft size={13} />
                      Corrigir pedido
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      setAcaoPropostaFeedback(
                        "Resumo da proposta guardado nesta sessão (versão 1)."
                      )
                    }
                    className="text-left text-xs font-semibold text-slate-600 underline underline-offset-4 hover:text-[#172B46]"
                  >
                    Guardar proposta
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setAcaoPropostaFeedback("Proposta recusada sem qualquer cobrança.")
                    }
                    className="text-left text-xs font-semibold text-slate-600 underline underline-offset-4 hover:text-[#172B46]"
                  >
                    Recusar
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleSair}
                  className="text-left text-xs font-medium text-slate-400 underline underline-offset-4 hover:text-[#172B46]"
                >
                  Novo pedido
                </button>
              </div>
            </div>
          </div>
        )}

        {/* PASSO 3 — CHECKOUT (envio automático por email para consultas@nhampule.com) */}
        {etapa === "CHECKOUT" && (
          <div className="mt-7 space-y-6">
            {finalizadoMsg ? (
              <div className="space-y-5">
                <div className="border-b border-slate-100 pb-5">
                  <div className="flex items-center gap-2 text-emerald-700">
                    <CheckCircle2 size={20} />
                    <p className="text-xs font-semibold uppercase tracking-[0.16em]">
                      Pedido finalizado
                    </p>
                  </div>
                  <h2 className="mt-2 text-2xl font-semibold text-[#172B46]">
                    Pedido enviado automaticamente
                  </h2>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{finalizadoMsg}</p>
                </div>

                <dl className="grid gap-4 bg-[#F8F8F6] p-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-slate-500">Referência</dt>
                    <dd className="mt-1 font-semibold text-[#172B46]">{referenciaFase}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-slate-500">Destino</dt>
                    <dd className="mt-1 font-semibold text-[#172B46]">{finalizadoDestino}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-slate-500">Consulta</dt>
                    <dd className="mt-1 font-semibold text-[#172B46]">
                      {opcao.modalidadeLabel} — {opcao.prioridadeLabel}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-slate-500">
                      Provisão prevista
                    </dt>
                    <dd className="mt-1 font-semibold text-[#A58A55]">{opcao.provisaoFmt} MT</dd>
                  </div>
                </dl>

                <p className="border-l-2 border-[#B69A62] pl-4 text-sm leading-7 text-slate-600">
                  O escritório irá verificar a agenda, eventuais conflitos
                  {opcao.modalidade === "PRESENCIAL" ? " e a disponibilidade da sala" : ""} antes de
                  confirmar a consulta e combinar os próximos passos em privado. O envio do pedido
                  não suspende prazos legais.
                </p>

                <div className="flex gap-3 border-l-2 border-[#B69A62] bg-[#F8F8F6] p-4 text-sm leading-6 text-slate-600">
                  <ShieldCheck size={20} className="mt-0.5 shrink-0 text-[#B69A62]" />
                  <p>
                    <strong>Aviso de prevenção de fraude:</strong> Nunca lhe pediremos o PIN, a
                    palavra-passe ou códigos de confirmação. Se receber instruções de pagamento
                    diferentes das acordadas, suspenda a operação e confirme por um contacto do
                    escritório que já conheça.
                  </p>
                </div>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                  <Link
                    href="/"
                    className="inline-flex w-full sm:w-auto items-center justify-center bg-[#172B46] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#B69A62] hover:text-[#172B46]"
                  >
                    Voltar à página inicial
                  </Link>
                  <button
                    type="button"
                    onClick={handleSair}
                    className="inline-flex w-full sm:w-auto items-center justify-center border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#172B46] transition hover:border-[#B69A62]"
                  >
                    Novo pedido
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="border-b border-slate-100 pb-5">
                  <div className="flex items-center gap-2 text-emerald-700">
                    <CheckCircle2 size={18} />
                    <p className="text-xs font-semibold uppercase tracking-[0.16em]">
                      Detalhes confirmados
                    </p>
                  </div>
                  <h2 className="mt-2 text-2xl font-semibold text-[#172B46]">
                    Finalizar pedido de consulta
                  </h2>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    Ao finalizar, todos os campos preenchidos e os detalhes desta proposta serão
                    enviados automaticamente para <strong>consultas@nhampule.com</strong>, sem
                    precisar abrir o seu email.
                  </p>
                </div>

                <dl className="grid gap-4 bg-[#F8F8F6] p-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-slate-500">Referência</dt>
                    <dd className="mt-1 font-semibold text-[#172B46]">{referenciaFase}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-slate-500">Consulta</dt>
                    <dd className="mt-1 font-semibold text-[#172B46]">
                      {opcao.modalidadeLabel} — {opcao.prioridadeLabel}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-slate-500">
                      Honorários totais
                    </dt>
                    <dd className="mt-1 font-semibold text-[#172B46]">
                      {opcao.honorariosFmt} MT
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-slate-500">
                      Provisão prevista / Saldo
                    </dt>
                    <dd className="mt-1 font-semibold text-[#A58A55]">
                      {opcao.provisaoFmt} MT{" "}
                      <span className="font-normal text-slate-500">
                        · Saldo {opcao.saldoFmt} MT
                      </span>
                    </dd>
                  </div>
                  {dadosFormulario.nome && (
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-slate-500">Nome</dt>
                      <dd className="mt-1 font-medium text-[#172B46]">{dadosFormulario.nome}</dd>
                    </div>
                  )}
                  {(dadosFormulario.email || dadosFormulario.telefone) && (
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-slate-500">Contacto</dt>
                      <dd className="mt-1 font-medium text-[#172B46]">
                        {[dadosFormulario.email, dadosFormulario.telefone]
                          .filter(Boolean)
                          .join(" · ")}
                      </dd>
                    </div>
                  )}
                  {(dadosFormulario.data || pedidoAtivo?.dataPreferida) && (
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-slate-500">
                        Disponibilidade
                      </dt>
                      <dd className="mt-1 font-medium text-[#172B46]">{dataHoraProposta}</dd>
                    </div>
                  )}
                  {(dadosFormulario.prazo_legal || pedidoAtivo?.prazoLegal) && (
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-slate-500">
                        Prazo legal indicado
                      </dt>
                      <dd className="mt-1 font-medium text-[#172B46]">
                        {dadosFormulario.prazo_legal || pedidoAtivo?.prazoLegal}
                      </dd>
                    </div>
                  )}
                  {dadosFormulario.tema && (
                    <div className="sm:col-span-2">
                      <dt className="text-xs uppercase tracking-wider text-slate-500">
                        Tema breve
                      </dt>
                      <dd className="mt-1 whitespace-pre-line font-medium text-[#172B46]">
                        {dadosFormulario.tema}
                      </dd>
                    </div>
                  )}
                </dl>

                {finalizadoErro && (
                  <p role="alert" className="text-sm font-medium text-red-700">
                    {finalizadoErro}
                  </p>
                )}

                <div className="flex gap-3 border-l-2 border-[#B69A62] bg-[#F8F8F6] p-4 text-sm leading-6 text-slate-600">
                  <ShieldCheck size={20} className="mt-0.5 shrink-0 text-[#B69A62]" />
                  <div>
                    <p>
                      <strong>Aviso de prevenção de fraude:</strong> Nunca lhe pediremos o PIN, a
                      palavra-passe ou códigos de confirmação. Se receber instruções de pagamento
                      diferentes das acordadas, suspenda a operação e confirme por um contacto do
                      escritório que já conheça.
                    </p>
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-500">
                      <Mail size={13} />
                      Destino automático: consultas@nhampule.com · +258 84 448 6666
                    </p>
                  </div>
                </div>

                <div className="space-y-4 pt-1">
                  <button
                    type="button"
                    disabled={finalizando}
                    onClick={handleFinalizarPedido}
                    className="inline-flex w-full items-center justify-center gap-2 bg-[#172B46] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#B69A62] hover:text-[#172B46] disabled:cursor-wait disabled:opacity-60"
                  >
                    {finalizando ? "A enviar automaticamente..." : "Finalizar e enviar pedido"}
                    {!finalizando && <ArrowRight size={16} />}
                  </button>

                  <div className="flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="button"
                      disabled={finalizando}
                      onClick={() => mudarEtapa("DETALHES")}
                      className="inline-flex items-center gap-1.5 text-left text-xs font-semibold text-slate-600 underline underline-offset-4 hover:text-[#172B46]"
                    >
                      <ArrowLeft size={13} />
                      Voltar aos detalhes
                    </button>
                    <button
                      type="button"
                      disabled={finalizando}
                      onClick={handleSair}
                      className="text-left text-xs font-medium text-slate-400 underline underline-offset-4 hover:text-[#172B46]"
                    >
                      Novo pedido
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {/* Painel de testes interno do escritório — recolhido por defeito para não confundir leads */}
      <details
        open={testeInternoAberto}
        onToggle={(e) => setTesteInternoAberto(e.currentTarget.open)}
        className="border border-dashed border-slate-300 bg-white"
      >
        <summary className="flex cursor-pointer list-none items-center justify-between px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 hover:text-[#172B46]">
          <span>Área de testes interna (escritório · simulação)</span>
          <ChevronDown
            size={16}
            className={`transition-transform ${testeInternoAberto ? "rotate-180" : ""}`}
          />
        </summary>

        <div className="space-y-6 border-t border-dashed border-slate-200 p-6">
          <div className="text-xs leading-6 text-slate-600">
            <p>
              <strong>Ambiente de simulação · Sem pagamentos reais.</strong> Estes controlos servem
              apenas para validar as regras dos PDFs (VN/VU/PN/PU, falta de sala, mudança PN → VN,
              estados de pagamento e meios permitidos em urgência).
            </p>
            {pedidoAtivo && (
              <p className="mt-1">
                Passo 2 (escritório): verificar contacto, eventuais conflitos, agenda
                {pedidoAtivo.modalidade === "PRESENCIAL" ? " e sala" : ""} antes de «Reservar e
                enviar proposta».
              </p>
            )}
          </div>

          <div>
            <p className="text-xs text-slate-500">Opção de consulta (VN / VU / PN / PU):</p>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {opcoes.map((item) => (
                <button
                  key={item.codigo}
                  type="button"
                  onClick={() => trocarOpcao(item.codigo)}
                  className={`border px-3 py-2.5 text-xs font-semibold transition ${
                    !mostrarMudancaPnVn && codigoAtivo === item.codigo
                      ? "border-[#172B46] bg-[#172B46] text-white"
                      : "border-slate-200 bg-white text-[#172B46] hover:border-[#B69A62]"
                  }`}
                >
                  {item.codigo} · {item.modalidadeLabel} · {item.prioridadeLabel}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs text-slate-500">Simular estado do pagamento / proposta:</p>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:flex sm:flex-wrap">
              {(
                [
                  ["PROVISAO", "Provisão"],
                  ["A_VERIFICAR", "A verificar"],
                  ["RESERVA_CONFIRMADA", "Reserva confirmada"],
                  ["SALDO", "Saldo (após consulta)"],
                  ["LIQUIDADA", "Liquidada"],
                  ["FALHOU_SEM_DEBITO", "Falha sem débito"],
                  ["REVISAO", "Em revisão"],
                  ["EM_DEVOLUCAO", "Em devolução"],
                  ["DEVOLVIDA", "Devolvida"],
                ] as [EstadoFluxo, string][]
              ).map(([valor, label]) => (
                <button
                  key={valor}
                  type="button"
                  onClick={() => {
                    setMostrarMudancaPnVn(false);
                    setEstado(valor);
                    setAcaoPropostaFeedback("");
                    setConsultaEstadoMsg("");
                  }}
                  className={`border px-3 py-1.5 text-xs font-medium transition ${
                    !mostrarMudancaPnVn && estado === valor
                      ? "border-[#B69A62] bg-[#B69A62]/15 text-[#172B46]"
                      : "border-slate-200 bg-[#F8F8F6] text-slate-600 hover:border-[#B69A62]"
                  }`}
                >
                  {label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMostrarMudancaPnVn(true);
                  setFaltaSalaOuImpedimento(false);
                  setAcaoPropostaFeedback("");
                  setConsultaEstadoMsg("");
                }}
                className={`border px-3 py-1.5 text-xs font-medium transition ${
                  mostrarMudancaPnVn
                    ? "border-[#B69A62] bg-[#B69A62]/15 text-[#172B46]"
                    : "border-slate-200 bg-[#F8F8F6] text-slate-600 hover:border-[#B69A62]"
                }`}
              >
                Exemplo PN → VN
              </button>
              <button
                type="button"
                onClick={() => {
                  setFaltaSalaOuImpedimento((v) => !v);
                  setAcaoPropostaFeedback("");
                }}
                className={`border px-3 py-1.5 text-xs font-medium transition ${
                  faltaSalaOuImpedimento
                    ? "border-amber-400 bg-amber-50 text-amber-900"
                    : "border-slate-200 bg-[#F8F8F6] text-slate-600 hover:border-[#B69A62]"
                }`}
              >
                {faltaSalaOuImpedimento
                  ? "Com falta de sala / impedimento"
                  : "Simular falta de sala / impedimento"}
              </button>
              <button
                type="button"
                onClick={() => setExigeRegimeConsumo((v) => !v)}
                className="border border-slate-200 bg-[#F8F8F6] px-3 py-1.5 text-xs font-medium text-slate-600 hover:border-[#B69A62]"
              >
                {exigeRegimeConsumo
                  ? "Simular sem regime de consumo"
                  : "Simular com regime de consumo"}
              </button>
            </div>
          </div>

          {mostrarMudancaPnVn && (
            <div className="border border-slate-200 bg-[#F8F8F6] p-5 text-sm">
              <h3 className="font-semibold text-[#172B46]">
                Ajuste de modalidade: {mudancaExemplo.anterior} → {mudancaExemplo.novo}
              </h3>
              <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                <div>
                  <dt className="text-slate-500">Novos honorários (VN)</dt>
                  <dd className="font-semibold text-[#172B46]">{mudancaExemplo.honorariosFmt} MT</dd>
                </div>
                <div>
                  <dt className="text-slate-500">Provisão confirmada (PN)</dt>
                  <dd className="font-semibold text-[#172B46]">
                    {mudancaExemplo.provisaoAnteriorFmt} MT
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Limite máximo (50%)</dt>
                  <dd className="font-semibold text-[#172B46]">{mudancaExemplo.limiteNovoFmt} MT</dd>
                </div>
                <div>
                  <dt className="text-slate-500">Devolução antes da consulta</dt>
                  <dd className="font-semibold text-[#A58A55]">
                    {mudancaExemplo.devolverAntesFmt} MT
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-slate-500">Saldo após a consulta</dt>
                  <dd className="font-semibold text-[#172B46]">{mudancaExemplo.saldoFinalFmt} MT</dd>
                </div>
              </dl>
            </div>
          )}

          {/* Pré-visualização interna das regras de estado e pagamento (futuro checkout) */}
          <div className="space-y-4 border-t border-slate-200 pt-5">
            <h3 className="text-sm font-semibold text-[#172B46]">
              Pré-visualização interna de pagamento — {isSaldo ? "Saldo" : "Provisão"} ({valorAtualFmt}{" "}
              MT)
            </h3>

            {estado === "RESERVA_CONFIRMADA" && (
              <div className="border border-emerald-200 bg-emerald-50/60 p-4 text-sm text-[#172B46]">
                Recebemos <strong>{opcao.provisaoFmt} MT</strong>. A sua consulta está confirmada
                para {dataHoraProposta}, hora de Maputo.
              </div>
            )}
            {estado === "SALDO" && (
              <div className="border border-[#B69A62]/50 bg-[#F8F8F6] p-4 text-sm text-[#172B46]">
                <FileText size={16} className="mr-2 inline text-[#B69A62]" />
                A consulta terminou. Deduzida a provisão, o saldo a pagar é de{" "}
                <strong>{opcao.saldoFmt} MT</strong>. Sem cobrança na recepção nem débito automático.
              </div>
            )}
            {estado === "LIQUIDADA" && (
              <div className="border border-emerald-200 bg-emerald-50/60 p-4 text-sm text-[#172B46]">
                Pagamento concluído. O recibo está disponível na área reservada.
              </div>
            )}
            {estado === "FALHOU_SEM_DEBITO" && (
              <div className="border border-amber-200 bg-amber-50 p-4 text-sm text-[#172B46]">
                O pagamento não foi efectuado. Pode tentar novamente enquanto a proposta estiver
                válida.
              </div>
            )}
            {estado === "REVISAO" && (
              <div className="border border-amber-200 bg-amber-50 p-4 text-sm text-[#172B46]">
                A operação está em análise. Não volte a pagar. Para obter ajuda, indique a
                referência <strong>{referenciaFase}</strong> a consultas@nhampule.com.
              </div>
            )}
            {(estado === "EM_DEVOLUCAO" || estado === "DEVOLVIDA") && (
              <div className="border border-slate-200 bg-[#F8F8F6] p-4 text-sm text-[#172B46]">
                {estado === "EM_DEVOLUCAO"
                  ? `Solicitamos a devolução de ${opcao.provisaoFmt} MT. O prazo de crédito depende da instituição de pagamento.`
                  : `Devolução concluída: ${opcao.provisaoFmt} MT.`}
              </div>
            )}

            {faltaSalaOuImpedimento ? (
              <div className="border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                Sem vaga ou impedimento detectado — cobrança bloqueada.
              </div>
            ) : estado === "A_VERIFICAR" ? (
              <div className="space-y-4 border border-[#B69A62]/50 bg-[#F8F8F6] p-4 text-sm">
                <div className="flex items-start gap-2.5">
                  <Clock3 size={18} className="mt-0.5 shrink-0 text-[#B69A62]" />
                  <div>
                    <p className="font-semibold text-[#172B46]">
                      Estamos a verificar o pagamento. Não repita a operação.
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      Ajuda: ref. {referenciaFase} · consultas@nhampule.com
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleConsultarEstado}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-[#172B46] px-5 py-3 text-xs font-semibold text-white"
                >
                  <RefreshCw size={14} />
                  Consultar estado
                </button>
                {consultaEstadoMsg && (
                  <p role="status" className="text-xs text-slate-600">
                    {consultaEstadoMsg}
                  </p>
                )}
              </div>
            ) : (
              (estado === "PROVISAO" || estado === "SALDO" || estado === "FALHOU_SEM_DEBITO") && (
                <div className="space-y-4">
                  {!existeAlgumMeioActivo && (
                    <p className="text-xs text-slate-500">
                      Nenhum meio activo em produção (aguarda adesão e testes com{" "}
                      {prestadorPrevisto}).
                    </p>
                  )}

                  <div className="border border-slate-200 p-4">
                    <div className="flex items-center gap-2 font-semibold text-[#172B46] text-sm">
                      <Landmark size={16} className="text-[#B69A62]" />
                      Transferência bancária
                    </div>
                    <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                      <CopyButton value="[A validar / METIX]" label="conta" />
                      <CopyButton value={`${valorAtualFmt} MT`} label="valor" />
                      <CopyButton value={referenciaFase} label="referência" />
                    </div>
                    <button
                      type="button"
                      disabled={tentativaEmCurso}
                      onClick={() => handleSimularTentativa("TRANSFERENCIA")}
                      className="mt-3 w-full sm:w-auto bg-[#172B46] px-5 py-2.5 text-xs font-semibold text-white disabled:opacity-50"
                    >
                      Já transferi
                    </button>
                  </div>

                  {mostrarOpcaoExterna ? (
                    <div className="border border-slate-200 p-4">
                      <div className="flex items-center gap-2 font-semibold text-[#172B46] text-sm">
                        <Smartphone size={15} className="text-[#B69A62]" />
                        <CreditCard size={15} className="text-[#B69A62]" />
                        Carteira móvel ou cartão ({prestadorPrevisto})
                      </div>
                      <button
                        type="button"
                        disabled={tentativaEmCurso}
                        onClick={() => handleSimularTentativa("PRESTADOR")}
                        className="mt-3 w-full sm:w-auto bg-[#172B46] px-5 py-2.5 text-xs font-semibold text-white disabled:opacity-50"
                      >
                        Continuar para pagamento
                      </button>
                    </div>
                  ) : (
                    <div className="border border-amber-200 bg-amber-50 p-4 text-xs leading-6 text-amber-900">
                      Na provisão urgente, a opção externa ({prestadorPrevisto}) fica ocultada
                      enquanto não existirem meios com confirmação garantida dentro da validade da
                      vaga. Sem alternativa viável, não cobrar.
                    </div>
                  )}
                </div>
              )
            )}
          </div>
        </div>
      </details>
    </div>
  );
}
