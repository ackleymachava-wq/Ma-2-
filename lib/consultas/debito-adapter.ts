/**
 * Contrato de preparação para a futura integração com a API do debito.co.mz.
 *
 * IMPORTANTE:
 * - Nenhum pagamento real está activo nesta fase (ambiente: SIMULACAO).
 * - As chaves da API (DEBITO_API_KEY, DEBITO_WALLET_ID, DEBITO_WEBHOOK_SECRET)
 *   devem permanecer exclusivamente em variáveis de ambiente no servidor.
 * - Nunca recolher dados de cartão, CVV, PIN ou códigos bancários no site.
 * - Nunca enviar o assunto jurídico ao prestador de pagamentos.
 * - O retorno para a página (ex.: ?status=success) NÃO comprova pagamento:
 *   confirmar sempre no servidor através da assinatura do webhook e consulta à API.
 * - Fixar no servidor o valor da fase e a referência única; permitir no máximo
 *   1 tentativa em curso por cobrança (evitar duplicações / duplo clique).
 */

import type { ConsultaPrioridade, PagamentoFase } from "./pagamentos-regras";

export type DebitoPaymentMethod = "MPESA" | "EMOLA" | "CARTAO";

export interface DebitoCheckoutRequest {
  referencia: string;
  fase: Extract<PagamentoFase, "PROVISAO" | "SALDO">;
  prioridade: ConsultaPrioridade;
  metodo: DebitoPaymentMethod;
  valor_centavos: number;
  moeda: "MZN";
  expira_em_iso: string;
  /** Nunca incluir assunto jurídico, descrição do caso ou dados de terceiros. */
  descricao_neutra: string;
}

export interface DebitoCheckoutResult {
  enabled: false;
  mode: "SIMULACAO";
  provider: "debito.co.mz";
  reason: string;
}

export interface DebitoStatusCheckResult {
  enabled: false;
  mode: "SIMULACAO";
  confirmed: false;
  reason: string;
}

export function isDebitoIntegrationConfigured(): boolean {
  return Boolean(
    process.env.DEBITO_API_KEY &&
      process.env.DEBITO_WALLET_ID &&
      process.env.DEBITO_WEBHOOK_SECRET
  );
}

/**
 * Placeholder server-side: não realiza chamadas externas enquanto a integração
 * real com o debito.co.mz não for autorizada e testada.
 */
export async function createDebitoCheckoutPlaceholder(
  _request: DebitoCheckoutRequest
): Promise<DebitoCheckoutResult> {
  return {
    enabled: false,
    mode: "SIMULACAO",
    provider: "debito.co.mz",
    reason:
      "Integração com debito.co.mz ainda não activada. Nenhuma cobrança real foi iniciada.",
  };
}

/**
 * Placeholder server-side para futura validação de estado junto do debito.co.mz.
 * Não confia em parâmetros de URL como ?status=success.
 */
export async function verifyDebitoPaymentPlaceholder(
  _referencia: string
): Promise<DebitoStatusCheckResult> {
  return {
    enabled: false,
    mode: "SIMULACAO",
    confirmed: false,
    reason:
      "Verificação junto da API debito.co.mz ainda não activada neste ambiente de simulação.",
  };
}
