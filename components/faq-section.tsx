
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  MessageCircle,
  MessageCircleQuestion,
} from "lucide-react";

const faqs = [
  {
    question: "Recebi uma notificação do tribunal. O que devo fazer?",
    answer: "Guardar a notificação, anotar a data de receção e procurar aconselhamento de imediato, porque os prazos processuais são curtos e a sua perda pode prejudicar a defesa.",
  },
  {
    question: "Preciso de me deslocar a Maputo?",
    answer: "Nem sempre. Muitos assuntos podem começar por email/telefone e por envio de cópias. Se for necessária presença, o escritório informa previamente.",
  },
  {
    question: "Que documentos devo trazer para a primeira consulta?",
    answer: "Documento de identificação, notificações recebidas e todos os documentos relacionados com o assunto, mesmo os que pareçam pouco importantes.",
  },
  {
    question: "O envio de um formulário significa que já sou cliente / que o escritório me representa?",
    answer: "Não. A representação só existe após aceitação expressa e constituição de mandato/procuração, quando aplicável.",
  },
  {
    question: "Posso acrescentar informação depois de enviar o pedido?",
    answer: "Sim, respondendo ao email de confirmação ou contactando geral@nhampule.com, indicando o nome e o assunto.",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="perguntas-frequentes"
      aria-labelledby="faq-heading"
      className="bg-[#F8F8F6] py-20 md:py-28"
    >
      <div className="w-full px-4 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-20">

          {/* Left content */}
          <div className="lg:col-span-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#172B46] bg-[#172B46] p-4">
              <MessageCircleQuestion strokeWidth={1.2} className="h-6 w-6 text-white" />
              {/* <span className="text-sm font-normal text-white">
                Esclarecimentos
              </span> */}
            </div>

            <h2
              id="faq-heading"
              className="mt-6 text-3xl font-semibold leading-tight text-[#172B46] md:text-4xl"
            >
              Perguntas
              <br />
              Frequentes
            </h2>

            <p className="mt-5 max-w-md text-sm text-slate-600 md:text-base">
              Reunimos algumas respostas para esclarecer dúvidas sobre
              os nossos serviços, formas de atendimento e procedimentos.
            </p>

            {/* <div className="mt-10 rounded-xl border border-[#172B46]/10 bg-white p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#172B46]/5">
                  <MessageCircle className="h-10 w-10 text-[#172B46]" />
                </div>

                <div>
                  <p className="text-base text-[#172B46]">
                    Precisa de esclarecimentos?
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Estamos disponíveis para o ajudar.
                  </p>
                </div>
              </div>

              <Link
                href="/contacto"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#172B46] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#243D5E]"
              >
                Fale connosco
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div> */}
          </div>

          {/* FAQ accordion */}
          <div className="lg:col-span-8">
            <div className="divide-y divide-[#172B46]/10 border-y border-[#172B46]/10">
              {faqs.map((faq, index) => {
                const isOpen = openIndex === index;
                const answerId = `faq-answer-${index}`;

                return (
                  <div key={faq.question} className="py-1">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() =>
                        setOpenIndex(isOpen ? null : index)
                      }
                      className="flex w-full items-center justify-between gap-10 py-6 text-left"
                    >
                      <span className="flex items-center gap-4">
                        <span className="text-2xl font-normal text-[#B69A62]">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="text-sm font-normal text-[#172B46] transition-colors hover:text-[#96783F] md:text-lg">
                          {faq.question}
                        </span>
                      </span>

                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#172B46]/10 transition-all duration-300 ${
                          isOpen
                            ? "rotate-180 border-[#B69A62] bg-[#B69A62]/10"
                            : "rotate-0 bg-white"
                        }`}
                      >
                        <ChevronDown
                          className="h-4 w-4 text-[#172B46]"
                        />
                      </span>
                    </button>

                    <div
                      id={answerId}
                      hidden={!isOpen}
                      className="pb-6 pl-10 pr-12"
                    >
                      <p className="max-w-2xl text-base leading-7 text-slate-600">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* More questions */}
            <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <p className="text-sm text-slate-500">
                Pretende obter mais informações?
              </p>

              <Link
                href="/perguntas-frequentes"
                className="group inline-flex items-center gap-2 pb-2 text-base text-[#172B46] transition-colors hover:text-[#96783F] border-b border-[#B69A62]"
              >
                Consultar todas as perguntas
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
