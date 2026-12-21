import {
  PAGAMENTOS_CONFIG,
  calcularPagamentoConsulta,
  formatarCentavosParaMT,
  listarMeiosParaPrioridade,
  type ConsultaCaso,
} from "./pagamentos-regras";
import type {
  ConsultaOpcaoView,
  MudancaExemploView,
} from "@/components/consultas/area-reservada-consulta";

export interface PropostaViewData {
  opcoes: ConsultaOpcaoView[];
  mudancaExemplo: MudancaExemploView;
  duracaoMaximaMinutos: number;
  prestadorPrevisto: string;
}

/**
 * Monta os dados privados da proposta a partir do JSON exclusivamente no servidor.
 * Nunca importar este módulo em componentes client-side.
 */
export function buildPropostaViewData(): PropostaViewData {
  const opcoes: ConsultaOpcaoView[] = (PAGAMENTOS_CONFIG.casos as ConsultaCaso[]).map((caso) => {
    const limite = calcularPagamentoConsulta({
      honorarios_aprovados_centavos: caso.honorarios_sugeridos_centavos,
      provisao_confirmada_centavos: 0,
    }).limite_provisao_centavos;
    const calc = calcularPagamentoConsulta({
      honorarios_aprovados_centavos: caso.honorarios_sugeridos_centavos,
      provisao_confirmada_centavos: limite,
    });
    const meios = listarMeiosParaPrioridade(caso.prioridade).map((m) => ({
      codigo: m.codigo,
      nome: m.nome,
      activo: m.activo,
      aptoParaUrgente: m.apto_para_urgente,
      disponivelParaPrioridade: m.disponivel_para_prioridade,
      motivoIndisponibilidade: m.motivo_indisponibilidade,
    }));

    return {
      codigo: caso.codigo,
      modalidade: caso.modalidade,
      modalidadeLabel: caso.modalidade === "VIDEO" ? "Vídeo" : "Presencial",
      prioridade: caso.prioridade,
      prioridadeLabel: caso.prioridade === "NORMAL" ? "Normal" : "Urgente",
      prazoHorasCorridas: caso.prazo_horas_corridas,
      honorariosCentavos: caso.honorarios_sugeridos_centavos,
      limiteProvisaoCentavos: calc.limite_provisao_centavos,
      provisaoSugeridaCentavos: limite,
      saldoSugeridoCentavos: calc.saldo_centavos,
      honorariosFmt: formatarCentavosParaMT(caso.honorarios_sugeridos_centavos),
      provisaoFmt: formatarCentavosParaMT(limite),
      saldoFmt: formatarCentavosParaMT(calc.saldo_centavos),
      meios,
    };
  });

  const mudancaCalc = calcularPagamentoConsulta({
    honorarios_aprovados_centavos: 700000,
    provisao_confirmada_centavos: 450000,
  });

  const mudancaExemplo: MudancaExemploView = {
    anterior: "PN",
    novo: "VN",
    honorariosFmt: formatarCentavosParaMT(700000),
    provisaoAnteriorFmt: formatarCentavosParaMT(450000),
    limiteNovoFmt: formatarCentavosParaMT(mudancaCalc.limite_provisao_centavos),
    devolverAntesFmt: formatarCentavosParaMT(mudancaCalc.devolver_antes_da_consulta_centavos),
    saldoFinalFmt: formatarCentavosParaMT(mudancaCalc.saldo_centavos),
  };

  return {
    opcoes,
    mudancaExemplo,
    duracaoMaximaMinutos: PAGAMENTOS_CONFIG.regras.duracao_maxima_minutos,
    prestadorPrevisto: PAGAMENTOS_CONFIG.canais.PAGINA_DO_PRESTADOR.prestador_previsto,
  };
}
