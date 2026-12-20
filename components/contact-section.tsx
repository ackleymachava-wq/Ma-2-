
"use client";

import { useState } from "react";
import Link from "next/link";
import {
    ArrowRight,
    ArrowUpRight,
    Clock3,
    Mail,
    MapPin,
    MessageCircle,
    Phone,
    ShieldCheck,
} from "lucide-react";
import { Button } from "./ui/button";

const WHATSAPP_NUMBER = "+258844486666";

const areas = [
    {
        value: "advocacia",
        label: "Advocacia e Contencioso",
        category: "Advocacia/Processo",
    },
    {
        value: "solicitadoria",
        label: "Solicitadoria Jurídica",
        category: "Solicitadoria",
    },
    {
        value: "contratos",
        label: "Contratos e Documentos",
        category: "Contrato/Documento",
    },
    {
        value: "compliance",
        label: "Compliance e Assessoria Regulatória",
        category: "Compliance/Regulação",
    },
    {
        value: "arbitragem",
        label: "Arbitragem e Resolução de Litígios",
        category: "Arbitragem",
    },
    {
        value: "propriedade-industrial",
        label: "Marcas e Propriedade Industrial",
        category: "Marca/Propriedade Industrial",
    },
    {
        value: "geral",
        label: "Consulta Jurídica Geral",
        category: "Consulta Geral",
    },
];

const clientTypes = [
    "Particular",
    "Empresa / Organização",
    // "Profissional / Empreendedor",
    // "Cliente Empresarial Recorrente",
];

const urgencyLevels = [
    "Normal — sem prazo imediato",
    "Prioritário — requer atenção breve",
    "Urgente — existe um prazo próximo",
];

function getTriageCategory(area: string, clientType: string) {
    // if (clientType === "Cliente Empresarial Recorrente") {
    //     return "Cliente Empresarial Recorrente";
    // }

    return areas.find((item) => item.value === area)?.category ?? "Consulta Geral";
}

