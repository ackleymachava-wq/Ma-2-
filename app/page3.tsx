"use client";

import { useState } from "react";
import {
  ArrowRight, ArrowUpRight, Menu, X, Phone, Mail, MapPin,
  Scale, FileText, Building2, Home, BriefcaseBusiness, Users,
  ShieldCheck, Clock3, CheckCircle2, ChevronDown, 
  // Facebook, Instagram
} from "lucide-react";

const services = [
  { icon: FileText, title: "Direito de Registo e Notariado", items: ["Registo automóvel e civil", "Registo predial e comercial", "Procurações e autenticação de documentos"] },
  { icon: Scale, title: "Assessoria Jurídica", items: ["Consulta e aconselhamento jurídico", "Análise e elaboração de contratos", "Apoio jurídico a particulares e empresas"] },
  { icon: Home, title: "Direito Imobiliário", items: ["Compra e venda de imóveis", "Arrendamento e gestão de património", "Transmissão e regularização de imóveis"] },
  { icon: Building2, title: "Direito Comercial e Societário", items: ["Constituição de empresas", "Alterações societárias", "Acordos, actas e deliberações"] },
  { icon: Users, title: "Condomínios", items: ["Cobrança de quotas", "Mediação de litígios", "Acompanhamento de assembleias"] },
  { icon: BriefcaseBusiness, title: "Contratos", items: ["Contratos comerciais e de trabalho", "Contratos de arrendamento", "Promessas de compra e venda"] },
  { icon: ShieldCheck, title: "Insolvências", items: ["Aconselhamento jurídico", "Reclamação de créditos", "Acompanhamento de processos"] },
  { icon: FileText, title: "Heranças e Partilhas", items: ["Identificação e relação de bens", "Mediação de partilhas", "Habilitações de herdeiros"] },
  { icon: Clock3, title: "Recuperação de Crédito", items: ["Cobrança extrajudicial", "Injunção e execução", "Acompanhamento de dívidas"] },
];

const faqs = [
  { q: "O que faz um solicitador?", a: "O solicitador presta aconselhamento e acompanhamento jurídico, pratica actos jurídicos por conta de terceiros e representa clientes nos termos permitidos pela legislação aplicável." },
  { q: "Em que situações posso recorrer a um solicitador?", a: "Pode procurar apoio para assuntos documentais, registos, contratos, questões imobiliárias, actividade empresarial e outros procedimentos jurídicos e administrativos." },
  { q: "É possível obter apoio jurídico à distância?", a: "Sim. O primeiro contacto e a análise inicial podem ser realizados por meios digitais, sempre que a natureza do assunto o permita." },
  { q: "Como posso agendar uma consulta?", a: "Pode utilizar o formulário de contacto nesta página ou ligar directamente para a nossa equipa para combinar o atendimento." },
];

