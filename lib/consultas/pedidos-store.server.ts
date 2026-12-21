import crypto from "crypto";
import {
  PAGAMENTOS_CONFIG,
  obterCasoConsulta,
  type ConsultaCodigo,
  type ConsultaModalidade,
  type ConsultaPrioridade,
} from "./pagamentos-regras";

export interface PedidoConsulta {
  referencia: string;
  codigoOpcao: ConsultaCodigo;
  modalidade: ConsultaModalidade;
  prioridade: ConsultaPrioridade;
  prazoHorasCorridas: number;
  nome: string;
  email: string;
  telefone: string;
  dataPreferida: string;
  periodoPreferido: string;
  prazoLegal: string;
  alertaUrgencia: boolean;
  criadoEm: string;
  estadoInterno: "AGUARDA_VERIFICACAO" | "PROPOSTA_DISPONIVEL";
  // Hash de verificação do contacto para acesso privado sem expor contacto em logs/URL
  contactoHash: string;
}

export interface PedidoConsultaPublicoPrivado {
  referencia: string;
  codigoOpcao: ConsultaCodigo;
  modalidade: ConsultaModalidade;
  prioridade: ConsultaPrioridade;
  dataPreferida: string;
  periodoPreferido: string;
  prazoLegal: string;
  alertaUrgencia: boolean;
  criadoEm: string;
  estadoInterno: PedidoConsulta["estadoInterno"];
}

export const CONSULTA_COOKIE_NAME = "nh_consulta_ref";
export const CONSULTA_SESSION_COOKIE_NAME = "nh_consulta_session";

const globalStore = globalThis as typeof globalThis & {
  __nhampulePedidosConsulta?: Map<string, PedidoConsulta>;
  __nhampuleSessionSecret?: string;
};

function getSessionSecret(): string {
  const fromEnv = process.env.CONSULTA_SESSION_SECRET?.trim();
  if (fromEnv) return fromEnv;
  if (!globalStore.__nhampuleSessionSecret) {
    globalStore.__nhampuleSessionSecret = crypto.randomBytes(32).toString("hex");
  }
  return globalStore.__nhampuleSessionSecret;
}

function getStore(): Map<string, PedidoConsulta> {
  if (!globalStore.__nhampulePedidosConsulta) {
    globalStore.__nhampulePedidosConsulta = new Map<string, PedidoConsulta>();
  }
  return globalStore.__nhampulePedidosConsulta;
}

function normalizarContacto(valor: string): string {
  return valor.trim().toLowerCase().replace(/\s+/g, "");
}

function gerarHashContacto(valor: string): string {
  return crypto.createHash("sha256").update(normalizarContacto(valor)).digest("hex");
}

