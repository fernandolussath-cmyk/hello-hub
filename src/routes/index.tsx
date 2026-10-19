import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  ChefHat,
  Heart,
  MapPin,
  Menu as MenuIcon,
  Sparkles,
  UtensilsCrossed,
  Users,
  X,
} from "lucide-react";
import { RESTAURANT } from "../config/restaurant";

export const Route = createFileRoute("/")({
  component: Index,
});

type DishCategory = "Pratos principais" | "Grelhados" | "Acompanhamentos" | "Bebidas";

type Dish = {
  name: string;
  category: DishCategory;
  description: string;
  image: string;
  alt: string;
  featured?: boolean;
};

const categories = ["Todos", "Pratos principais", "Grelhados", "Acompanhamentos", "Bebidas"] as const;

const dishes: Dish[] = [
  {
    name: "Grelhado da Casa",
    category: "Grelhados",
    description: "Grelhado no ponto, com acompanhamentos cheios de sabor.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=85",
    alt: "Carne grelhada servida com ervas e acompanhamentos",
    featured: true,
  },
  {
    name: "Peixe do Dia",
    category: "Pratos principais",
    description: "Uma sugestão delicada para quem prefere sabores do mar.",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1000&q=85",
    alt: "Prato de peixe preparado com ervas e legumes",
    featured: true,
  },
  {
    name: "Frango Dourado",
    category: "Pratos principais",
    description: "Frango assado, dourado por fora e suculento por dentro.",
    image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=1000&q=85",
    alt: "Frango assado servido num prato",
  },
  {
    name: "Arroz Aromático",
    category: "Acompanhamentos",
    description: "Um acompanhamento versátil para completar a refeição.",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1000&q=85",
    alt: "Arroz preparado com legumes e ervas",
  },
  {
    name: "Verdes da Estação",
    category: "Acompanhamentos",
    description: "Legumes e folhas para uma opção leve e colorida.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=85",
    alt: "Salada fresca com legumes variados",
  },
  {
    name: "Sabor Natural",
    category: "Bebidas",
    description: "Uma pausa refrescante para acompanhar bons momentos.",
    image: "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?auto=format&fit=crop&w=1000&q=85",
    alt: "Bebida fresca servida num copo",
  },
];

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
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>("Todos");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [reservationStatus, setReservationStatus] = useState("");

  const today = new Date();
  const minDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);

  const filteredDishes =
    activeCategory === "Todos"
      ? dishes
      : dishes.filter((dish) => dish.category === activeCategory);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const handleReservation = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setReservationStatus("");

    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const date = String(formData.get("date") ?? "");
    const time = String(formData.get("time") ?? "");
    const people = String(formData.get("people") ?? "");
    const note = String(formData.get("note") ?? "").trim();

    if (!RESTAURANT.whatsappNumber.trim()) {
      setReservationStatus(
        "O pedido está preenchido, mas ainda não pode ser enviado. O restaurante precisa de configurar o seu número oficial de WhatsApp para receber reservas."
      );
      return;
    }

    const message = [
      "Olá, " + RESTAURANT.name + "! Gostaria de solicitar uma reserva.",
      "",
      "Nome: " + name,
      "Telefone: " + phone,
      "Data: " + date,
      "Hora: " + time,
      "Número de pessoas: " + people,
      note ? "Observações: " + note : "",
      "",
      "Pedido enviado através do site.",
    ]
      .filter(Boolean)
      .join("\n");

    const number = RESTAURANT.whatsappNumber.replace(/\D/g, "");
    window.open(
      "https://wa.me/" + number + "?text=" + encodeURIComponent(message),
      "_blank",
      "noopener,noreferrer"
    );
    setReservationStatus(
      "O WhatsApp foi aberto com os dados do pedido. A reserva só fica confirmada após resposta do restaurante."
    );
  };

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
          <a href="#menu" onClick={closeMobileMenu}>Menu</a>
          <a href="#experiencia" onClick={closeMobileMenu}>Experiência</a>
          <a href="#contactos" onClick={closeMobileMenu}>Contactos</a>
          <a className="nav-reservation" href="#reservas" onClick={closeMobileMenu}>
            Reservar mesa <ArrowUpRight size={15} aria-hidden="true" />
          </a>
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
              <a className="button button--gold" href="#menu">
                Explorar o menu <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a className="button button--outline-light" href="#reservas">
                Reservar mesa
              </a>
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

        <section className="menu-section section-pad" id="menu">
          <div className="page-container">
            <div className="section-heading section-heading--center">
              <p className="eyebrow"><span /> SABORES À MESA <span /></p>
              <h2>Escolha o seu próximo<br /><em>favorito.</em></h2>
              <p className="section-intro">
                Ideias de sabores para abrir o apetite e inspirar o próximo encontro.
              </p>
            </div>

            <div className="menu-filters" role="group" aria-label="Filtrar sugestões por categoria">
              {categories.map((category) => (
                <button
                  className={"filter-button" + (activeCategory === category ? " filter-button--active" : "")}
                  key={category}
                  type="button"
                  aria-pressed={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="dish-grid" aria-live="polite">
              {filteredDishes.map((dish, index) => (
                <article className="dish-card" key={dish.name} style={{ animationDelay: (index * 55) + "ms" }}>
                  <div className="dish-image-wrap">
                    <img className="dish-image" src={dish.image} alt={dish.alt} loading="lazy" />
                    {dish.featured && <span className="dish-label">Sugestão em destaque</span>}
                    <span className="dish-number">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="dish-info">
                    <div className="dish-meta">{dish.category}</div>
                    <h3>{dish.name}</h3>
                    <p>{dish.description}</p>
                  </div>
                </article>
              ))}
            </div>

            <p className="menu-disclaimer">
              Esta seleção é ilustrativa. Os pratos disponíveis e os respetivos preços devem ser confirmados diretamente com o restaurante.
            </p>
            <div className="menu-bottom-cta">
              <span>Tem algo especial em mente?</span>
              <a className="text-link" href="#reservas">
                Fale connosco sobre a sua visita <ArrowRight size={16} aria-hidden="true" />
              </a>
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
              <a className="button button--gold" href="#reservas">
                Planeie a sua visita <ArrowRight size={17} aria-hidden="true" />
              </a>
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

        <section className="reservation-section section-pad" id="reservas">
          <div className="page-container reservation-layout">
            <div className="reservation-copy">
              <p className="eyebrow eyebrow--light"><span /> A SUA MESA ESPERA POR SI</p>
              <h2>Vamos preparar<br />o seu <em>momento?</em></h2>
              <p>
                Preencha os seus dados para preparar um pedido de reserva.
                A disponibilidade deverá ser confirmada diretamente com o restaurante.
              </p>
              <div className="reservation-note">
                <span className="note-icon"><MapPin size={19} aria-hidden="true" /></span>
                <div>
                  <strong>Visite-nos no Cuito</strong>
                  <span>{RESTAURANT.address}</span>
                </div>
              </div>
            </div>

            <form className="reservation-form" onSubmit={handleReservation}>
              <div className="form-heading">
                <span>RESERVAS</span>
                <h3>Solicitar uma mesa</h3>
                <p>Preencha os campos abaixo. A reserva não fica confirmada automaticamente.</p>
              </div>
              <div className="form-grid">
                <label className="form-field form-field--full">
                  <span>Nome completo</span>
                  <input name="name" type="text" placeholder="Como se chama?" autoComplete="name" required />
                </label>
                <label className="form-field">
                  <span>Telefone</span>
                  <input name="phone" type="tel" placeholder="O seu contacto" autoComplete="tel" required />
                </label>
                <label className="form-field">
                  <span>Número de pessoas</span>
                  <select name="people" defaultValue="2" required>
                    <option value="1">1 pessoa</option>
                    <option value="2">2 pessoas</option>
                    <option value="3">3 pessoas</option>
                    <option value="4">4 pessoas</option>
                    <option value="5">5 pessoas</option>
                    <option value="6">6 pessoas</option>
                    <option value="7">7 pessoas</option>
                    <option value="8">8 pessoas</option>
                    <option value="9 ou mais">9 ou mais pessoas</option>
                  </select>
                </label>
                <label className="form-field">
                  <span>Data pretendida</span>
                  <input name="date" type="date" min={minDate} required />
                </label>
                <label className="form-field">
                  <span>Hora pretendida</span>
                  <input name="time" type="time" required />
                </label>
                <label className="form-field form-field--full">
                  <span>Observações <small>(opcional)</small></span>
                  <textarea name="note" rows={3} placeholder="Algum pedido especial?"></textarea>
                </label>
              </div>
              <button className="button button--dark form-submit" type="submit">
                Preparar pedido <ArrowRight size={17} aria-hidden="true" />
              </button>
              {reservationStatus && (
                <p className="reservation-status" role="status" aria-live="polite">
                  {reservationStatus}
                </p>
              )}
              <p className="form-privacy">
                Os dados deste formulário não são guardados neste site.
              </p>
            </form>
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
