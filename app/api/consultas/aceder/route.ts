import { NextResponse } from "next/server";
import {
  CONSULTA_COOKIE_NAME,
  CONSULTA_SESSION_COOKIE_NAME,
  assinarSessaoPedido,
  autenticarPedidoPorContacto,
} from "@/lib/consultas/pedidos-store.server";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, erro: "Dados de acesso inválidos." },
      { status: 400 }
    );
  }

  const referencia = String(body.referencia ?? "").trim();
  const contacto = String(body.contacto ?? "").trim();

  if (!referencia || !contacto) {
    return NextResponse.json(
      {
        ok: false,
        erro: "Indique a referência do pedido e o correio electrónico ou telefone utilizado no pedido.",
      },
      { status: 400 }
    );
  }

  const pedido = autenticarPedidoPorContacto(referencia, contacto);
  if (!pedido) {
    return NextResponse.json(
      {
        ok: false,
        erro: "Não foi possível validar a referência com o contacto indicado.",
      },
      { status: 401 }
    );
  }

  const isHttps =
    request.headers.get("x-forwarded-proto") === "https" ||
    request.url.startsWith("https://");

  const response = NextResponse.json({ ok: true, pedido }, { status: 200 });
  response.cookies.set(CONSULTA_COOKIE_NAME, pedido.referencia, {
    httpOnly: true,
    sameSite: "lax",
    secure: isHttps,
    path: "/",
    maxAge: 60 * 60 * 24,
  });
  response.cookies.set(CONSULTA_SESSION_COOKIE_NAME, assinarSessaoPedido(pedido), {
    httpOnly: true,
    sameSite: "lax",
    secure: isHttps,
    path: "/",
    maxAge: 60 * 60 * 24,
  });
  return response;
}

export async function DELETE(request: Request) {
  const isHttps =
    request.headers.get("x-forwarded-proto") === "https" ||
    request.url.startsWith("https://");

  const response = NextResponse.json({ ok: true }, { status: 200 });
  response.cookies.set(CONSULTA_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: isHttps,
    path: "/",
    maxAge: 0,
  });
  response.cookies.set(CONSULTA_SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: isHttps,
    path: "/",
    maxAge: 0,
  });
  return response;
}