export default function ContactSection() {
    const [submitError, setSubmitError] = useState("");
    const [area, setArea] = useState("");
    const [clientType, setClientType] = useState("");

    const triageCategory = getTriageCategory(area, clientType);

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setSubmitError("");
        const form = event.currentTarget;
        const data = new FormData(form);
        const email = String(data.get("email") || "").trim();
        const phone = String(data.get("phone") || "").trim();

        if (!email && !phone) {
            setSubmitError("Indique o seu endereço de correio electrónico ou o seu número de telefone para podermos responder.");
            form.querySelector<HTMLInputElement>('[name="email"]')?.focus();
            return;
        }

        // Sem backend configurado neste formulário, não apresenta falso sucesso.
        setSubmitError("Não foi possível confirmar o envio através deste formulário. Por favor, contacte o escritório directamente através de geral@nhampule.com, consultas@nhampule.com ou +258 84 448 6666.");
    }

    return (
        <section
            id="contacto"
            className="bg-white py-20 md:py-28"
        >
            <div className="w-full px-4 lg:px-10">

                {/* Cabeçalho */}
                <div className="mb-14 max-w-2xl">
                    {/* <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#B69A62]">
            Estamos disponíveis para ajudar
          </span> */}

                    <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#172B46] md:text-3xl">
                        Vamos conversar <br/>sobre a sua necessidade jurídica?
                    </h2>

                    <p className="mt-5 text-base leading-7 text-gray-600">
                        Indique apenas o seu nome, um contacto e o tema geral.
                        Não envie documentos nem dados de terceiros.
                    </p>
                </div>

                <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">

                    {/* Informações de contacto */}
                    <aside className="flex flex-col">
                        <div className="bg-[#172B46] p-8 text-white md:p-10">
                            <span className="text-sm font-medium text-[#B69A62]">
                                Contacto directo
                            </span>

                            <h3 className="mt-5 text-2xl font-semibold leading-snug">
                                Precisa de falar connosco?
                            </h3>

                            <p className="mt-4 text-sm leading-6 text-white/70">
                                Escolha o canal mais conveniente. Estamos disponíveis
                                para receber o seu pedido e orientar os próximos passos.
                            </p>

                            <Button variant="ghost" className="mt-8 hover:bg-green-600 hover:text-white" render={
                                <Link
                                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Olá, gostaria de contactar o escritório NHAMPULE.")}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-8 flex w-full items-center justify-center gap-3 bg-green-500 hover:bg-green-700 px-6 py-6 text-sm font-semibold text-white transition-colors"
                                >
                                    <MessageCircle size={24} className="size-6" />
                                    Falar por WhatsApp
                                    <ArrowUpRight size={16} />
                                </Link>
                            }></Button>

                            <div className="mt-8 space-y-6 border-t border-white/15 pt-8">
                                <div className="flex gap-4">
                                    <Phone size={20} strokeWidth={1.2} className="shrink-0 text-[#B69A62]" />
                                    <div>
                                        <p className="text-sm font-normal">Telefone</p>
                                        <Link href="tel:+258844486666" className="mt-1 text-sm text-white/60">+258 84 448 6666</Link>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <Mail size={20} strokeWidth={1.2} className="shrink-0 text-[#B69A62]" />
                                    <div>
                                        <p className="text-sm font-normal">E-mail</p>
                                        <Link href="mailto:geral@nhampule.com" className="mt-1 text-sm text-white/60">geral@nhampule.com</Link>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <MapPin size={20} strokeWidth={1.2} className="shrink-0 text-[#B69A62]" />
                                    <div>
                                        <p className="text-sm font-normal">Localização</p>
                                        <p className="mt-1 text-sm text-white/60">
                                            Maputo, Moçambique
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <Clock3 size={20} strokeWidth={1.2} className="shrink-0 text-[#B69A62]" />
                                    <div>
                                        <p className="text-sm font-normal">Horário de atendimento</p>
                                        <p className="mt-1 text-sm text-white/60">
                                            Segunda a sexta-feira
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 flex gap-4 border border-gray-200 p-6">
                            <ShieldCheck
                            strokeWidth={1.2}
                                size={30}
                                className="shrink-0 text-[#B69A62]"
                            />
                            <div>
                                <h4 className="text-base font-medium text-[#172B46]">
                                    Confidencialidade
                                </h4>
                                <p className="mt-2 text-sm text-gray-500">
                                    Os documentos enviados serão tratados com confidencialidade
                                    e de acordo com as regras aplicáveis de protecção de dados.
                                    Evite enviar informações que não sejam necessárias à
                                    apreciação do seu pedido.
                                </p>
                            </div>
                        </div>
                    </aside>

                    {/* Formulário */}
                    <div className="border border-gray-200 bg-[#FCFCFB] p-6 md:p-10">
                        <>
                                <div className="mb-8">
                                    <h3 className="text-2xl font-semibold text-[#172B46]">
                                        Pedido de assistência jurídica
                                    </h3>
                                    <p className="mt-3 border-l-2 border-[#B69A62] pl-4 text-sm leading-6 text-gray-600">
                                        Indique apenas o seu nome, um contacto e o tema geral. Não envie documentos nem dados de terceiros. O envio do pedido não confirma a consulta nem suspende prazos. Se tiver um prazo em curso, procure assistência sem aguardar pela resposta ao formulário.
                                    </p>
                                    <p className="mt-3 border-l-2 border-[#B69A62] pl-4 text-sm leading-6 text-gray-600">
                                        <strong>Aviso de prevenção de fraude:</strong> Nunca lhe pediremos o PIN, a palavra-passe ou códigos de confirmação. Se receber instruções de pagamento diferentes das acordadas, suspenda a operação e confirme por um contacto do escritório que já conheça.
                                    </p>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-7">

                                    {/* Dados pessoais */}
                                    <div>
                                        <h4 className="mb-5 text-sm font-semibold uppercase tracking-wider text-[#172B46]">
                                            01. Os seus dados
                                        </h4>

                                        <div className="grid gap-5 sm:grid-cols-2">
                                            <div className="sm:col-span-2">
                                                <label className="form-label">
                                                    Nome completo *
                                                </label>
                                                <input
                                                    type="text"
                                                    name="fullName"
                                                    required
                                                    autoComplete="name"
                                                    placeholder="O seu nome completo"
                                                    className="form-input"
                                                />
                                            </div>

                                            <div>
                                                <label className="form-label">
                                                    E-mail
                                                </label>
                                                <input
                                                    type="email"
                                                    name="email"
                                                    autoComplete="email"
                                                    placeholder="nome@exemplo.com"
                                                    className="form-input"
                                                />
                                            </div>

                                            <div>
                                                <label className="form-label">
                                                    Telefone / WhatsApp
                                                </label>
                                                <input
                                                    type="tel"
                                                    name="phone"
                                                    autoComplete="tel"
                                                    placeholder="+258 XX XXX XXXX"
                                                    className="form-input"
                                                />
                                            </div>
                                            <p className="sm:col-span-2 -mt-2 text-xs text-gray-500">
                                                Indique pelo menos um contacto (e-mail ou telefone).
                                            </p>

                                            <div className="sm:col-span-2">
                                                <label className="form-label">
                                                    Tipo de cliente *
                                                </label>
                                                <select
                                                    name="clientType"
                                                    required
                                                    value={clientType}
                                                    onChange={(e) => setClientType(e.target.value)}
                                                    className="form-input"
                                                >
                                                    <option value="">Seleccione uma opção</option>
                                                    {clientTypes.map((type) => (
                                                        <option key={type} value={type}>
                                                            {type}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="border-t border-gray-200" />

                                    {/* Assunto jurídico */}
                                    <div>
                                        <h4 className="mb-5 text-sm font-semibold uppercase tracking-wider text-[#172B46]">
                                            02. Sobre o seu pedido
                                        </h4>

                                        <div className="space-y-5">
                                            <div>
                                                <label className="form-label">
                                                    Área jurídica pretendida *
                                                </label>
                                                <select
                                                    name="area"
                                                    required
                                                    value={area}
                                                    onChange={(e) => setArea(e.target.value)}
                                                    className="form-input"
                                                >
                                                    <option value="">Seleccione a área</option>
                                                    {areas.map((item) => (
                                                        <option key={item.value} value={item.value}>
                                                            {item.label}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>

                                            <div>
                                                <label className="form-label">
                                                    Descrição breve do assunto *
                                                </label>
                                                <textarea
                                                    name="description"
                                                    required
                                                    rows={5}
                                                    minLength={10}
                                                    placeholder="Descreva brevemente a sua situação e o tipo de apoio de que necessita..."
                                                    className="form-input resize-y"
                                                />
                                                <p className="mt-2 text-xs text-gray-400">
                                                    Evite incluir dados pessoais ou informações
                                                    confidenciais que não sejam necessárias nesta fase.
                                                </p>
                                            </div>

                                            <div>
                                                <label className="form-label">
                                                    Grau de urgência *
                                                </label>
                                                <select
                                                    name="urgency"
                                                    required
                                                    defaultValue=""
                                                    className="form-input"
                                                >
                                                    <option value="" disabled>
                                                        Seleccione o grau de urgência
                                                    </option>
                                                    {urgencyLevels.map((level) => (
                                                        <option key={level} value={level}>
                                                            {level}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="border-t border-gray-200" />

                                    {/* Atendimento */}
                                    <div>
                                        <h4 className="mb-5 text-sm font-semibold uppercase tracking-wider text-[#172B46]">
                                            03. Preferências de atendimento
                                        </h4>

                                        <label className="form-label">
                                            Como prefere ser atendido? *
                                        </label>

                                        <div className="grid gap-3 sm:grid-cols-3">
                                            {[
                                                { value: "presencial", label: "Presencial" },
                                                { value: "online", label: "Online" },
                                                { value: "sem-preferencia", label: "Sem preferência" },
                                            ].map((option) => (
                                                <label
                                                    key={option.value}
                                                    className="flex cursor-pointer items-center gap-3 border border-gray-200 bg-white p-4 text-sm text-gray-700 transition-colors has-[:checked]:border-[#B69A62] has-[:checked]:bg-[#B69A62]/5"
                                                >
                                                    <input
                                                        type="radio"
                                                        name="attendance"
                                                        value={option.value}
                                                        required
                                                        className="accent-[#172B46]"
                                                    />
                                                    {option.label}
                                                </label>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="border-t border-gray-200" />

                                    {/* Não solicitar envio de documentos no primeiro contacto */}

                                    {/* Classificação preliminar */}
                                    <input
                                        type="hidden"
                                        name="triageCategory"
                                        value={triageCategory}
                                    />

                                    <div className="border-t border-gray-200" />

                                    {/* Consentimento */}
                                    <div>
                                        <label className="flex cursor-pointer items-start gap-3">
                                            <input
                                                type="checkbox"
                                                name="privacyConsent"
                                                required
                                                className="mt-1 h-4 w-4 shrink-0 accent-[#172B46]"
                                            />

                                            <span className="text-sm leading-6 text-gray-600">
                                                Li e aceito a{" "}
                                                <Link href="/politica-de-privacidade" className="font-semibold text-[#172B46] underline underline-offset-2">Política de Privacidade</Link>{" "}
                                                e autorizo o tratamento dos meus dados pessoais
                                                para efeitos de apreciação e resposta ao meu pedido. *
                                            </span>
                                        </label>
                                    </div>

                                    {submitError && (
                                        <p role="alert" className="text-sm leading-6 text-red-700">
                                            {submitError}
                                        </p>
                                    )}

                                    <p className="text-xs leading-5 text-gray-500">
                                        O envio do pedido não confirma a consulta nem suspende prazos. Se tiver um prazo em curso, procure assistência sem aguardar pela resposta ao formulário.
                                    </p>

                                    <button
                                        type="submit"
                                        className="flex w-full items-center justify-center gap-3 bg-[#172B46] px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#243e60]"
                                    >
                                        Enviar pedido de assistência
                                        <ArrowRight size={17} />
                                    </button>

                                    <p className="text-center text-xs text-gray-400">
                                        Os campos assinalados com * são obrigatórios.
                                    </p>
                                </form>
                        </>
                    </div>
                </div>
            </div>

            <style jsx>{`
        .form-label {
          display: block;
          margin-bottom: 9px;
          font-size: 14px;
          font-weight: 400;
          color: #172b46;
        }

        .form-input {
          width: 100%;
          border: 1px solid #e5e7eb;
          background: #fff;
          padding: 13px 14px;
          font-size: 14px;
          color: #172b46;
          outline: none;
          transition: border-color 0.2s;
        }

        .form-input:focus {
          border-color: #b69a62;
        }

        .form-input::placeholder {
          color: #9ca3af;
        }
      `}</style>
        </section>
    );
}
