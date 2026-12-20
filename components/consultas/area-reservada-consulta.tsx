"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Clock3,
  Copy,
  CreditCard,
  FileText,
  Landmark,
  Lock,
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

export default function AreaReservadaConsulta({
  opcoes,
  mudancaExemplo,
  duracaoMaximaMinutos,
  prestadorPrevisto,
  pedidoInicial = null,
}: Props) {
  const [pedidoAtivo, setPedidoAtivo] = useState<PedidoConsultaResumo | null>(pedidoInicial);
  const [autenticado, setAutenticado] = useState(Boolean(pedidoInicial));
  const [authContacto, setAuthContacto] = useState("");
  const [authRef, setAuthRef] = useState(pedidoInicial?.referencia ?? "");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [codigoAtivo, setCodigoAtivo] = useState<ConsultaOpcaoView["codigo"]>(
    pedidoInicial?.codigoOpcao ?? "VN"
  );
  const [estado, setEstado] = useState<EstadoFluxo>("PROVISAO");
  const [mostrarMudancaPnVn, setMostrarMudancaPnVn] = useState(false);
  const [faltaSalaOuImpedimento, setFaltaSalaOuImpedimento] = useState(false);
  const [tentativaEmCurso, setTentativaEmCurso] = useState(false);

  // Duas caixas de aceitação separadas e desmarcadas por defeito
  const [aceitaCondicoes, setAceitaCondicoes] = useState(false);
  const [aceitaInicioAntecipado, setAceitaInicioAntecipado] = useState(false);
  const [exigeRegimeConsumo, setExigeRegimeConsumo] = useState(true);
  const [acaoPropostaFeedback, setAcaoPropostaFeedback] = useState("");
  const [consultaEstadoMsg, setConsultaEstadoMsg] = useState("");

  const opcao = opcoes.find((o) => o.codigo === codigoAtivo) ?? opcoes[0];
  const isUrgente = opcao.prioridade === "URGENTE";
  const isSaldo = estado === "SALDO";
  const emPagamento = estado === "PROVISAO" || estado === "SALDO";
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

  async function handleSimularAcesso(e: React.FormEvent) {
    e.preventDefault();
    setAuthError("");
    if (!authContacto.trim() || !authRef.trim()) {
      setAuthError("Indique o seu correio electrónico ou telefone e a referência do pedido para entrar na área reservada.");
      return;
    }
    setAuthLoading(true);
    try {
      const response = await fetch("/api/consultas/aceder", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ referencia: authRef, contacto: authContacto }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result?.ok !== true || !result?.pedido) {
        setAuthError(
          typeof result?.erro === "string"
            ? result.erro
            : "Não foi possível validar o acesso com os dados indicados."
        );
        return;
      }
      const p = result.pedido as PedidoConsultaResumo;
      setPedidoAtivo(p);
      setCodigoAtivo(p.codigoOpcao);
      setAutenticado(true);
    } catch {
      setAuthError("Não foi possível validar o acesso neste momento.");
    } finally {
      setAuthLoading(false);
    }
  }

  function handleEntrarDemonstracao() {
    setAuthError("");
    setAutenticado(true);
  }

  async function handleSair() {
    await fetch("/api/consultas/aceder", { method: "DELETE" }).catch(() => undefined);
    setAutenticado(false);
    setPedidoAtivo(null);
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

  if (!autenticado) {
    return (
      <div className="mx-auto max-w-xl">
        <div className="border border-slate-200 bg-white p-7 md:p-10">
          <div className="flex items-center gap-3 text-[#172B46]">
            <Lock size={22} strokeWidth={1.5} className="text-[#B69A62]" />
            <h2 className="text-xl font-semibold">Acesso reservado à proposta</h2>
          </div>

          <p className="mt-4 text-sm leading-7 text-slate-600">
            Esta página é de acesso privado e exige autenticação do cliente. Cada ligação
            tem validade limitada e não permite consultar dados de terceiros.
          </p>

          <p className="mt-4 border-l-2 border-[#B69A62] bg-[#F8F8F6] px-4 py-3 text-xs leading-6 text-slate-600">
            <strong>Modo de simulação:</strong> A autenticação real e a integração de pagamentos
            com <strong>{prestadorPrevisto}</strong> ainda não estão activadas. Não são efectuadas
            cobranças reais nem são recolhidos dados de cartão ou PIN.
          </p>

          <form onSubmit={handleSimularAcesso} className="mt-7 space-y-5">
            <label className="block text-sm font-medium text-[#172B46]">
              Correio electrónico ou telefone utilizado no pedido
              <input
                type="text"
                value={authContacto}
                onChange={(e) => setAuthContacto(e.target.value)}
                autoComplete="email"
                placeholder="nome@exemplo.com ou +258 84..."
                className="mt-2 h-12 w-full border border-slate-200 bg-white px-4 text-sm text-[#172B46] outline-none focus:border-[#B69A62]"
              />
            </label>

            <label className="block text-sm font-medium text-[#172B46]">
              Referência do pedido
              <input
                type="text"
                value={authRef}
                onChange={(e) => setAuthRef(e.target.value)}
                placeholder="Ex.: NH-2026-842190"
                className="mt-2 h-12 w-full border border-slate-200 bg-white px-4 text-sm text-[#172B46] outline-none focus:border-[#B69A62]"
              />
            </label>

            {authError && (
              <p role="alert" className="text-sm text-red-700">
                {authError}
              </p>
            )}

            <div className="flex flex-col gap-3 pt-2">
              <button
                type="submit"
                disabled={authLoading}
                className="w-full bg-[#172B46] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#B69A62] hover:text-[#172B46] disabled:opacity-60"
              >
                {authLoading ? "A validar..." : "Entrar na área reservada"}
              </button>
              <button
                type="button"
                onClick={handleEntrarDemonstracao}
                className="w-full border border-[#172B46] bg-white px-6 py-4 text-sm font-semibold text-[#172B46] transition hover:border-[#B69A62] hover:text-[#B69A62]"
              >
                Ver demonstração da proposta (simulação)
              </button>
            </div>
          </form>

          <p className="mt-6 text-xs leading-6 text-slate-500">
            Em caso de dúvida, contacte{" "}
            <a href="mailto:consultas@nhampule.com" className="underline underline-offset-4">
              consultas@nhampule.com
            </a>{" "}
            ou +258 84 448 6666.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      {/* Barra de simulação interna — claramente identificada */}
      <div className="border border-dashed border-[#B69A62] bg-white p-5 md:p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A58A55]">
            Ambiente de simulação · Sem pagamentos reais
          </p>
          <button
            type="button"
            onClick={handleSair}
            className="text-left text-xs font-semibold text-slate-500 underline underline-offset-4 hover:text-[#172B46]"
          >
            Sair da área reservada
          </button>
        </div>

        {pedidoAtivo && (
          <div className="mt-4 border border-emerald-200 bg-emerald-50/50 p-4 text-xs leading-6 text-[#172B46]">
            <p>
              <strong>Pedido carregado:</strong> Ref. <strong>{pedidoAtivo.referencia}</strong> ({pedidoAtivo.codigoOpcao})
              {pedidoAtivo.alertaUrgencia ? " · Alerta de urgência activo para o escritório" : ""}
              {pedidoAtivo.prazoLegal ? ` · Prazo legal indicado: ${pedidoAtivo.prazoLegal}` : ""}
            </p>
            <p className="mt-1 text-slate-600">
              Passo 2 (escritório): verificar contacto, eventuais conflitos, agenda
              {pedidoAtivo.modalidade === "PRESENCIAL" ? " e sala" : ""} antes de «Reservar e enviar proposta».
            </p>
          </div>
        )}

        <div className="mt-4">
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

        <div className="mt-4">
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
              {faltaSalaOuImpedimento ? "Com falta de sala / impedimento" : "Simular falta de sala / impedimento"}
            </button>
          </div>
        </div>
      </div>

      {/* Exemplo de mudança PN -> VN conforme Teste de Aceitação do PDF */}
      {mostrarMudancaPnVn && (
        <section className="border border-slate-200 bg-white p-7 md:p-10">
          <h2 className="text-xl font-semibold text-[#172B46]">
            Ajuste de modalidade: {mudancaExemplo.anterior} → {mudancaExemplo.novo}
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            Na mudança de Presencial Normal (PN) para Vídeo Normal (VN), mediante nova
            aceitação do cliente, aplica-se o limite máximo de 50% aos honorários aprovados:
          </p>
          <dl className="mt-6 grid gap-4 border-y border-slate-100 py-5 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-slate-500">Novos honorários aprovados (VN)</dt>
              <dd className="mt-1 font-semibold text-[#172B46]">{mudancaExemplo.honorariosFmt} MT</dd>
            </div>
            <div>
              <dt className="text-slate-500">Provisão anteriormente confirmada (PN)</dt>
              <dd className="mt-1 font-semibold text-[#172B46]">{mudancaExemplo.provisaoAnteriorFmt} MT</dd>
            </div>
            <div>
              <dt className="text-slate-500">Limite máximo de provisão (50%)</dt>
              <dd className="mt-1 font-semibold text-[#172B46]">{mudancaExemplo.limiteNovoFmt} MT</dd>
            </div>
            <div>
              <dt className="text-slate-500">Devolução antes da consulta</dt>
              <dd className="mt-1 font-semibold text-[#A58A55]">{mudancaExemplo.devolverAntesFmt} MT</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-slate-500">Saldo após a consulta</dt>
              <dd className="mt-1 font-semibold text-[#172B46]">{mudancaExemplo.saldoFinalFmt} MT</dd>
            </div>
          </dl>
        </section>
      )}

      {/* 1. Rever e aceitar a proposta */}
      <section className="border border-slate-200 bg-white p-7 md:p-10">
        <div className="flex flex-col gap-2 border-b border-slate-100 pb-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A58A55]">
              {isSaldo ? "3. Liquidar o saldo" : "1. Rever e aceitar a proposta"}
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-[#172B46]">
              Consulta {opcao.modalidadeLabel} — {opcao.prioridadeLabel}
            </h2>
          </div>
          <p className="text-sm font-medium text-slate-600">Ref. {referenciaFase}</p>
        </div>

        <div className="mt-6 space-y-2 border-l-2 border-[#B69A62] pl-5 text-sm leading-7 text-[#172B46]">
          <p>
            {dataHoraProposta}, hora de Maputo. Até {duracaoMaximaMinutos} minutos para uma questão.
          </p>
          <p>
            Honorários — <strong>{opcao.honorariosFmt} MT</strong>. Total —{" "}
            <strong>{opcao.honorariosFmt} MT</strong>.
          </p>
          <p>
            Provisão a pagar agora — <strong>{isSaldo ? "0" : opcao.provisaoFmt} MT</strong>. Saldo
            após a consulta — <strong>{opcao.saldoFmt} MT</strong>.
          </p>
          <p>
            Validade até {expiracaoProposta}. Atendimento até {opcao.prazoHorasCorridas} h após
            confirmar a provisão.
          </p>
        </div>

        {/* Estado de devolução / confirmação / revisão / falha */}
        {estado === "RESERVA_CONFIRMADA" && (
          <div className="mt-6 border border-emerald-200 bg-emerald-50/60 p-5 text-sm leading-7 text-[#172B46]">
            <div className="flex items-start gap-3">
              <CheckCircle2 size={20} className="mt-1 shrink-0 text-emerald-700" />
              <div>
                <p>
                  Recebemos <strong>{opcao.provisaoFmt} MT</strong>. A sua consulta está confirmada
                  para {dataHoraProposta}, hora de Maputo.
                </p>
                <p className="mt-2 text-slate-600">
                  {opcao.modalidade === "VIDEO"
                    ? "O recibo e a ligação privada de videoconferência são enviados em privado."
                    : "O recibo e as indicações de acesso ao domicílio profissional na Cidade de Maputo são enviados apenas em privado."}
                </p>
              </div>
            </div>
          </div>
        )}

        {estado === "SALDO" && (
          <div className="mt-6 border border-[#B69A62]/50 bg-[#F8F8F6] p-5 text-sm leading-7 text-[#172B46]">
            <div className="flex items-start gap-3">
              <FileText size={20} className="mt-1 shrink-0 text-[#B69A62]" />
              <div>
                <p>
                  A consulta terminou. Deduzida a provisão, o saldo a pagar é de{" "}
                  <strong>{opcao.saldoFmt} MT</strong>. Consulte a nota de honorários.
                </p>
                <p className="mt-2 text-xs text-slate-600">
                  Nota: Sem cobrança na recepção nem débito automático. No presencial, o cliente pode
                  pagar pelo telemóvel.
                </p>
              </div>
            </div>
          </div>
        )}

        {estado === "LIQUIDADA" && (
          <div className="mt-6 border border-emerald-200 bg-emerald-50/60 p-5 text-sm leading-7 text-[#172B46]">
            <div className="flex items-start gap-3">
              <CheckCircle2 size={20} className="mt-1 shrink-0 text-emerald-700" />
              <p>Pagamento concluído. O recibo está disponível na área reservada.</p>
            </div>
          </div>
        )}

        {estado === "FALHOU_SEM_DEBITO" && (
          <div className="mt-6 border border-amber-200 bg-amber-50 p-5 text-sm leading-7 text-[#172B46]">
            <div className="flex items-start gap-3">
              <AlertTriangle size={20} className="mt-1 shrink-0 text-amber-700" />
              <p>
                O pagamento não foi efectuado. Pode tentar novamente enquanto a proposta estiver
                válida.
              </p>
            </div>
          </div>
        )}

        {estado === "REVISAO" && (
          <div className="mt-6 border border-amber-200 bg-amber-50 p-5 text-sm leading-7 text-[#172B46]">
            <div className="flex items-start gap-3">
              <AlertTriangle size={20} className="mt-1 shrink-0 text-amber-700" />
              <p>
                A operação está em análise. Não volte a pagar. Para obter ajuda, indique a
                referência <strong>{referenciaFase}</strong> a{" "}
                <a href="mailto:consultas@nhampule.com" className="underline underline-offset-4">
                  consultas@nhampule.com
                </a>
                .
              </p>
            </div>
          </div>
        )}

        {(estado === "EM_DEVOLUCAO" || estado === "DEVOLVIDA") && (
          <div className="mt-6 border border-slate-200 bg-[#F8F8F6] p-5 text-sm leading-7 text-[#172B46]">
            <p>
              {estado === "EM_DEVOLUCAO"
                ? `Solicitamos a devolução de ${opcao.provisaoFmt} MT. O prazo de crédito depende da instituição de pagamento.`
                : `Devolução concluída: ${opcao.provisaoFmt} MT.`}
            </p>
          </div>
        )}

        {/* Informação legal e institucional obrigatória */}
        <dl className="mt-8 grid gap-5 border-t border-slate-100 pt-6 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Identificação profissional
            </dt>
            <dd className="mt-1.5 leading-6 text-slate-700">
              Paulino Nhampule, Advogado · OAM n.º 1468 · Exercício individual · Maputo, Moçambique
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Contactos e reclamações
            </dt>
            <dd className="mt-1.5 leading-6 text-slate-700">
              consultas@nhampule.com · geral@nhampule.com · +258 84 448 6666
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Âmbito e encargos
            </dt>
            <dd className="mt-1.5 leading-6 text-slate-700">
              Até {duracaoMaximaMinutos} minutos para uma questão. Sem taxa de reserva. No
              atendimento presencial, inclui custos ordinários de sala e deslocação. O saldo deduz a
              provisão confirmada.
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Meios activos e privacidade
            </dt>
            <dd className="mt-1.5 leading-6 text-slate-700">
              Nenhum meio activo nesta fase (aguarda activação e testes com {prestadorPrevisto}).{" "}
              <Link href="/politica-de-privacidade" className="underline underline-offset-4">
                Política de Privacidade
              </Link>
              .
            </dd>
          </div>
        </dl>

        <p className="mt-6 border-l-2 border-[#B69A62] pl-4 text-sm leading-7 text-slate-600">
          Até ao início do serviço, pode remarcar ou cancelar com devolução integral da provisão. Se
          não pudermos atendê-lo, pode escolher nova data ou a devolução.
        </p>

        {/* Acções da proposta — um botão por linha no telemóvel */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            disabled={pendenteBloqueado}
            onClick={() =>
              setAcaoPropostaFeedback(
                "Simulação: pedido de correcção encaminhado para revisão do escritório antes de qualquer cobrança."
              )
            }
            className="w-full sm:w-auto border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#172B46] transition hover:border-[#B69A62] disabled:opacity-50"
          >
            Corrigir
          </button>
          <button
            type="button"
            disabled={pendenteBloqueado}
            onClick={() =>
              setAcaoPropostaFeedback(
                "Simulação: proposta recusada sem qualquer cobrança."
              )
            }
            className="w-full sm:w-auto border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#172B46] transition hover:border-[#B69A62] disabled:opacity-50"
          >
            Recusar
          </button>
          <button
            type="button"
            onClick={() =>
              setAcaoPropostaFeedback(
                "Simulação: resumo da proposta guardado (versão 1)."
              )
            }
            className="w-full sm:w-auto border border-[#172B46] bg-white px-5 py-3 text-sm font-semibold text-[#172B46] transition hover:border-[#B69A62]"
          >
            Guardar proposta
          </button>
        </div>

        {/* Duas caixas de aceitação separadas e desmarcadas */}
        {!isSaldo && (
          <div className="mt-8 space-y-4 border-t border-slate-100 pt-6">
            <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-[#172B46]">
              <input
                type="checkbox"
                checked={aceitaCondicoes}
                onChange={(e) => setAceitaCondicoes(e.target.checked)}
                disabled={pendenteBloqueado}
                className="mt-1 h-4 w-4 shrink-0 accent-[#172B46]"
              />
              <span>Aceito o âmbito, o prazo, os honorários e as condições de cancelamento.</span>
            </label>

            {exigeRegimeConsumo && (
              <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-[#172B46]">
                <input
                  type="checkbox"
                  checked={aceitaInicioAntecipado}
                  onChange={(e) => setAceitaInicioAntecipado(e.target.checked)}
                  disabled={pendenteBloqueado}
                  className="mt-1 h-4 w-4 shrink-0 accent-[#172B46]"
                />
                <span>
                  Solicito o início do serviço antes de decorridos sete dias. Compreendo que,
                  iniciado o serviço com o meu consentimento, pode deixar de se aplicar o direito de
                  cancelamento previsto para este período.
                </span>
              </label>
            )}

            <div className="flex flex-col gap-2 pl-7 text-xs leading-6 text-slate-500 sm:flex-row sm:items-center sm:justify-between">
              <span>
                Regime de consumo (Lei n.º 3/2017, artigos 44.º a 46.º): sem este consentimento,
                oferecemos data posterior aos sete dias ou desistência sem cobrança.
              </span>
              <button
                type="button"
                onClick={() => setExigeRegimeConsumo((v) => !v)}
                className="shrink-0 text-left font-medium underline underline-offset-4 hover:text-[#172B46]"
              >
                {exigeRegimeConsumo ? "Simular sem regime de consumo" : "Simular com regime de consumo"}
              </button>
            </div>
          </div>
        )}

        {acaoPropostaFeedback && (
          <p role="status" className="mt-5 text-sm text-[#172B46]">
            {acaoPropostaFeedback}
          </p>
        )}
      </section>

      {/* 2. Escolher o meio e pagar (reutilizado para PROVISÃO e SALDO) */}
      {(emPagamento || estado === "A_VERIFICAR" || estado === "FALHOU_SEM_DEBITO") && (
        <section className="border border-slate-200 bg-white p-7 md:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A58A55]">
            2. Escolher o meio e pagar
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-[#172B46]">
            {isSaldo
              ? `Pagar saldo de ${valorAtualFmt} MT`
              : `Pagar provisão de ${valorAtualFmt} MT`}
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Beneficiário — <strong>NHAMPULE / Paulino Nhampule</strong> · Ref.{" "}
            <strong>{referenciaFase}</strong> · Pagar até {expiracaoProposta}
          </p>

          {/* Sem vaga / falta de sala / impedimento: proibir cobrança */}
          {faltaSalaOuImpedimento ? (
            <div className="mt-6 border border-amber-200 bg-amber-50 p-6 text-sm leading-7 text-[#172B46]">
              <div className="flex items-start gap-3">
                <AlertTriangle size={20} className="mt-0.5 shrink-0 text-amber-700" />
                <div>
                  <p className="font-semibold">Sem vaga ou impedimento detectado — cobrança bloqueada.</p>
                  <p className="mt-1 text-slate-700">
                    {opcao.modalidade === "PRESENCIAL"
                      ? "Sem disponibilidade de sala ou havendo impedimento, não cobrar provisão. Proponha nova data e obtenha aceitação antes de cobrar."
                      : "Sem disponibilidade na agenda ou havendo impedimento, não cobrar provisão. Proponha nova data e obtenha aceitação antes de cobrar."}
                  </p>
                </div>
              </div>
            </div>
          ) : estado === "A_VERIFICAR" ? (
            <div className="mt-6 space-y-5 border border-[#B69A62]/50 bg-[#F8F8F6] p-6">
              <div className="flex items-start gap-3">
                <Clock3 size={20} className="mt-0.5 shrink-0 text-[#B69A62]" />
                <div>
                  <p className="text-sm font-semibold text-[#172B46]">
                    Estamos a verificar o pagamento. Não repita a operação.
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Para ajuda, indique a referência <strong>{referenciaFase}</strong> a{" "}
                    <a href="mailto:consultas@nhampule.com" className="underline underline-offset-4">
                      consultas@nhampule.com
                    </a>
                    .
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  onClick={handleConsultarEstado}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-[#172B46] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#B69A62] hover:text-[#172B46]"
                >
                  <RefreshCw size={15} />
                  Consultar estado
                </button>
              </div>

              {consultaEstadoMsg && (
                <p role="status" className="text-xs leading-6 text-slate-600">
                  {consultaEstadoMsg}
                </p>
              )}
            </div>
          ) : (
            <div className="mt-6 space-y-5">
              {!existeAlgumMeioActivo && (
                <div className="border border-slate-200 bg-[#F8F8F6] p-4 text-sm leading-6 text-slate-700">
                  Nenhum meio de pagamento real está activo nesta fase. A integração com{" "}
                  <strong>{prestadorPrevisto}</strong> (M-Pesa, e-Mola e Visa/Mastercard) e a
                  transferência bancária serão activadas apenas após adesão, testes e autorização.
                </div>
              )}

              {/* Opção 1: Transferência bancária */}
              <div className="border border-slate-200 p-6">
                <div className="flex items-start gap-3">
                  <Landmark size={20} strokeWidth={1.5} className="mt-0.5 shrink-0 text-[#B69A62]" />
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-semibold text-[#172B46]">
                        Transferência bancária
                      </h3>
                      <span className="text-xs font-medium text-slate-500">
                        Inactivo em simulação
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      Transfira na aplicação bancária. O botão apenas avisa o escritório, que
                      verifica o crédito em conta (uma imagem do comprovativo não basta).
                    </p>

                    <div className="mt-4 grid gap-3 bg-[#F8F8F6] p-4 text-sm sm:grid-cols-3">
                      <div>
                        <span className="text-xs text-slate-500">Conta profissional</span>
                        <p className="mt-1 font-medium text-[#172B46]">[A validar / METIX]</p>
                      </div>
                      <div>
                        <span className="text-xs text-slate-500">Valor</span>
                        <p className="mt-1 font-medium text-[#172B46]">{valorAtualFmt} MT</p>
                      </div>
                      <div>
                        <span className="text-xs text-slate-500">Referência</span>
                        <p className="mt-1 font-medium text-[#172B46]">{referenciaFase}</p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                      <CopyButton value="[A validar / METIX]" label="conta" />
                      <CopyButton value={`${valorAtualFmt} MT`} label="valor" />
                      <CopyButton value={referenciaFase} label="referência" />
                    </div>

                    <div className="mt-5 flex flex-col gap-3">
                      <button
                        type="button"
                        disabled={tentativaEmCurso}
                        onClick={() => handleSimularTentativa("TRANSFERENCIA")}
                        className="w-full sm:w-auto bg-[#172B46] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#B69A62] hover:text-[#172B46] disabled:opacity-50"
                      >
                        Já transferi
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Opção 2: Carteira móvel ou cartão via debito.co.mz (ocultada em urgente sem meios aptos) */}
              {mostrarOpcaoExterna ? (
                <div className="border border-slate-200 p-6">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex shrink-0 items-center gap-1.5 text-[#B69A62]">
                      <Smartphone size={18} strokeWidth={1.5} />
                      <CreditCard size={18} strokeWidth={1.5} />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-base font-semibold text-[#172B46]">
                          Carteira móvel ou cartão ({prestadorPrevisto})
                        </h3>
                        <span className="text-xs font-medium text-slate-500">
                          Inactivo em simulação
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        Abre a página segura do prestador (<strong>{prestadorPrevisto}</strong>) para
                        autorizar M-Pesa, e-Mola ou Visa/Mastercard. O escritório nunca recolhe
                        números de cartão, CVV, PIN nem envia o assunto jurídico ao prestador.
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-600">
                        {opcao.meios
                          .filter((m) => m.codigo !== "TRANSFERENCIA")
                          .map((m) => (
                            <span
                              key={m.codigo}
                              className="border border-slate-200 bg-[#F8F8F6] px-3 py-1.5"
                            >
                              {m.nome} · Em preparação
                            </span>
                          ))}
                      </div>

                      <div className="mt-5 flex flex-col gap-3">
                        <button
                          type="button"
                          disabled={tentativaEmCurso}
                          onClick={() => handleSimularTentativa("PRESTADOR")}
                          className="w-full sm:w-auto border border-[#172B46] bg-[#172B46] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#B69A62] hover:text-[#172B46] disabled:opacity-50"
                        >
                          Continuar para pagamento
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-900">
                  Na provisão urgente, a opção externa ({prestadorPrevisto}) fica ocultada enquanto
                  não existirem meios com confirmação garantida dentro da validade da vaga. Sem
                  alternativa viável, não cobrar.
                </div>
              )}
            </div>
          )}

          {/* Aviso de prevenção de fraude + contacto */}
          <div className="mt-7 flex gap-3 border-l-2 border-[#B69A62] bg-[#F8F8F6] p-4 text-sm leading-6 text-slate-600">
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
                Ajuda: consultas@nhampule.com · +258 84 448 6666
              </p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