const testimonials = [
  { quote: "A consultoria jurídica foi essencial para resolver questões que estavam pendentes há bastante tempo. Atendimento claro e eficiente.", name: "Roberto Ferreira", area: "Assessoria jurídica" },
  { quote: "O apoio na preparação dos contratos comerciais foi muito profissional. A atenção aos detalhes fez toda a diferença.", name: "Rui Marques", area: "Contratos" },
  { quote: "Na venda do meu imóvel, senti segurança em todas as etapas e recebi acompanhamento próximo durante o processo.", name: "Inês Gonçalo", area: "Direito imobiliário" },
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const nav = [
    ["Solicitadores", "#solicitador"], ["Serviços", "#servicos"],
    ["Sobre Nós", "#sobre"], ["Contactos", "#contactos"],
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#fbfaf8] text-[#252a30]">
      <div className="bg-[#172b46] px-5 py-2.5 text-xs text-white/85">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <span className="hidden sm:block">Acompanhamento jurídico próximo, claro e profissional</span>
          <a href="tel:+351256063396" className="ml-auto inline-flex items-center gap-2 tracking-wide"><Phone size={13}/> +351 256 063 396</a>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-black/5 bg-[#fbfaf8]/95 backdrop-blur">
        <div className="mx-auto flex h-[82px] max-w-7xl items-center justify-between px-5 lg:px-8">
          <a href="#" className="flex items-center gap-3" aria-label="Claudia Leite - início">
            <span className="flex h-11 w-11 items-center justify-center border border-[#b69a62] text-[#172b46]"><Scale size={23}/></span>
            <span className="leading-tight"><span className="block font-serif text-[21px] tracking-[.04em] text-[#172b46]">CLAUDIA LEITE</span><span className="mt-1 block text-[9px] uppercase tracking-[.27em] text-[#9b8356]">Solicitadora</span></span>
          </a>

          <nav className="hidden items-center gap-9 md:flex">
            {nav.map(([label, href]) => <a key={label} href={href} className="text-[12px] font-semibold uppercase tracking-[.12em] text-[#41464d] transition hover:text-[#b69a62]">{label}</a>)}
            <a href="#contactos" className="inline-flex items-center gap-2 bg-[#172b46] px-5 py-3 text-[11px] font-semibold uppercase tracking-[.12em] text-white transition hover:bg-[#b69a62]">Agendar consulta <ArrowUpRight size={14}/></a>
          </nav>
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu">{menuOpen ? <X/> : <Menu/>}</button>
        </div>
        {menuOpen && <nav className="border-t border-black/5 bg-[#fbfaf8] px-6 py-5 md:hidden">{nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)} className="block border-b border-black/5 py-3 text-sm uppercase tracking-wider">{label}</a>)}<a href="#contactos" onClick={() => setMenuOpen(false)} className="mt-4 inline-flex bg-[#172b46] px-5 py-3 text-xs uppercase tracking-wider text-white">Agendar consulta</a></nav>}
      </header>

      <section className="relative isolate min-h-[650px] bg-[#172b46] text-white lg:min-h-[690px]">
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(15,31,51,.96)_0%,rgba(15,31,51,.88)_46%,rgba(15,31,51,.18)_100%),url('https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=2000&q=85')] bg-cover bg-center"/>
        <div className="mx-auto grid min-h-[650px] max-w-7xl items-center px-5 py-20 lg:min-h-[690px] lg:grid-cols-[1.05fr_.95fr] lg:px-8">
          <div className="max-w-[680px]">
            <p className="mb-7 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[.28em] text-[#d2b77d]"><span className="h-px w-10 bg-[#d2b77d]"/> Soluções jurídicas com confiança</p>
            <h1 className="font-serif text-5xl leading-[1.08] tracking-[-.025em] sm:text-6xl lg:text-[76px]">Orientação jurídica.<br/><em className="font-normal text-[#d2b77d]">Confiança em cada</em><br/>decisão.</h1>
            <p className="mt-8 max-w-[530px] text-[15px] leading-8 text-white/75">Com uma equipa experiente e dedicada, prestamos serviços jurídicos com rigor, proximidade e atenção às necessidades de cada cliente.</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#contactos" className="inline-flex items-center gap-3 bg-[#b69a62] px-7 py-4 text-[11px] font-bold uppercase tracking-[.13em] text-[#172b46] transition hover:bg-white">Solicitar apoio jurídico <ArrowRight size={15}/></a>
              <a href="#servicos" className="inline-flex items-center gap-3 border border-white/40 px-7 py-4 text-[11px] font-bold uppercase tracking-[.13em] text-white transition hover:border-[#d2b77d] hover:text-[#d2b77d]">Conhecer serviços</a>
            </div>
          </div>
          <div className="hidden items-end justify-end self-stretch pb-12 lg:flex">
            <div className="max-w-[245px] border-l border-[#d2b77d] pl-6">
              <p className="font-serif text-3xl leading-tight">Rigor, ética e dedicação.</p>
              <p className="mt-3 text-xs leading-6 text-white/65">Acompanhamento personalizado em cada etapa do seu assunto jurídico.</p>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 hidden border-t border-white/15 bg-[#10233a]/70 md:block">
          <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-white/15 px-8">
            {[["01","Acompanhamento próximo"],["02","Experiência profissional"],["03","Soluções personalizadas"]].map(([n,t]) => <div key={n} className="flex items-center gap-4 py-5"><span className="font-serif text-2xl text-[#d2b77d]">{n}</span><span className="text-[10px] font-semibold uppercase tracking-[.16em] text-white/80">{t}</span></div>)}
          </div>
        </div>
      </section>

      <section id="solicitador" className="scroll-mt-24 px-5 py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-24">
          <div className="relative mx-auto w-full max-w-[530px]">
            <div className="aspect-[4/4.4] bg-[url('https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=1100&q=85')] bg-cover bg-center"/>
            <div className="absolute -bottom-7 -right-3 bg-[#b69a62] px-8 py-7 text-[#172b46] sm:-right-7"><Scale size={27}/><p className="mt-3 font-serif text-2xl">Justiça e<br/>proximidade</p></div>
            <div className="absolute -left-4 -top-4 -z-10 h-full w-full border border-[#b69a62]/50"/>
          </div>
          <div className="pt-5 lg:pt-0">
            <p className="eyebrow">Funções e responsabilidades</p>
            <h2 className="section-title">O que é um <em>solicitador?</em></h2>
            <p className="mt-7 text-[15px] leading-8 text-[#686b70]">O solicitador é um profissional jurídico que presta aconselhamento, pratica actos jurídicos por conta de terceiros e acompanha cidadãos e empresas em diferentes procedimentos legais e administrativos.</p>
            <p className="mt-4 text-[15px] leading-8 text-[#686b70]">A sua intervenção contribui para tornar os procedimentos mais claros, organizados e acessíveis, sempre dentro dos limites estabelecidos pela legislação aplicável.</p>
            <a href="#servicos" className="mt-9 inline-flex items-center gap-4 border-b border-[#b69a62] pb-3 text-[11px] font-bold uppercase tracking-[.16em] text-[#172b46]">Ver todos os serviços <ArrowRight size={16}/></a>
          </div>
        </div>
      </section>

      <section id="servicos" className="scroll-mt-24 bg-[#f1efeb] px-5 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center"><p className="eyebrow justify-center">Serviços e especialidades</p><h2 className="section-title">O que <em>fazemos</em></h2><p className="mt-5 text-sm leading-7 text-[#707277]">Acompanhamento jurídico em diferentes áreas, com soluções ajustadas à realidade de cada pessoa ou organização.</p></div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(({icon: Icon,title,items},i) => <article key={title} className="group flex min-h-[270px] flex-col border border-[#e3dfd7] bg-[#fbfaf8] p-8 transition duration-300 hover:-translate-y-1 hover:border-[#b69a62] hover:shadow-xl hover:shadow-[#172b46]/5">
              <div className="flex items-start justify-between"><span className="flex h-12 w-12 items-center justify-center bg-[#172b46] text-[#d2b77d]"><Icon size={21}/></span><span className="font-serif text-2xl text-[#c8c1b5]">0{i+1}</span></div>
              <h3 className="mt-7 font-serif text-[23px] text-[#172b46]">{title}</h3>
              <ul className="mt-4 space-y-2">{items.map(item=><li key={item} className="flex gap-2 text-xs leading-5 text-[#74777b]"><span className="text-[#b69a62]">—</span>{item}</li>)}</ul>
              <a href="#contactos" className="mt-auto flex items-center gap-2 pt-7 text-[10px] font-bold uppercase tracking-[.16em] text-[#172b46] group-hover:text-[#a1844e]">Fale connosco <ArrowUpRight size={14}/></a>
            </article>)}
          </div>
        </div>
      </section>

      <section id="sobre" className="scroll-mt-24 bg-[#172b46] px-5 py-24 text-white lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:gap-24">
          <div><p className="eyebrow text-[#d2b77d]">A solicitadora</p><h2 className="section-title text-white">Experiência ao serviço dos <em className="text-[#d2b77d]">seus interesses.</em></h2></div>
          <div className="border-l border-[#b69a62] pl-7 lg:pl-12"><p className="text-[15px] leading-8 text-white/70">Uma abordagem assente no conhecimento técnico, na responsabilidade e na proximidade com cada cliente. Cada situação merece atenção individual, comunicação transparente e acompanhamento rigoroso.</p><div className="mt-10 grid gap-8 sm:grid-cols-2"><div><p className="font-serif text-3xl text-[#d2b77d]">Experiência</p><p className="mt-2 text-xs leading-6 text-white/60">Conhecimento e prática em diferentes matérias jurídicas.</p></div><div><p className="font-serif text-3xl text-[#d2b77d]">Qualificação</p><p className="mt-2 text-xs leading-6 text-white/60">Uma rede de profissionais para uma resposta abrangente.</p></div></div></div>
        </div>
      </section>

      <section className="px-5 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl"><div className="max-w-2xl"><p className="eyebrow">Por que nos escolher</p><h2 className="section-title">Suporte jurídico com <em>valor.</em></h2></div>
          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {[["Atendimento ágil","Processos organizados e comunicação atempada em todas as etapas.",Clock3],["Confiança e transparência","Informação clara para que saiba o que esperar e como avançar.",ShieldCheck],["Profissionais qualificados","Conhecimento técnico e visão estratégica orientados para soluções.",Scale],["Tranquilidade","Acompanhamento próximo em momentos que exigem segurança.",Users]].map(([title,desc,Icon]:any,i)=><div key={title} className="border-t border-[#c9b991] pt-7"><span className="font-serif text-sm text-[#b69a62]">0{i+1}</span><Icon className="mt-7 text-[#172b46]" size={27}/><h3 className="mt-5 font-serif text-2xl text-[#172b46]">{title}</h3><p className="mt-3 text-sm leading-7 text-[#777a7d]">{desc}</p></div>)}
          </div>
        </div>
      </section>

      <section className="bg-[#f1efeb] px-5 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl"><div className="text-center"><p className="eyebrow justify-center">O que os nossos clientes dizem</p><h2 className="section-title">Testemunhos</h2></div>
          <div className="mt-14 grid gap-5 lg:grid-cols-3">{testimonials.map(t=><figure key={t.name} className="bg-[#fbfaf8] p-8 lg:p-10"><div className="font-serif text-5xl leading-none text-[#b69a62]">“</div><blockquote className="mt-3 min-h-[110px] font-serif text-xl leading-8 text-[#303943]">{t.quote}</blockquote><figcaption className="mt-8 border-t border-[#e4dfd5] pt-5"><p className="text-sm font-bold text-[#172b46]">{t.name}</p><p className="mt-1 text-[10px] uppercase tracking-[.16em] text-[#9a8357]">{t.area}</p></figcaption></figure>)}</div>
        </div>
      </section>

      <section className="px-5 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl"><div className="mx-auto max-w-2xl text-center"><p className="eyebrow justify-center">Soluções integradas</p><h2 className="section-title">Parceiros <em>estratégicos</em></h2><p className="mt-5 text-sm leading-7 text-[#74777b]">Uma rede de colaboração com profissionais especializados permite responder a necessidades complementares com maior abrangência.</p></div>
          <div className="mt-14 grid gap-0 border-y border-[#e4dfd5] sm:grid-cols-2 lg:grid-cols-4">{[["01","Agentes de execução","Acompanhamento de diligências e cumprimento de decisões."],["02","Sociedades de advogados","Colaboração em matérias jurídicas especializadas."],["03","Peritos avaliadores","Avaliação técnica de bens para fins judiciais ou comerciais."],["04","Intermediários","Apoio na procura de soluções de financiamento e crédito."]].map(([n,t,d])=><div key={n} className="border-b border-[#e4dfd5] p-7 sm:border-r lg:border-b-0"><span className="font-serif text-3xl text-[#b69a62]">{n}</span><h3 className="mt-6 font-serif text-xl text-[#172b46]">{t}</h3><p className="mt-3 text-xs leading-6 text-[#777a7d]">{d}</p></div>)}</div>
        </div>
      </section>

      <section className="bg-[#f1efeb] px-5 py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.8fr_1.2fr]"><div><p className="eyebrow">Perguntas frequentes</p><h2 className="section-title">Solicitadores <em>respondem.</em></h2><p className="mt-6 max-w-sm text-sm leading-7 text-[#777a7d]">Encontre respostas a algumas das dúvidas mais comuns. Se precisar de orientação adicional, entre em contacto connosco.</p><a href="#contactos" className="mt-8 inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.15em] text-[#172b46]">Esclareça as suas dúvidas <ArrowRight size={15}/></a></div>
          <div className="border-t border-[#dcd6cb]">{faqs.map((f,i)=><div key={f.q} className="border-b border-[#dcd6cb]"><button onClick={()=>setOpenFaq(openFaq===i?null:i)} className="flex w-full items-center justify-between gap-6 py-6 text-left"><span className="font-serif text-lg text-[#172b46]">{f.q}</span><ChevronDown className={`shrink-0 text-[#b69a62] transition ${openFaq===i?"rotate-180":""}`} size={19}/></button>{openFaq===i&&<p className="max-w-2xl pb-7 pr-8 text-sm leading-7 text-[#74777b]">{f.a}</p>}</div>)}</div>
        </div>
      </section>

      <section id="contactos" className="scroll-mt-24 bg-[#172b46] px-5 py-24 text-white lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[.85fr_1.15fr]">
          <div><p className="eyebrow text-[#d2b77d]">Consultoria profissional</p><h2 className="section-title text-white">Vamos conversar sobre o seu <em className="text-[#d2b77d]">assunto?</em></h2><p className="mt-6 max-w-md text-sm leading-7 text-white/65">Contacte-nos para obter mais informações sobre os serviços ou para solicitar o agendamento de uma consulta.</p>
            <div className="mt-12 space-y-6 text-sm"><a href="tel:+351256063396" className="flex items-center gap-4 text-white/80 hover:text-[#d2b77d]"><Phone className="text-[#d2b77d]" size={18}/> +351 256 063 396</a><a href="mailto:contacto@claudialeite.pt" className="flex items-center gap-4 text-white/80 hover:text-[#d2b77d]"><Mail className="text-[#d2b77d]" size={18}/> contacto@claudialeite.pt</a><div className="flex items-center gap-4 text-white/80"><MapPin className="text-[#d2b77d]" size={18}/> Santa Maria da Feira, Portugal</div></div>
          </div>
          <form className="bg-[#fbfaf8] p-7 text-[#172b46] sm:p-10" onSubmit={e=>{e.preventDefault(); alert("Formulário demonstrativo. Ligue a submissão ao seu serviço de backend.");}}>
            <p className="eyebrow">Agendamento online</p><h3 className="mt-3 font-serif text-3xl">Envie-nos uma mensagem</h3>
            <div className="mt-8 grid gap-5 sm:grid-cols-2"><label className="field">Nome<input required placeholder="O seu nome"/></label><label className="field">Telemóvel<input required placeholder="(+351) 000 000 000"/></label><label className="field sm:col-span-2">E-mail<input required type="email" placeholder="nome@email.com"/></label><label className="field sm:col-span-2">Assunto<select defaultValue=""><option value="" disabled>Seleccione um assunto</option><option>Assessoria jurídica</option><option>Direito imobiliário</option><option>Contratos</option><option>Outro assunto</option></select></label><label className="field sm:col-span-2">Mensagem<textarea rows={4} placeholder="Descreva brevemente o assunto..."/></label></div>
            <button className="mt-7 inline-flex w-full items-center justify-center gap-3 bg-[#172b46] px-6 py-4 text-[11px] font-bold uppercase tracking-[.15em] text-white transition hover:bg-[#b69a62] hover:text-[#172b46]">Enviar pedido <ArrowRight size={15}/></button>
            <p className="mt-4 text-[10px] leading-5 text-[#929292]">Ao enviar, confirma que leu a política de privacidade.</p>
          </form>
        </div>
      </section>

      <footer className="bg-[#101f32] px-5 py-12 text-white/65">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div><div className="flex items-center gap-3 text-white"><Scale className="text-[#d2b77d]" size={27}/><span className="font-serif text-xl tracking-wider">CLAUDIA LEITE</span></div><p className="mt-5 max-w-sm text-xs leading-6">Serviços jurídicos e acompanhamento profissional, com rigor, proximidade e transparência.</p><div className="mt-5 flex gap-4">
            {/* <Facebook size={17}/><Instagram size={17}/> */}
            Facebook
            </div></div>
          <div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#d2b77d]">Mais informações</p><div className="mt-5 space-y-3 text-xs"><a className="block hover:text-white" href="#sobre">Quem somos</a><a className="block hover:text-white" href="#servicos">Serviços</a><a className="block hover:text-white" href="#contactos">Agendamentos</a><a className="block hover:text-white" href="#">Política de privacidade</a></div></div>
          <div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#d2b77d]">Contactos</p><div className="mt-5 space-y-3 text-xs"><p>Santa Maria da Feira, Aveiro</p><p>+351 256 063 396</p><p>contacto@claudialeite.pt</p></div></div>
        </div>
        <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-6 text-[10px]">© {new Date().getFullYear()} Claudia Leite. Todos os direitos reservados.</div>
      </footer>
    </main>
  );
}