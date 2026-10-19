import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDownRight,
  MessageCircle,
  ArrowRight,
  ArrowUpRight,
  ChefHat,
  Heart,
  MapPin,
  Menu as MenuIcon,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { RESTAURANT } from "../config/restaurant";

export const Route = createFileRoute("/")({
  component: Index,
});

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=85",
    alt: "Mesa preparada num ambiente de restaurante acolhedor",
    className: "gallery-image gallery-image--large",
  },
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=85",
    alt: "Interior de restaurante com mesas prontas para receber clientes",
    className: "gallery-image",
  },
  {
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=85",
    alt: "Mesa com pratos preparados para partilhar",
    className: "gallery-image",
  },
];

function Index() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="utility-bar">
        <span className="utility-location">
          <MapPin size={14} strokeWidth={1.8} aria-hidden="true" />
          {RESTAURANT.locationLabel}
        </span>
        <span className="utility-message">Boa comida. Boa companhia. Bons momentos.</span>
      </div>

      <header className="site-header">
        <a className="brand" href="#inicio" onClick={closeMobileMenu} aria-label="SULEIMAN — página inicial">
          <span className="brand-mark">S</span>
          <span className="brand-copy">
            <strong>SULEIMAN</strong>
            <small>RESTAURANTE</small>
          </span>
        </a>

        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="main-navigation"
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          {mobileMenuOpen ? <X size={23} /> : <MenuIcon size={23} />}
        </button>

        <nav
          id="main-navigation"
          className={"main-navigation" + (mobileMenuOpen ? " main-navigation--open" : "")}
          aria-label="Navegação principal"
        >
          <a href="#inicio" onClick={closeMobileMenu}>Início</a>
          <a href="#historia" onClick={closeMobileMenu}>A nossa essência</a>
          <Link to="/menu" onClick={closeMobileMenu}>Menu</Link>
          <Link to="/pedidos" onClick={closeMobileMenu}>Pedir comida</Link>
          <a href="#experiencia" onClick={closeMobileMenu}>Experiência</a>
          <a href="#contactos" onClick={closeMobileMenu}>Contactos</a>
          <Link className="nav-reservation" to="/reservas" onClick={closeMobileMenu}>
            Reservar mesa <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </nav>
      </header>

      <main>
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <img
            className="hero-image"
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2200&q=90"
            alt="Ambiente de restaurante acolhedor, com mesas preparadas para receber"
            fetchPriority="high"
          />
          <div className="hero-overlay" />
          <div className="hero-content page-container">
            <p className="eyebrow eyebrow--light"><span /> GASTRONOMIA · HOSPITALIDADE · MOMENTOS</p>
            <h1 id="hero-title">O prazer de<br /><em>estar à mesa.</em></h1>
            <p className="hero-description">
              Um convite a saborear com calma, partilhar histórias e transformar uma refeição num bom momento.
            </p>
            <div className="hero-actions">
              <Link className="button button--gold" to="/menu">
                Explorar o menu <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link className="button button--outline-light" to="/reservas">
                Reservar mesa
              </Link>
            </div>
            <div className="hero-location">
              <span className="hero-location-line" />
              <span>{RESTAURANT.locationLabel}</span>
            </div>
          </div>
          <a className="hero-scroll" href="#historia" aria-label="Descer para conhecer o restaurante">
            <span>DESCOBRIR</span><ArrowDownRight size={18} aria-hidden="true" />
          </a>
          <div className="hero-side-note">FEITO PARA PARTILHAR</div>
        </section>

        <section className="intro-section section-pad" id="historia">
          <div className="page-container intro-grid">
            <div className="intro-heading">
              <p className="eyebrow"><span /> BEM-VINDO AO SULEIMAN</p>
              <h2>Mais do que uma refeição.<br /><em>Um momento seu.</em></h2>
            </div>
            <div className="intro-copy">
              <p>
                Acreditamos que a boa mesa aproxima pessoas. Cada encontro merece atenção,
                cada prato merece cuidado e cada visita deve deixar vontade de voltar.
              </p>
              <a className="text-link" href="#experiencia">
                Conheça a nossa essência <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="page-container intro-image-wrap">
            <img
              className="intro-image"
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1800&q=85"
              alt="Mesa cuidadosamente posta num espaço de restauração"
              loading="lazy"
            />
            <div className="image-caption">
              <span className="caption-sparkle"><Sparkles size={19} strokeWidth={1.6} aria-hidden="true" /></span>
              <span>Um lugar para chegar, sentar e desfrutar.</span>
            </div>
          </div>
        </section>

        <section className="home-menu-teaser section-pad" aria-labelledby="menu-teaser-title">
          <div className="page-container home-menu-teaser-grid">
            <div>
              <p className="eyebrow"><span /> O NOSSO CARDÁPIO</p>
              <h2 id="menu-teaser-title">Sabores para<br /><em>todos os apetites.</em></h2>
              <p>Dos hambúrgueres e grelhados às pizzas, pratos tradicionais, sandes e sobremesas: descubra o menu SULEIMAN e consulte os preços.</p>
              <div className="home-cta-row"><Link className="button button--dark" to="/menu">Ver menu completo <ArrowRight size={17} aria-hidden="true" /></Link><Link className="button button--gold" to="/pedidos">Pedir comida <ArrowRight size={17} aria-hidden="true" /></Link></div>
            </div>
            <div className="home-menu-teaser-art">
              <img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=85" alt="Seleção de pratos preparados para partilhar" loading="lazy" />
              <span>Feito para partilhar</span>
            </div>
          </div>
        </section>

        <section className="experience-section section-pad" id="experiencia">
          <div className="page-container experience-layout">
            <div className="experience-visual">
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=85"
                alt="Mesa com uma seleção de pratos preparados para partilhar"
                loading="lazy"
              />
              <div className="experience-stamp">
                <span>O prazer</span>
                <span>está nos</span>
                <em>detalhes.</em>
              </div>
            </div>
            <div className="experience-content">
              <p className="eyebrow eyebrow--light"><span /> A EXPERIÊNCIA SULEIMAN</p>
              <h2>Receber bem<br />é uma <em>arte.</em></h2>
              <p className="experience-lead">
                Quer seja um almoço descontraído, um encontro entre amigos ou uma ocasião especial,
                os melhores momentos começam quando todos se sentem bem-vindos.
              </p>
              <div className="experience-points">
                <div className="experience-point">
                  <span className="point-icon"><ChefHat size={21} strokeWidth={1.5} aria-hidden="true" /></span>
                  <div><h3>Cuidado em cada detalhe</h3><p>Uma experiência pensada para ser saboreada sem pressa.</p></div>
                </div>
                <div className="experience-point">
                  <span className="point-icon"><Heart size={21} strokeWidth={1.5} aria-hidden="true" /></span>
                  <div><h3>Hospitalidade genuína</h3><p>Porque ser bem recebido faz parte da experiência.</p></div>
                </div>
                <div className="experience-point">
                  <span className="point-icon"><Users size={21} strokeWidth={1.5} aria-hidden="true" /></span>
                  <div><h3>Momentos para partilhar</h3><p>Uma boa mesa é sempre melhor quando estamos juntos.</p></div>
                </div>
              </div>
              <Link className="button button--gold" to="/reservas">
                Planeie a sua visita <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="gallery-section section-pad" aria-labelledby="gallery-title">
          <div className="page-container">
            <div className="section-heading section-heading--split">
              <div>
                <p className="eyebrow"><span /> UM OLHAR À MESA</p>
                <h2 id="gallery-title">O ambiente dos<br /><em>bons momentos.</em></h2>
              </div>
              <p className="gallery-description">
                A mesa reúne. A conversa acontece. E o momento torna-se memória.
              </p>
            </div>
            <div className="gallery-grid">
              {galleryImages.map((image) => (
                <figure className={image.className} key={image.src}>
                  <img src={image.src} alt={image.alt} loading="lazy" />
                </figure>
              ))}
            </div>
            <p className="gallery-disclaimer">Imagens ilustrativas de gastronomia e ambientes de restauração.</p>
          </div>
        </section>

        <section className="contact-section section-pad" id="contactos">
          <div className="page-container contact-layout">
            <div>
              <p className="eyebrow"><span /> ENCONTRE-NOS</p>
              <h2>Estamos no<br /><em>Cuito, Bié.</em></h2>
              <p className="contact-intro">
                Será um prazer fazer parte do seu próximo momento à mesa.
                Consulte a localização e confirme o horário diretamente com o restaurante.
              </p>
            </div>
            <div className="contact-card">
              <div className="contact-card-icon"><MapPin size={22} strokeWidth={1.5} aria-hidden="true" /></div>
              <span className="contact-label">A NOSSA MORADA</span>
              <h3>{RESTAURANT.address}</h3>
              <a className="text-link" href={RESTAURANT.mapsUrl} target="_blank" rel="noreferrer">
                Abrir no Google Maps <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <div className="contact-divider" />
              <div className="contact-reminder">
                <span className="reminder-dot" />
                <span>Horário de funcionamento a confirmar com o restaurante.</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <a className="whatsapp-float" href="https://wa.me/244931243054?text=Ol%C3%A1%2C%20SULEIMAN!%20Gostaria%20de%20obter%20informa%C3%A7%C3%B5es%2C%20por%20favor." target="_blank" rel="noreferrer" aria-label="Contactar o SULEIMAN pelo WhatsApp">
        <span className="whatsapp-float-label">Fale connosco</span>
        <MessageCircle size={25} aria-hidden="true" />
      </a>
      <footer className="site-footer">
        <div className="page-container footer-main">
          <a className="brand brand--footer" href="#inicio" aria-label="SULEIMAN — voltar ao início">
            <span className="brand-mark">S</span>
            <span className="brand-copy">
              <strong>SULEIMAN</strong>
              <small>RESTAURANTE</small>
            </span>
          </a>
          <p>À mesa, os melhores momentos ganham sabor.</p>
          <a className="footer-back-top" href="#inicio">Voltar ao início <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
        <div className="page-container footer-bottom">
          <span>© {new Date().getFullYear()} SULEIMAN. Todos os direitos reservados.</span>
          <span>{RESTAURANT.locationLabel}</span>
        </div>
      </footer>
    </div>
  );
}
