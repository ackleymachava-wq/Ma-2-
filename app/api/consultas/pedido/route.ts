import { NextResponse } from "next/server";
import {
  CONSULTA_COOKIE_NAME,
  CONSULTA_SESSION_COOKIE_NAME,
  assinarSessaoPedido,
  criarPedidoConsulta,
  toResumoPublicoPrivado,
} from "@/lib/consultas/pedidos-store.server";
import { buildPropostaViewData } from "@/lib/consultas/proposta-view.server";
import {
  PAGAMENTOS_CONFIG,
  type ConsultaModalidade,
  type ConsultaPrioridade,
} from "@/lib/consultas/pagamentos-regras";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, erro: "Pedido inválido. Verifique os campos preenchidos." },
      { status: 400 }
    );
  }

  const nome = String(body.nome ?? "").trim();
  const tema = String(body.tema ?? "").trim();
  const email = String(body.email ?? "").trim();
  const telefone = String(body.telefone ?? "").trim();
  const atendimentoRaw = String(body.atendimento ?? "").trim().toUpperCase();
  const prioridadeRaw = String(body.prioridade ?? "").trim().toUpperCase();
  const dataPreferida = String(body.data ?? "").trim().slice(0, 20);
  const periodoPreferido = String(body.periodo ?? "").trim().slice(0, 40);
  const prazoLegal = String(body.prazo_legal ?? "").trim().slice(0, 20);
  const privacidade = body.privacidade === true || body.privacidade === "on";

  if (!tema || !nome) {
    return NextResponse.json(
      { ok: false, erro: "Verifique os campos assinalados antes de enviar o pedido." },
      { status: 400 }
    );
  }

  if (!email && !telefone) {
    return NextResponse.json(
      {
        ok: false,
        erro: "Indique o seu número de telefone ou o seu endereço de correio electrónico para podermos responder.",
      },
      { status: 400 }
    );
  }

  if (email && !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, erro: "Indique um endereço de correio electrónico válido." },
      { status: 400 }
    );
  }

  if (!privacidade) {
    return NextResponse.json(
      { ok: false, erro: "Confirme a leitura da Política de Privacidade antes de enviar o pedido." },
      { status: 400 }
    );
  }

  const modalidade: ConsultaModalidade =
    atendimentoRaw === "PRESENCIAL" ? "PRESENCIAL" : "VIDEO";
  const prioridade: ConsultaPrioridade =
    prioridadeRaw === "URGENTE" ? "URGENTE" : "NORMAL";

  const { pedido, mensagem } = criarPedidoConsulta({
    nome,
    email,
    telefone,
    modalidade,
    prioridade,
    dataPreferida,
    periodoPreferido,
    prazoLegal,
  });

  const resumo = toResumoPublicoPrivado(pedido);
  const proposta = buildPropostaViewData();

  // Os valores, condições e meios só são devolvidos nesta resposta privada pós-envio
  // (nunca expostos no HTML público inicial de /marcar-consulta).
  const response = NextResponse.json(
    {
      ok: true,
      ambiente: PAGAMENTOS_CONFIG.ambiente,
      referencia: pedido.referencia,
      alertaUrgencia: pedido.alertaUrgencia,
      mensagem,
      pedido: resumo,
      proposta,
    },
    { status: 201 }
  );

  const isHttps =
    request.headers.get("x-forwarded-proto") === "https" ||
    request.url.startsWith("https://");

  response.cookies.set(CONSULTA_COOKIE_NAME, pedido.referencia, {
    httpOnly: true,
    sameSite: "lax",
    secure: isHttps,
    path: "/",
    maxAge: 60 * 60 * 24, // 24 horas em simulação
  });

  response.cookies.set(CONSULTA_SESSION_COOKIE_NAME, assinarSessaoPedido(resumo), {
    httpOnly: true,
    sameSite: "lax",
    secure: isHttps,
    path: "/",
    maxAge: 60 * 60 * 24,
  });

  return response;
}
