"use client";
import { FormEvent, ReactNode, useRef, useState } from "react";
import { Building2, CalendarDays, Clock3, FileText, Mail, MessageSquare, Phone, UserRound } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { PedidoConsultaResumo } from "@/components/consultas/area-reservada-consulta";
import type { PropostaViewData } from "@/components/consultas/consulta-fluxo";

export type RequestFormKind = "consulta" | "diligencia" | "institucional" | "contacto";

export type ConsultaCriadaPayload = {
  pedido: PedidoConsultaResumo;
  proposta: PropostaViewData;
  valoresFormulario: Record<string, string>;
};

type ContactValues = { nome: string; email: string; telefone: string };

type FieldIconType = "person" | "email" | "phone" | "building" | "calendar" | "clock" | "document" | "message";

const FIELD_ICONS: Record<FieldIconType, typeof UserRound> = {
  person: UserRound,
  email: Mail,
  phone: Phone,
  building: Building2,
  calendar: CalendarDays,
  clock: Clock3,
  document: FileText,
  message: MessageSquare,
};

function FieldIcon({ type }: { type: FieldIconType }) {
  const Icon = FIELD_ICONS[type];
  return <Icon aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-[#B69A62]" strokeWidth={1.4} />;
}

export default function RequestForm({
  kind,
  defaultValues,
  onConsultaCriada,
}: {
  kind: RequestFormKind;
  defaultValues?: Record<string, string>;
  onConsultaCriada?: (payload: ConsultaCriadaPayload) => void;
}) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");

  const field = (label: string, type: FieldIconType, control: ReactNode, className = "") => (
    <label className={`field ${className}`}>
      {label}
      <span className="form-field-control relative block">{control && <FieldIcon type={type} />}{control}</span>
    </label>
  );

  const contactFields = (values?: Partial<ContactValues>) => (
    <>
      <div>{field("Nome *", "person", <input required name="nome" defaultValue={values?.nome} autoComplete="name" />)}</div>
      <div>{field("Correio electrónico", "email", <input type="email" name="email" defaultValue={values?.email} autoComplete="email" />)}</div>
      <div>{field("Telefone ou WhatsApp", "phone", <input name="telefone" defaultValue={values?.telefone} autoComplete="tel" />)}</div>
      <p className="sm:col-span-2 -mt-2 text-sm leading-6 text-slate-600">Indique o seu número de telefone ou o seu endereço de correio electrónico para podermos responder.</p>
    </>
  );

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setError("");
    const form = e.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") || "").trim();
    const telefone = String(data.get("telefone") || "").trim();

    if (!form.checkValidity()) {
      setError("Verifique os campos assinalados antes de enviar o pedido.");
      form.reportValidity();
      return;
    }

    if (!email && !telefone) {
      setError("Indique o seu número de telefone ou o seu endereço de correio electrónico para podermos responder.");
      const contact = form.querySelector<HTMLInputElement>('[name="email"]');
      contact?.focus();
      return;
    }

    const recipient = kind === "consulta" ? "consultas@nhampule.com" : "geral@nhampule.com";

    setSubmitting(true);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);

    try {
      if (kind === "consulta") {
        const response = await fetch("/api/consultas/pedido", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            ...Object.fromEntries(data.entries()),
            privacidade: form.querySelector<HTMLInputElement>('[name="privacidade"]')?.checked === true,
          }),
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok || result?.ok !== true) {
          setError(
            typeof result?.erro === "string"
              ? result.erro
              : `Não foi possível confirmar o envio. Os dados preenchidos foram mantidos para que possa rever ou contactar directamente o escritório:\n\n${recipient} · +258 84 448 6666`
          );
          return;
        }
        if (onConsultaCriada && result?.pedido && result?.proposta) {
          const valoresFormulario: Record<string, string> = {};
          for (const [k, v] of data.entries()) {
            valoresFormulario[k] = String(v);
          }
          onConsultaCriada({
            pedido: result.pedido as PedidoConsultaResumo,
            proposta: result.proposta as PropostaViewData,
            valoresFormulario,
          });
          return;
        }
        setReference(String(result.referencia || ""));
        setSubmitted(true);
        router.push("/area-reservada/consulta");
        return;
      }

      const subject =
        kind === "diligencia"
          ? "Pedido de diligência — NHAMPULE"
          : kind === "institucional"
            ? "Pedido institucional — NHAMPULE"
            : "Mensagem de contacto — NHAMPULE";

      const response = await fetch(`https://formsubmit.co/ajax/${recipient}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          ...Object.fromEntries(data.entries()),
          _subject: subject,
          _replyto: email || undefined,
          _template: "table",
        }),
      });

      const result = await response.json().catch(() => ({}));
      const isSuccess = result?.success === true || result?.success === "true";
      if (!response.ok || !isSuccess) throw new Error("submit_failed");
      setSubmitted(true);
    } catch {
      setError(`Não foi possível confirmar o envio. Os dados preenchidos foram mantidos para que possa rever ou contactar directamente o escritório:\n\n${recipient} · +258 84 448 6666`);
    } finally {
      clearTimeout(timeoutId);
      setSubmitting(false);
    }
  }

  function scrollToForm() {
    document.getElementById("pedido-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  if (submitted) {
    const success =
      kind === "consulta" ? (
        <>
          <strong>Pedido recebido</strong>
          <br />
          <br />
          Recebemos o seu pedido <strong>{reference}</strong>. Aguarde a confirmação. O pedido não suspende prazos legais.
          <br />
          <br />
          Após a verificação de disponibilidade, conflitos e agenda, os valores, condições e meios de pagamento aplicáveis serão enviados exclusivamente em privado. Se tiver um prazo em curso, procure assistência sem aguardar pela resposta ao formulário.
        </>
      ) : (
        <>
          <strong>Pedido recebido</strong>
          <br />
          <br />
          Acusamos a recepção do seu pedido. Este aviso não confirma a consulta, não constitui aceitação do assunto nem suspende prazos. Se tiver um prazo em curso, procure assistência sem aguardar pela resposta.
        </>
      );
    return (
      <div className="border border-[#B69A62]/40 bg-white p-8 md:p-10 space-y-6">
        {kind === "consulta" && (
          <div className="flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A58A55]">
              Pedido registado · A abrir detalhes...
            </p>
            <ol className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
              <li className="text-emerald-700">1. Pedido</li>
              <li aria-hidden="true">/</li>
              <li className="font-semibold text-[#172B46]">2. Detalhes e proposta</li>
              <li aria-hidden="true">/</li>
              <li>3. Checkout</li>
            </ol>
          </div>
        )}
        <p className="text-sm leading-7 text-[#172B46]">{success}</p>
        {kind === "consulta" && (
          <div className="flex flex-col gap-3 pt-1 sm:flex-row">
            <Link
              href="/area-reservada/consulta"
              className="inline-flex items-center justify-center bg-[#172B46] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#B69A62] hover:text-[#172B46]"
            >
              Ver detalhes da proposta
            </Link>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setReference("");
                setError("");
              }}
              className="inline-flex items-center justify-center border border-[#172B46] px-6 py-3.5 text-sm font-semibold text-[#172B46] transition hover:border-[#B69A62]"
            >
              Enviar outro pedido
            </button>
          </div>
        )}
        <p className="border-l-2 border-[#B69A62] pl-4 text-sm leading-7 text-slate-600">
          <strong>Aviso de prevenção de fraude:</strong> Nunca lhe pediremos o PIN, a palavra-passe ou códigos de confirmação. Se receber instruções de pagamento diferentes das acordadas, suspenda a operação e confirme por um contacto do escritório que já conheça.
        </p>
      </div>
    );
  }

  return (
    <>
      {kind !== "institucional" && kind !== "consulta" && (
        <button type="button" onClick={scrollToForm} className="mx-auto mb-8 flex flex-col items-center gap-2 text-[#172B46]" aria-label="Role para baixo até ao formulário">
          <svg className="h-12 w-12 text-[#B69A62] motion-safe:animate-[scrollHint_2.2s_ease-in-out_infinite]" viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="1.3" />
            <path d="M24 15v17m0 0-6-6m6 6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-xs text-[#172B46]">Role para baixo</span>
        </button>
      )}

      <form ref={formRef} id="pedido-form" method="post" action="#pedido-form" noValidate onSubmit={submit} className="bg-white p-7 md:p-10">
        {kind === "consulta" && (
          <div className="mb-7 flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A58A55]">
              Passo 1 de 3 · Dados do pedido
            </p>
            <ol className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
              <li className="font-semibold text-[#172B46]">1. Pedido</li>
              <li aria-hidden="true">/</li>
              <li>2. Detalhes e proposta</li>
              <li aria-hidden="true">/</li>
              <li>3. Checkout</li>
            </ol>
          </div>
        )}
        <div className="mb-7 space-y-4">
          <p className="border-l-2 border-[#B69A62] pl-4 text-sm leading-7 text-slate-600">
            Indique apenas o seu nome, um contacto e o tema geral. Não envie documentos nem dados de terceiros. O envio do pedido não confirma a consulta nem suspende prazos. Se tiver um prazo em curso, procure assistência sem aguardar pela resposta ao formulário.
          </p>
          <p className="border-l-2 border-[#B69A62] pl-4 text-sm leading-7 text-slate-600">
            <strong>Aviso de prevenção de fraude:</strong> Nunca lhe pediremos o PIN, a palavra-passe ou códigos de confirmação. Se receber instruções de pagamento diferentes das acordadas, suspenda a operação e confirme por um contacto do escritório que já conheça.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {kind === "consulta" ? <>
            <div className="sm:col-span-2 scroll-mt-24" id="primeiro-campo">{field("Tema breve *", "document", <textarea required name="tema" rows={4} defaultValue={defaultValues?.tema} className="resize-y" placeholder="Indique o tema geral em poucas palavras, sem documentos nem dados de terceiros." />)}</div>
            {contactFields({ nome: defaultValues?.nome, email: defaultValues?.email, telefone: defaultValues?.telefone })}
            {field("Como prefere ser atendido? *", "message", <select required name="atendimento" defaultValue={defaultValues?.atendimento || "VIDEO"}><option value="VIDEO">Por videoconferência</option><option value="PRESENCIAL">Presencialmente em Maputo</option></select>)}
            {field("Qual é a prioridade? *", "clock", <select required name="prioridade" defaultValue={defaultValues?.prioridade || "NORMAL"}><option value="NORMAL">Normal</option><option value="URGENTE">Urgente</option></select>)}
            <div className="sm:col-span-2">
              <label className="field">Quando está disponível?</label>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>{field("Data preferida", "calendar", <input type="date" name="data" defaultValue={defaultValues?.data} />)}</div>
                <div>{field("Período preferido", "clock", <select name="periodo" defaultValue={defaultValues?.periodo || "Manhã"}><option>Manhã</option><option>Tarde</option><option>Horário a combinar</option></select>)}</div>
              </div>
              <p className="mt-3 text-sm text-slate-600">As horas indicadas correspondem à hora de Maputo.</p>
            </div>
            <div className="sm:col-span-2">
              {field("Eventual prazo legal (se existir)", "calendar", <input type="date" name="prazo_legal" defaultValue={defaultValues?.prazo_legal} />)}
              <p className="mt-2 text-sm text-slate-600">A indicação de urgência ou de prazo legal serve apenas para alertar o escritório. O envio do pedido não suspende prazos legais.</p>
            </div>
            <div className="sm:col-span-2 text-sm leading-7 text-slate-600">
              <span>Antes de enviar o seu pedido, consulte a <Link href="/politica-de-privacidade" className="underline underline-offset-4">Política de Privacidade</Link>. Os valores, condições e meios de pagamento aplicáveis são comunicados apenas em privado após verificação da agenda e de eventuais conflitos.</span>
            </div>
          </> : kind === "diligencia" ? <>
            <div className="sm:col-span-2 scroll-mt-24" id="primeiro-campo">{field("Qual é a diligência pretendida? *", "document", <textarea required name="diligencia" rows={4} placeholder="Por exemplo, obter uma certidão predial ou acompanhar um pedido de registo." />)}</div>
            {contactFields()}
            <div><label className="field">Onde deve ser tratada?</label><div className="form-field-control relative block"><FieldIcon type="building" /><input name="entidade" placeholder="Entidade ou serviço, se conhecido" /></div></div>
            {field("Localidade", "building", <input name="localidade" />)}
            <div className="sm:col-span-2">{field("Já iniciou o procedimento?", "document", <select name="fase"><option>Ainda não</option><option>Sim, aguardo resposta</option><option>Recebi um pedido de correcção ou de documentos</option></select>)}</div>
            <div className="sm:col-span-2 text-sm leading-7 text-slate-600"><Link href="/politica-de-privacidade" className="underline underline-offset-4">Política de Privacidade</Link><p className="mt-3">Antes de enviar, evite nomes de terceiros, números de identificação, dados bancários, processos completos e outros dados reservados. Se forem necessários documentos, combinaremos consigo o meio de envio.</p></div>
          </> : kind === "institucional" ? <>
            <div className="sm:col-span-2">{field("Entidade requerente", "building", <input name="entidade" required placeholder="Nome da empresa ou instituição *" />)}</div>
            <div className="sm:col-span-2">{field("Nome *", "person", <input required name="nome" autoComplete="name" />)}</div>
            {field("Departamento ou área requerente", "building", <input name="departamento" />)}
            {field("Função de quem apresenta o pedido", "person", <input name="funcao" />)}
            {field("Correio electrónico", "email", <input type="email" name="email" autoComplete="email" />)}
            {field("Telefone ou WhatsApp", "phone", <input name="telefone" autoComplete="tel" />)}
            <p className="sm:col-span-2 -mt-2 text-sm leading-6 text-slate-600">Indique o nome e pelo menos um contacto da pessoa que deverá receber a resposta.</p>
            <div className="sm:col-span-2">{field("Tipo de acompanhamento", "document", <select name="tipo"><option>Diligência pontual</option><option>Acompanhamento regular por avença</option><option>A definir em conjunto</option></select>)}</div>
            <div className="sm:col-span-2">{field("Resultado pretendido *", "message", <textarea required name="resultado" rows={5} placeholder="Por exemplo, confirmar o estado de um registo de garantia ou preparar a documentação de uma deliberação social." />)}<p className="mt-3 text-sm text-slate-600">Reserve os dados de clientes, trabalhadores e operações para o canal que vier a ser acordado com o escritório.</p></div>
            <div className="sm:col-span-2 text-sm leading-7 text-slate-600"><Link href="/politica-de-privacidade" className="underline underline-offset-4">Política de Privacidade</Link><p className="mt-3">Antes de enviar, evite nomes de terceiros, números de identificação, dados bancários, processos completos e outros dados reservados. Se forem necessários documentos, combinaremos consigo o meio de envio.</p></div>
          </> : <>
            <div>{field("Nome *", "person", <input required name="nome" autoComplete="name" />)}</div>
            <div>{field("Correio electrónico", "email", <input type="email" name="email" autoComplete="email" />)}</div>
            <div>{field("Telefone ou WhatsApp", "phone", <input name="telefone" autoComplete="tel" />)}</div>
            <p className="sm:col-span-2 -mt-2 text-sm leading-6 text-slate-600">Indique o seu número de telefone ou o seu endereço de correio electrónico para podermos responder.</p>
            <div className="sm:col-span-2">{field("Assunto *", "document", <input required name="assunto" />)}</div>
            <div className="sm:col-span-2">{field("Mensagem breve *", "message", <textarea required name="mensagem" rows={5} placeholder="Se não souber em que área se enquadra a sua questão, descreva-a em poucas palavras." />)}</div>
            <div className="sm:col-span-2">
              <p className="border-l-2 border-[#B69A62] pl-4 text-sm leading-7 text-slate-600">Antes de enviar</p>
              <p className="mt-3 text-sm leading-7 text-slate-600">Indique apenas o seu nome, um contacto e o tema geral. Não envie documentos nem dados de terceiros. O envio do pedido não confirma a consulta nem suspende prazos. Se tiver um prazo em curso, procure assistência sem aguardar pela resposta ao formulário.</p>
            </div>
          </>}
        </div>

        {kind === "contacto" && <label className="mt-7 flex items-start gap-3 text-sm leading-6 text-slate-600"><input required type="checkbox" name="privacidade" className="mt-1 h-4 w-4 accent-[#172B46]" /><span>Li a <Link href="/politica-de-privacidade" className="underline underline-offset-4">Política de Privacidade</Link> e autorizo a utilização dos dados indicados para análise e resposta ao meu pedido. *</span></label>}

        {kind !== "contacto" && <label className="mt-7 flex items-start gap-3 text-sm leading-6 text-slate-600"><input required type="checkbox" name="privacidade" className="mt-1 h-4 w-4 accent-[#172B46]" /><span>Li a <Link href="/politica-de-privacidade" className="underline underline-offset-4">Política de Privacidade</Link> e autorizo a utilização dos dados indicados para análise e resposta ao meu pedido. *</span></label>}

        {error && <p role="alert" className="mt-5 whitespace-pre-line text-sm text-red-700">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="mt-8 inline-flex bg-[#172B46] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#B69A62] hover:text-[#172B46] disabled:cursor-wait disabled:opacity-60"
        >
          {submitting
            ? kind === "consulta"
              ? "A preparar os detalhes..."
              : "A enviar..."
            : kind === "consulta"
              ? "Enviar pedido"
              : kind === "diligencia"
                ? "Enviar pedido de diligência"
                : kind === "institucional"
                  ? "Enviar pedido institucional"
                  : "Enviar mensagem"}
        </button>
      </form>
    </>
  );
}
