import config from "./pagamentos-config.server.json";

export type ConsultaCodigo = "VN" | "VU" | "PN" | "PU";
export type ConsultaModalidade = "VIDEO" | "PRESENCIAL";
export type ConsultaPrioridade = "NORMAL" | "URGENTE";
export type PagamentoFase = "PROVISAO" | "SALDO" | "EM_DEVOLUCAO" | "DEVOLVIDA";

export interface ConsultaCaso {
  codigo: ConsultaCodigo;
  modalidade: ConsultaModalidade;
  prioridade: ConsultaPrioridade;
  prazo_horas_corridas: number;
  honorarios_sugeridos_centavos: number;
}

export interface ResultadoCalculoPagamento {
  limite_provisao_centavos: number;
  provisao_permitida: boolean;
  devolver_antes_da_consulta_centavos: number;
  saldo_centavos: number;
}

export interface MeioDisponivelResumo {
  codigo: "TRANSFERENCIA" | "MPESA" | "EMOLA" | "CARTAO";
  nome: string;
  activo: boolean;
  apto_para_urgente: boolean;
  disponivel_para_prioridade: boolean;
  motivo_indisponibilidade?: string;
}

export const PAGAMENTOS_CONFIG = config;

/**
 * Converte centavos inteiros em representação textual em Meticais (MT).
 * Exemplo: 700000 -> "7 000", 250001 -> "2 500,01".
 */
export function formatarCentavosParaMT(centavos: number): string {
  const safe = Math.trunc(centavos);
  const abs = Math.abs(safe);
  const inteiro = Math.floor(abs / 100);
  const frac = abs % 100;
  const inteiroFmt = inteiro.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const sinal = safe < 0 ? "-" : "";
  if (frac === 0) return `${sinal}${inteiroFmt}`;
  return `${sinal}${inteiroFmt},${String(frac).padStart(2, "0")}`;
}

/**
 * Calcula o limite máximo de provisão (50% por defeito), arredondado para baixo
 * conforme artigo 66.º, n.ºs 1 e 2, do EOAM e regras do ficheiro de teste.
 */
export function calcularLimiteProvisaoCentavos(
  honorariosAprovadosCentavos: number,
  percentagemMaxima = config.regras.percentagem_maxima_provisao
): number {
  const bruto = (honorariosAprovadosCentavos * percentagemMaxima) / 100;
  return config.regras.arredondar_limite_para_baixo
    ? Math.floor(bruto)
    : Math.round(bruto);
}

/**
 * Avalia o estado de provisão, devolução antes da consulta e saldo final.
 * Cobre todos os 8 cenários de `testes_locais` do PDF de testes.
 */
export function calcularPagamentoConsulta(params: {
  honorarios_aprovados_centavos: number;
  provisao_confirmada_centavos?: number;
  provisao_pedida_centavos?: number;
}): ResultadoCalculoPagamento {
  const limite = calcularLimiteProvisaoCentavos(params.honorarios_aprovados_centavos);
  const provisaoPedida = params.provisao_pedida_centavos;
  const provisaoConfirmada = params.provisao_confirmada_centavos ?? 0;

  if (typeof provisaoPedida === "number") {
    const permitida = provisaoPedida >= 0 && provisaoPedida <= limite;
    return {
      limite_provisao_centavos: limite,
      provisao_permitida: permitida,
      devolver_antes_da_consulta_centavos: 0,
      saldo_centavos: permitida
        ? params.honorarios_aprovados_centavos - provisaoPedida
        : params.honorarios_aprovados_centavos,
    };
  }

  const devolver = Math.max(0, provisaoConfirmada - limite);
  const provisaoRetida = Math.min(provisaoConfirmada, limite);
  const saldo = Math.max(0, params.honorarios_aprovados_centavos - provisaoRetida);

  return {
    limite_provisao_centavos: limite,
    provisao_permitida: true,
    devolver_antes_da_consulta_centavos: devolver,
    saldo_centavos: saldo,
  };
}

