import HeroSection from "@/components/hero";
import AdvocaciaPage from "@/app/advocacia-e-solicitadoria/page";
import EmpresasBancaPage from "@/app/empresa-e-banca/page";
import SobreNosPage from "@/app/sobre-nos/page";
import PerfilPaulinoResumo from "@/components/perfil-paulino-resumo";
import NoticiasPage from "@/app/noticias/page";
import BibliotecaPage from "@/app/biblioteca/page";
import ContactosPage from "@/app/contactos/page";
import PedidoContactacaoPage from "@/app/pedido-de-contactacao/page";
import FAQPage from "@/app/perguntas-frequentes/page";

export default function Home() {
  return (
    <div>
      <div id="inicio" className="homepage-section">
        <HeroSection />
      </div>

      <div id="advocacia" className="homepage-section">
        <AdvocaciaPage sectionMode />
      </div>

      <div id="empresas" className="homepage-section">
        <EmpresasBancaPage sectionMode />
      </div>

      <div id="sobre" className="homepage-section">
        <SobreNosPage sectionMode />
      </div>

      <div id="perfil" className="homepage-section">
        <PerfilPaulinoResumo />
      </div>

      <div id="noticias" className="homepage-section">
        <NoticiasPage sectionMode />
      </div>

      <div id="biblioteca" className="homepage-section">
        <BibliotecaPage sectionMode />
      </div>

      <div id="contactos" className="homepage-section">
        <ContactosPage sectionMode />
      </div>

      <div id="formulario" className="homepage-section">
        <PedidoContactacaoPage sectionMode />
      </div>

      <div id="faq" className="homepage-section">
        <FAQPage sectionMode />
      </div>
    </div>
  );
}
