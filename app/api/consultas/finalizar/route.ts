import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import {
  PAGAMENTOS_CONFIG,
  calcularPagamentoConsulta,
  formatarCentavosParaMT,
  obterCasoConsulta,
  type ConsultaModalidade,
  type ConsultaPrioridade,
} from "@/lib/consultas/pagamentos-regras";
import { obterPedidoCompletoPorReferencia } from "@/lib/consultas/pedidos-store.server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DEFAULT_CONTACTO_PUBLICO = "consultas@nhampule.com";
const DEFAULT_DESTINATARIOS = ["ackleymachava@gmail.com", "nhampule@me.com"];

function obterDestinatarios(): string[] {
  const raw = process.env.CONSULTAS_TO_EMAIL?.trim();
  if (!raw) return DEFAULT_DESTINATARIOS;
  const parsed = raw
    .split(/[,;\s]+/)
    .map((item) => item.trim())
    .filter((item) => EMAIL_RE.test(item));
  return parsed.length > 0 ? Array.from(new Set(parsed)) : DEFAULT_DESTINATARIOS;
}

function escapeHtml(valor: string): string {
  return valor
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function limparCampo(valor: unknown, maxLen: number): string {
  return String(valor ?? "").trim().slice(0, maxLen);
}

function construirEmail(dados: {
  referencia: string;
  codigoOpcao: string;
  modalidadeLabel: string;
  prioridadeLabel: string;
  prazoHorasCorridas: number;
  duracaoMaximaMinutos: number;
  honorariosFmt: string;
  provisaoFmt: string;
  saldoFmt: string;
  nome: string;
  email: string;
  telefone: string;
  tema: string;
  dataPreferida: string;
  periodoPreferido: string;
  prazoLegal: string;
  alertaUrgencia: boolean;
  aceitaCondicoes: boolean;
  aceitaInicioAntecipado: boolean;
  exigeRegimeConsumo: boolean;
  submetidoEm: string;
}): { subject: string; text: string; html: string } {
  const prefixoUrgente = dados.alertaUrgencia ? "[URGENTE] " : "";
  const subject = `${prefixoUrgente}Pedido de consulta finalizado ${dados.referencia} (${dados.codigoOpcao}) — ${dados.nome}`;

  const linhasTexto = [
    `Novo pedido de consulta finalizado através do website NHAMPULE.`,
    ``,
    `Referência: ${dados.referencia}`,
    `Data/hora do envio: ${dados.submetidoEm} (hora de Maputo)`,
    dados.alertaUrgencia ? `ATENÇÃO: Pedido assinalado com urgência ou prazo legal.` : ``,
    ``,
    `--- DADOS DO CLIENTE ---`,
    `Nome: ${dados.nome}`,
    `Correio electrónico: ${dados.email || "Não indicado"}`,
    `Telefone / WhatsApp: ${dados.telefone || "Não indicado"}`,
    `Tema breve: ${dados.tema}`,
    `Modalidade pretendida: ${dados.modalidadeLabel}`,
    `Prioridade: ${dados.prioridadeLabel}`,
    `Data preferida: ${dados.dataPreferida || "Não indicada"}`,
    `Período preferido: ${dados.periodoPreferido || "Não indicado"}`,
    `Eventual prazo legal: ${dados.prazoLegal || "Não indicado"}`,
    ``,
    `--- RESUMO DA PROPOSTA APRESENTADA ---`,
    `Código da opção: ${dados.codigoOpcao}`,
    `Honorários totais: ${dados.honorariosFmt} MT`,
    `Provisão prevista (até 50%): ${dados.provisaoFmt} MT`,
    `Saldo após a consulta: ${dados.saldoFmt} MT`,
    `Prazo de atendimento: até ${dados.prazoHorasCorridas} h após confirmar a provisão`,
    `Duração máxima: ${dados.duracaoMaximaMinutos} minutos para uma questão`,
    ``,
    `--- CONFIRMAÇÕES REGISTADAS ---`,
    `Aceitou âmbito, prazo, honorários e cancelamento: ${dados.aceitaCondicoes ? "Sim" : "Não"}`,
    dados.exigeRegimeConsumo
      ? `Consentimento para início antecipado (Lei n.º 3/2017, arts. 44.º a 46.º): ${dados.aceitaInicioAntecipado ? "Sim" : "Não"}`
      : `Regime de consumo antecipado: Não aplicável nesta opção`,
    ``,
    `Próximo passo sugerido para o escritório: verificar contacto, eventuais conflitos, disponibilidade da agenda${dados.modalidadeLabel === "Presencial" ? " e sala" : ""} antes de confirmar a consulta e combinar o pagamento em privado.`,
  ].filter((linha, idx, arr) => !(linha === "" && arr[idx - 1] === ""));

  const text = linhasTexto.join("\n");

  const row = (label: string, value: string) =>
    `<tr><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;color:#64748b;font-size:13px;width:42%;vertical-align:top;">${escapeHtml(label)}</td><td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;color:#172B46;font-size:13px;font-weight:600;vertical-align:top;white-space:pre-line;">${escapeHtml(value)}</td></tr>`;

  const html = `<!doctype html>
<html lang="pt">
  <body style="margin:0;padding:24px;background:#f8f8f6;font-family:Arial,Helvetica,sans-serif;color:#172B46;">
    <table width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;">
      <tr>
        <td style="background:#172B46;padding:24px 28px;border-bottom:3px solid #B69A62;">
          <p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#B69A62;">NHAMPULE · Novo Pedido de Consulta</p>
          <h1 style="margin:8px 0 0;font-size:20px;color:#ffffff;font-weight:600;">${escapeHtml(dados.referencia)} — ${escapeHtml(dados.modalidadeLabel)} (${escapeHtml(dados.prioridadeLabel)})</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 28px;">
          ${
            dados.alertaUrgencia
              ? `<div style="margin-bottom:20px;padding:12px 14px;background:#fffbeb;border-left:3px solid #d97706;font-size:13px;color:#92400e;"><strong>Atenção:</strong> Pedido assinalado com urgência ou prazo legal indicado.</div>`
              : ""
          }
          <p style="margin:0 0 18px;font-size:14px;line-height:1.6;color:#334155;">
            O cliente <strong>${escapeHtml(dados.nome)}</strong> preencheu o pedido, reviu os detalhes da proposta e confirmou o envio através do website em ${escapeHtml(dados.submetidoEm)} (hora de Maputo).
          </p>

          <h2 style="margin:22px 0 8px;font-size:12px;letter-spacing:1.4px;text-transform:uppercase;color:#A58A55;">Dados do cliente</h2>
          <table width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #e5e7eb;">
            ${row("Nome", dados.nome)}
            ${row("Correio electrónico", dados.email || "Não indicado")}
            ${row("Telefone / WhatsApp", dados.telefone || "Não indicado")}
            ${row("Tema breve", dados.tema)}
            ${row("Modalidade", dados.modalidadeLabel)}
            ${row("Prioridade", dados.prioridadeLabel)}
            ${row("Data preferida", dados.dataPreferida || "Não indicada")}
            ${row("Período preferido", dados.periodoPreferido || "Não indicado")}
            ${row("Eventual prazo legal", dados.prazoLegal || "Não indicado")}
          </table>

          <h2 style="margin:24px 0 8px;font-size:12px;letter-spacing:1.4px;text-transform:uppercase;color:#A58A55;">Resumo da proposta apresentada</h2>
          <table width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #e5e7eb;">
            ${row("Código da opção", dados.codigoOpcao)}
            ${row("Honorários totais", `${dados.honorariosFmt} MT`)}
            ${row("Provisão prevista (até 50%)", `${dados.provisaoFmt} MT`)}
            ${row("Saldo após a consulta", `${dados.saldoFmt} MT`)}
            ${row("Prazo de atendimento", `Até ${dados.prazoHorasCorridas} h após confirmar a provisão`)}
            ${row("Duração máxima", `${dados.duracaoMaximaMinutos} minutos para uma questão`)}
          </table>

          <h2 style="margin:24px 0 8px;font-size:12px;letter-spacing:1.4px;text-transform:uppercase;color:#A58A55;">Confirmações do cliente</h2>
          <table width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #e5e7eb;">
            ${row("Âmbito, prazo, honorários e cancelamento", dados.aceitaCondicoes ? "Aceite" : "Não aceite")}
            ${row(
              "Início antecipado (Lei n.º 3/2017)",
              dados.exigeRegimeConsumo
                ? dados.aceitaInicioAntecipado
                  ? "Consentido"
                  : "Não consentido"
                : "Não aplicável"
            )}
          </table>

          <p style="margin:22px 0 0;padding:12px 14px;background:#f8f8f6;border-left:2px solid #B69A62;font-size:12px;line-height:1.6;color:#475569;">
            Verificar contacto, eventuais conflitos e disponibilidade da agenda${dados.modalidadeLabel === "Presencial" ? " e sala" : ""} antes de confirmar a consulta e combinar as instruções de pagamento em privado.
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, text, html };
}

async function enviarViaResend(params: {
  to: string[];
  replyTo?: string;
  subject: string;
  text: string;
  html: string;
}): Promise<{ ok: boolean; detail?: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return { ok: false };

  const from =
    process.env.CONSULTAS_FROM_EMAIL?.trim() ||
    "NHAMPULE Consultas <onboarding@resend.dev>";

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      signal: controller.signal,
      body: JSON.stringify({
        from,
        to: params.to,
        reply_to: params.replyTo || undefined,
        subject: params.subject,
        text: params.text,
        html: params.html,
      }),
    });
    if (!res.ok) {
      return { ok: false, detail: `resend_http_${res.status}` };
    }
    return { ok: true };
  } catch {
    return { ok: false, detail: "resend_network_error" };
  } finally {
    clearTimeout(timeoutId);
  }
}

async function enviarViaSmtp(params: {
  to: string[];
  replyTo?: string;
  subject: string;
  text: string;
  html: string;
}): Promise<{ ok: boolean; detail?: string }> {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  if (!host || !user || !pass) return { ok: false };

  const port = Number(process.env.SMTP_PORT || "465");
  const secure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE.toLowerCase() === "true"
    : port === 465;
  const from = process.env.CONSULTAS_FROM_EMAIL?.trim() || user;

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
    });
    await transporter.sendMail({
      from,
      to: params.to.join(", "),
      replyTo: params.replyTo || undefined,
      subject: params.subject,
      text: params.text,
      html: params.html,
    });
    return { ok: true };
  } catch {
    return { ok: false, detail: "smtp_send_error" };
  }
}

async function enviarViaFormSubmit(params: {
  to: string[];
  replyTo?: string;
  subject: string;
  payload: Record<string, string>;
}): Promise<{ ok: boolean; detail?: string }> {
  if (process.env.ALLOW_FORMSUBMIT_FALLBACK === "false") {
    return { ok: false, detail: "formsubmit_disabled" };
  }

  const [primary, ...ccList] = params.to;
  if (!primary) return { ok: false, detail: "formsubmit_no_recipient" };

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(primary)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      signal: controller.signal,
      body: JSON.stringify({
        ...params.payload,
        _subject: params.subject,
        _replyto: params.replyTo || undefined,
        _cc: ccList.length > 0 ? ccList.join(",") : undefined,
        _template: "table",
        _captcha: "false",
      }),
    });
    const result = await res.json().catch(() => ({}));
    const ok = res.ok && (result?.success === true || result?.success === "true");
    if (!ok) {
      return { ok: false, detail: "formsubmit_rejected" };
    }
    return { ok: true };
  } catch {
    return { ok: false, detail: "formsubmit_network_error" };
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, erro: "Dados inválidos para finalizar o pedido." },
      { status: 400 }
    );
  }

  const referencia = limparCampo(body.referencia, 60);
  const pedidoMemoria = referencia ? obterPedidoCompletoPorReferencia(referencia) : null;

  const nome = limparCampo(body.nome || pedidoMemoria?.nome, 140);
  const email = limparCampo(body.email || pedidoMemoria?.email, 180);
  const telefone = limparCampo(body.telefone || pedidoMemoria?.telefone, 60);
  const tema = limparCampo(body.tema, 2000);
  const atendimentoRaw = limparCampo(
    body.atendimento || pedidoMemoria?.modalidade,
    30
  ).toUpperCase();
  const prioridadeRaw = limparCampo(
    body.prioridade || pedidoMemoria?.prioridade,
    30
  ).toUpperCase();
  const dataPreferida = limparCampo(body.data || pedidoMemoria?.dataPreferida, 40);
  const periodoPreferido = limparCampo(body.periodo || pedidoMemoria?.periodoPreferido, 60);
  const prazoLegal = limparCampo(body.prazo_legal || pedidoMemoria?.prazoLegal, 40);

  const aceitaCondicoes = body.aceitaCondicoes === true;
  const aceitaInicioAntecipado = body.aceitaInicioAntecipado === true;
  const exigeRegimeConsumo = body.exigeRegimeConsumo !== false;

  if (!referencia || !nome) {
    return NextResponse.json(
      { ok: false, erro: "Faltam dados obrigatórios do pedido (nome ou referência)." },
      { status: 400 }
    );
  }

  if (!email && !telefone) {
    return NextResponse.json(
      {
        ok: false,
        erro: "É necessário um correio electrónico ou telefone de contacto para finalizar o pedido.",
      },
      { status: 400 }
    );
  }

  if (email && !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, erro: "O endereço de correio electrónico indicado não é válido." },
      { status: 400 }
    );
  }

  if (!aceitaCondicoes || (exigeRegimeConsumo && !aceitaInicioAntecipado)) {
    return NextResponse.json(
      { ok: false, erro: "Confirme as caixas de aceitação nos detalhes antes de finalizar." },
      { status: 400 }
    );
  }

  const modalidade: ConsultaModalidade =
    atendimentoRaw === "PRESENCIAL" ? "PRESENCIAL" : "VIDEO";
  const prioridade: ConsultaPrioridade =
    prioridadeRaw === "URGENTE" ? "URGENTE" : "NORMAL";
  const caso = obterCasoConsulta(modalidade, prioridade);
  const limite = calcularPagamentoConsulta({
    honorarios_aprovados_centavos: caso.honorarios_sugeridos_centavos,
    provisao_confirmada_centavos: 0,
  }).limite_provisao_centavos;
  const calc = calcularPagamentoConsulta({
    honorarios_aprovados_centavos: caso.honorarios_sugeridos_centavos,
    provisao_confirmada_centavos: limite,
  });

  const modalidadeLabel = modalidade === "VIDEO" ? "Vídeo" : "Presencial";
  const prioridadeLabel = prioridade === "URGENTE" ? "Urgente" : "Normal";
  const alertaUrgencia = prioridade === "URGENTE" || Boolean(prazoLegal);
  const honorariosFmt = formatarCentavosParaMT(caso.honorarios_sugeridos_centavos);
  const provisaoFmt = formatarCentavosParaMT(limite);
  const saldoFmt = formatarCentavosParaMT(calc.saldo_centavos);
  const temaFinal = tema || "Tema não reenviado (sessão recarregada pelo cliente)";

  const submetidoEm = new Intl.DateTimeFormat("pt-MZ", {
    timeZone: PAGAMENTOS_CONFIG.fuso_horario,
    dateStyle: "short",
    timeStyle: "short",
  }).format(new Date());

  const destinatarios = obterDestinatarios();
  const emailMsg = construirEmail({
    referencia,
    codigoOpcao: caso.codigo,
    modalidadeLabel,
    prioridadeLabel,
    prazoHorasCorridas: caso.prazo_horas_corridas,
    duracaoMaximaMinutos: PAGAMENTOS_CONFIG.regras.duracao_maxima_minutos,
    honorariosFmt,
    provisaoFmt,
    saldoFmt,
    nome,
    email,
    telefone,
    tema: temaFinal,
    dataPreferida,
    periodoPreferido,
    prazoLegal,
    alertaUrgencia,
    aceitaCondicoes,
    aceitaInicioAntecipado,
    exigeRegimeConsumo,
    submetidoEm,
  });

  const hasResend = Boolean(process.env.RESEND_API_KEY?.trim());
  const hasSmtp = Boolean(
    process.env.SMTP_HOST?.trim() &&
      process.env.SMTP_USER?.trim() &&
      process.env.SMTP_PASS?.trim()
  );

  let enviado = false;
  let canal: "resend" | "smtp" | "formsubmit" | null = null;

  if (hasResend) {
    const r = await enviarViaResend({
      to: destinatarios,
      replyTo: email || undefined,
      subject: emailMsg.subject,
      text: emailMsg.text,
      html: emailMsg.html,
    });
    if (r.ok) {
      enviado = true;
      canal = "resend";
    }
  }

  if (!enviado && hasSmtp) {
    const r = await enviarViaSmtp({
      to: destinatarios,
      replyTo: email || undefined,
      subject: emailMsg.subject,
      text: emailMsg.text,
      html: emailMsg.html,
    });
    if (r.ok) {
      enviado = true;
      canal = "smtp";
    }
  }

  if (!enviado) {
    const r = await enviarViaFormSubmit({
      to: destinatarios,
      replyTo: email || undefined,
      subject: emailMsg.subject,
      payload: {
        Referencia: referencia,
        Opcao: `${caso.codigo} (${modalidadeLabel} - ${prioridadeLabel})`,
        Nome: nome,
        Email: email || "Não indicado",
        Telefone: telefone || "Não indicado",
        Tema: temaFinal,
        Data_Preferida: dataPreferida || "Não indicada",
        Periodo_Preferido: periodoPreferido || "Não indicado",
        Prazo_Legal: prazoLegal || "Não indicado",
        Honorarios: `${honorariosFmt} MT`,
        Provisao_Prevista: `${provisaoFmt} MT`,
        Saldo_Apos_Consulta: `${saldoFmt} MT`,
        Prazo_Atendimento: `Até ${caso.prazo_horas_corridas} h`,
        Duracao_Maxima: `${PAGAMENTOS_CONFIG.regras.duracao_maxima_minutos} minutos`,
        Aceitou_Condicoes: aceitaCondicoes ? "Sim" : "Não",
        Inicio_Antecipado: exigeRegimeConsumo
          ? aceitaInicioAntecipado
            ? "Sim"
            : "Não"
          : "Não aplicável",
        Mensagem: emailMsg.text,
      },
    });
    if (r.ok) {
      enviado = true;
      canal = "formsubmit";
    }
  }

  if (!enviado) {
    const semProvedor = !hasResend && !hasSmtp;
    return NextResponse.json(
      {
        ok: false,
        erro: semProvedor
          ? `Não foi possível enviar o pedido automaticamente neste momento. Os dados preenchidos foram mantidos para que possa tentar novamente ou contactar directamente ${DEFAULT_CONTACTO_PUBLICO} · +258 84 448 6666.`
          : `O envio automático falhou temporariamente. Os dados preenchidos foram mantidos; por favor, tente novamente ou contacte directamente ${DEFAULT_CONTACTO_PUBLICO} · +258 84 448 6666.`,
      },
      { status: 502 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      referencia,
      destino: DEFAULT_CONTACTO_PUBLICO,
      canal,
      mensagem: `O seu pedido ${referencia} foi finalizado e enviado automaticamente para ${DEFAULT_CONTACTO_PUBLICO}.`,
    },
    { status: 200 }
  );
}