/**
 * Determina o código da consulta (VN, VU, PN, PU) a partir de modalidade e prioridade.
 */
export function obterCasoConsulta(
  modalidade: ConsultaModalidade,
  prioridade: ConsultaPrioridade
): ConsultaCaso {
  const codigo: ConsultaCodigo =
    modalidade === "VIDEO"
      ? prioridade === "NORMAL"
        ? "VN"
        : "VU"
      : prioridade === "NORMAL"
        ? "PN"
        : "PU";

  const caso = config.casos.find((item) => item.codigo === codigo);
  if (!caso) {
    throw new Error(`Caso de consulta não configurado: ${codigo}`);
  }
  return caso as ConsultaCaso;
}

/**
 * Lista os meios de pagamento e indica se estão activos e aptos para a prioridade.
 * Para URGENTE, exclui automaticamente meios sem `apto_para_urgente: true`.
 */
export function listarMeiosParaPrioridade(
  prioridade: ConsultaPrioridade
): MeioDisponivelResumo[] {
  const transf = config.canais.TRANSFERENCIA;
  const prestador = config.canais.PAGINA_DO_PRESTADOR;
  const urg = prioridade === "URGENTE";

  const avaliar = (
    codigo: MeioDisponivelResumo["codigo"],
    nome: string,
    activo: boolean,
    aptoUrgente: boolean
  ): MeioDisponivelResumo => {
    const canalActivo = codigo === "TRANSFERENCIA" ? transf.activo : prestador.activo && activo;
    const disponivel = canalActivo && (!urg || aptoUrgente);
    let motivo: string | undefined;
    if (!canalActivo) {
      motivo =
        codigo === "TRANSFERENCIA"
          ? "Aguardando validação do titular, conta e confirmação METIX."
          : "Aguardando adesão, integração e testes com debito.co.mz.";
    } else if (urg && !aptoUrgente) {
      motivo = "Indisponível para provisão urgente (confirmação fora da validade da vaga).";
    }
    return {
      codigo,
      nome,
      activo: canalActivo,
      apto_para_urgente: aptoUrgente,
      disponivel_para_prioridade: disponivel,
      motivo_indisponibilidade: motivo,
    };
  };

  return [
    avaliar("TRANSFERENCIA", transf.nome, transf.activo, transf.apto_para_urgente),
    avaliar("MPESA", prestador.meios.MPESA.nome, prestador.meios.MPESA.activo, prestador.meios.MPESA.apto_para_urgente),
    avaliar("EMOLA", prestador.meios.EMOLA.nome, prestador.meios.EMOLA.activo, prestador.meios.EMOLA.apto_para_urgente),
    avaliar("CARTAO", prestador.meios.CARTAO.nome, prestador.meios.CARTAO.activo, prestador.meios.CARTAO.apto_para_urgente),
  ];
}

/**
 * Executa localmente todos os 8 cenários de validação descritos no PDF de testes.
 */
export function executarTestesLocais(): { passou: boolean; falhas: string[] } {
  const falhas: string[] = [];

  for (const [index, teste] of config.testes_locais.entries()) {
    const resultado = calcularPagamentoConsulta({
      honorarios_aprovados_centavos: teste.honorarios_aprovados_centavos,
      provisao_confirmada_centavos:
        "provisao_confirmada_centavos" in teste ? teste.provisao_confirmada_centavos : undefined,
      provisao_pedida_centavos:
        "provisao_pedida_centavos" in teste ? teste.provisao_pedida_centavos : undefined,
    });

    const exp = teste.esperado as Record<string, number | boolean | undefined>;
    for (const [chave, valorEsperado] of Object.entries(exp)) {
      const valorObtido = (resultado as unknown as Record<string, number | boolean>)[chave];
      if (valorObtido !== valorEsperado) {
        falhas.push(
          `Teste #${index + 1} (${teste.caso}): ${chave} esperado=${String(valorEsperado)} obtido=${String(valorObtido)}`
        );
      }
    }
  }

  return { passou: falhas.length === 0, falhas };
}
