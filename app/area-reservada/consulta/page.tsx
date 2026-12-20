import type { Metadata } from "next";
import { Lock } from "lucide-react";
import { ServicePageLayout } from "@/components/pages/service-page-layout";
import AreaReservadaConsulta, {
  type ConsultaOpcaoView,
  type MudancaExemploView,
} from "@/components/consultas/area-reservada-consulta";
import {
  PAGAMENTOS_CONFIG,
  calcularPagamentoConsulta,
  formatarCentavosParaMT,
  listarMeiosParaPrioridade,
  type ConsultaCaso,
} from "@/lib/consultas/pagamentos-regras";

export const metadata: Metadata = {
  title: "Área Reservada — Consulta e Pagamento | NHAMPULE",
  description: "Consulta privada da proposta de honorários e acompanhamento de pagamento.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AreaReservadaConsultaPage() {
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

  return (
    <ServicePageLayout
      showSectionLogo
      eyebrow="Área Reservada"
      title="Proposta e pagamento de consulta"
      description="Ambiente privado para revisão da proposta, aceitação e liquidação da provisão ou do saldo. Nesta fase encontra-se em modo de simulação, sem pagamentos reais."
      icon={<Lock size={54} strokeWidth={1} />}
    >
      <section className="px-6 py-20 md:px-10">
        <AreaReservadaConsulta
          opcoes={opcoes}
          mudancaExemplo={mudancaExemplo}
          duracaoMaximaMinutos={PAGAMENTOS_CONFIG.regras.duracao_maxima_minutos}
          prestadorPrevisto={PAGAMENTOS_CONFIG.canais.PAGINA_DO_PRESTADOR.prestador_previsto}
        />
      </section>
    </ServicePageLayout>
  );
}