function compararSeguros(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function gerarReferenciaConsulta(): string {
  const ano = new Date().getFullYear();
  const store = getStore();
  for (let i = 0; i < 10; i++) {
    const num = crypto.randomInt(100000, 999999);
    const ref = `NH-${ano}-${num}`;
    if (!store.has(ref)) return ref;
  }
  return `NH-${ano}-${Date.now().toString().slice(-6)}`;
}

export function criarPedidoConsulta(input: {
  nome: string;
  email: string;
  telefone: string;
  modalidade: ConsultaModalidade;
  prioridade: ConsultaPrioridade;
  dataPreferida: string;
  periodoPreferido: string;
  prazoLegal: string;
}): { pedido: PedidoConsulta; mensagem: string } {
  const caso = obterCasoConsulta(input.modalidade, input.prioridade);
  const referencia = gerarReferenciaConsulta();
  const contactoPrincipal = input.email || input.telefone;
  const alertaUrgencia = input.prioridade === "URGENTE" || Boolean(input.prazoLegal);

  const pedido: PedidoConsulta = {
    referencia,
    codigoOpcao: caso.codigo,
    modalidade: caso.modalidade,
    prioridade: caso.prioridade,
    prazoHorasCorridas: caso.prazo_horas_corridas,
    nome: input.nome,
    email: input.email,
    telefone: input.telefone,
    dataPreferida: input.dataPreferida,
    periodoPreferido: input.periodoPreferido,
    prazoLegal: input.prazoLegal,
    alertaUrgencia,
    criadoEm: new Date().toISOString(),
    estadoInterno: "AGUARDA_VERIFICACAO",
    contactoHash: gerarHashContacto(contactoPrincipal),
  };

  getStore().set(referencia, pedido);

  const mensagem = PAGAMENTOS_CONFIG.mensagens.pedido_recebido.replace(
    "{referencia}",
    referencia
  );

  return { pedido, mensagem };
}

export function obterPedidoPorReferencia(
  referencia: string
): PedidoConsultaPublicoPrivado | null {
  const limpo = referencia.trim().toUpperCase();
  const pedido = getStore().get(limpo);
  if (!pedido) return null;
  return {
    referencia: pedido.referencia,
    codigoOpcao: pedido.codigoOpcao,
    modalidade: pedido.modalidade,
    prioridade: pedido.prioridade,
    dataPreferida: pedido.dataPreferida,
    periodoPreferido: pedido.periodoPreferido,
    prazoLegal: pedido.prazoLegal,
    alertaUrgencia: pedido.alertaUrgencia,
    criadoEm: pedido.criadoEm,
    estadoInterno: pedido.estadoInterno,
  };
}

export function obterPedidoCompletoPorReferencia(
  referencia: string
): PedidoConsulta | null {
  const limpo = referencia.trim().toUpperCase();
  return getStore().get(limpo) ?? null;
}

export function autenticarPedidoPorContacto(
  referencia: string,
  contacto: string
): PedidoConsultaPublicoPrivado | null {
  const limpo = referencia.trim().toUpperCase();
  const pedido = getStore().get(limpo);
  if (!pedido) return null;

  const candidato = normalizarContacto(contacto);
  if (!candidato) return null;

  const emailMatch =
    pedido.email &&
    compararSeguros(gerarHashContacto(candidato), gerarHashContacto(pedido.email));
  const telMatch =
    pedido.telefone &&
    compararSeguros(gerarHashContacto(candidato), gerarHashContacto(pedido.telefone));
  const principalMatch = compararSeguros(
    gerarHashContacto(candidato),
    pedido.contactoHash
  );

  if (!emailMatch && !telMatch && !principalMatch) return null;

  return {
    referencia: pedido.referencia,
    codigoOpcao: pedido.codigoOpcao,
    modalidade: pedido.modalidade,
    prioridade: pedido.prioridade,
    dataPreferida: pedido.dataPreferida,
    periodoPreferido: pedido.periodoPreferido,
    prazoLegal: pedido.prazoLegal,
    alertaUrgencia: pedido.alertaUrgencia,
    criadoEm: pedido.criadoEm,
    estadoInterno: pedido.estadoInterno,
  };
}

export function toResumoPublicoPrivado(pedido: PedidoConsulta): PedidoConsultaPublicoPrivado {
  return {
    referencia: pedido.referencia,
    codigoOpcao: pedido.codigoOpcao,
    modalidade: pedido.modalidade,
    prioridade: pedido.prioridade,
    dataPreferida: pedido.dataPreferida,
    periodoPreferido: pedido.periodoPreferido,
    prazoLegal: pedido.prazoLegal,
    alertaUrgencia: pedido.alertaUrgencia,
    criadoEm: pedido.criadoEm,
    estadoInterno: pedido.estadoInterno,
  };
}

/**
 * Assina apenas metadados neutros do pedido (sem nome, email, telefone ou tema)
 * para reconhecimento automático via cookie httpOnly.
 */
export function assinarSessaoPedido(resumo: PedidoConsultaPublicoPrivado): string {
  const payload = Buffer.from(JSON.stringify(resumo), "utf8").toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

export function lerSessaoPedido(token: string): PedidoConsultaPublicoPrivado | null {
  if (!token || !token.includes(".")) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;

  const expected = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");
  if (!compararSeguros(sig, expected)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    ) as PedidoConsultaPublicoPrivado;
    if (!parsed?.referencia || !parsed?.codigoOpcao) return null;
    return parsed;
  } catch {
    return null;
  }
}
