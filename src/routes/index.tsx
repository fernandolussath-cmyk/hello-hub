import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, MapPin, MessageCircle, Utensils, Sparkles, Heart } from "lucide-react";
import { RESTAURANT } from "../config/restaurant";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SULEIMAN Restaurante — Cuito, Bié" },
      { name: "description", content: "SULEIMAN Restaurante no Cuito, Bié. Menu, reservas e pedidos pelo WhatsApp." },
      { property: "og:title", content: "SULEIMAN Restaurante — Cuito, Bié" },
      { property: "og:description", content: "Boa comida, ambiente acolhedor e momentos para partilhar." },
    ],
  }),
  component: Home,
});

const heroImage = "/images/suleiman-generated-hero.jpg";
const interiorImage = "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=85";
const foodImage = "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=85";

function Home() {
  return (
    <div className="suleiman-home min-h-screen bg-[#03241c] text-white">
      <header className="absolute inset-x-0 top-0 z-30 border-b border-white/10 bg-[#03241c]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#inicio" className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center border border-[#e5bd62] text-2xl text-[#e5bd62]">S</span>
            <span><strong className="block text-lg tracking-[0.18em]">SULEIMAN</strong><small className="text-[10px] tracking-[0.38em] text-[#e5bd62]">RESTAURANTE</small></span>
          </a>
          <nav className="hidden items-center gap-7 text-sm md:flex">
            <a href="#inicio" className="text-[#e5bd62]">Início</a>
            <a href="#experiencia" className="hover:text-[#e5bd62]">Experiência</a>
            <Link to="/pedidos" className="hover:text-[#e5bd62]">Menu / Pedir comida</Link>
            <Link to="/reservas" className="hover:text-[#e5bd62]">Reservas</Link>
            <Link to="/pedidos" className="hover:text-[#e5bd62]">Pedidos</Link>
          </nav>
          <a href="https://wa.me/244931243054" target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-full border border-[#e5bd62] px-4 py-2 text-sm text-[#e5bd62] sm:flex"><MessageCircle size={17}/> WhatsApp</a>
        </div>
      </header>

      <main>
        <section id="inicio" className="relative flex min-h-[720px] items-end overflow-hidden pt-24 lg:min-h-[800px]">
          <img src={heroImage} alt="Ambiente exterior e entrada do restaurante SULEIMAN" className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#03241c] via-transparent to-black/20" />
          <div className="relative mx-auto w-full max-w-7xl px-5 pb-20 lg:px-8 lg:pb-24">
            <div className="max-w-2xl">
              <p className="mb-4 flex items-center gap-3 text-xs font-medium tracking-[0.35em] text-[#e5bd62]"><span className="h-px w-10 bg-[#e5bd62]"/> BEM-VINDO AO SULEIMAN</p>
              <h1 className="font-serif text-6xl leading-[0.95] sm:text-7xl lg:text-8xl">Sabores que<br/><em className="text-[#e5bd62]">reúnem.</em></h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-white/85 sm:text-lg">Um espaço pensado para boa comida, boa companhia e momentos que merecem ser lembrados.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/pedidos" className="inline-flex items-center gap-3 rounded-full bg-[#e5bd62] px-6 py-3.5 font-semibold text-[#03241c]">Pedir comida <ArrowRight size={18}/></Link>
                <Link to="/reservas" className="inline-flex items-center gap-3 rounded-full border border-white/70 bg-black/20 px-6 py-3.5 font-semibold backdrop-blur-sm">Reservar mesa <CalendarDays size={18}/></Link>
              </div>
              <p className="mt-8 flex items-center gap-2 text-sm text-white/75"><MapPin size={17} className="text-[#e5bd62]"/> {RESTAURANT.locationLabel}</p>
            </div>
          </div>
        </section>

        <section className="border-y border-white/10 bg-[#03241c]">
          <div className="mx-auto grid max-w-7xl gap-0 sm:grid-cols-3">
            <div className="flex items-center gap-4 border-white/10 px-6 py-7 sm:border-r"><Utensils className="text-[#e5bd62]"/><div><strong className="block">Comida de qualidade</strong><span className="text-sm text-white/55">Sabores para todos os apetites</span></div></div>
            <div className="flex items-center gap-4 border-white/10 px-6 py-7 sm:border-r"><Sparkles className="text-[#e5bd62]"/><div><strong className="block">Ambiente acolhedor</strong><span className="text-sm text-white/55">Ideal para família e amigos</span></div></div>
            <div className="flex items-center gap-4 px-6 py-7"><Heart className="text-[#e5bd62]"/><div><strong className="block">Momentos especiais</strong><span className="text-sm text-white/55">Uma mesa feita para partilhar</span></div></div>
          </div>
        </section>

        <section id="experiencia" className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-28">
          <div className="overflow-hidden rounded-sm"><img src={interiorImage} alt="Interior acolhedor de restaurante" className="h-[420px] w-full object-cover lg:h-[560px]" loading="lazy"/></div>
          <div className="lg:pl-8">
            <p className="mb-4 flex items-center gap-3 text-xs tracking-[0.35em] text-[#e5bd62]"><span className="h-px w-10 bg-[#e5bd62]"/> A EXPERIÊNCIA SULEIMAN</p>
            <h2 className="font-serif text-5xl leading-tight sm:text-6xl">Mais do que uma refeição.<br/><em className="text-[#e5bd62]">Um momento.</em></h2>
            <p className="mt-6 max-w-xl leading-7 text-white/65">Cada prato, cada mesa e cada detalhe são parte de uma experiência feita para receber bem. Venha descobrir um restaurante onde a comida aproxima as pessoas.</p>
            <div className="mt-8 flex flex-wrap gap-3"><Link to="/pedidos" className="inline-flex items-center gap-2 border-b border-[#e5bd62] pb-2 text-[#e5bd62]">Conhecer o menu e pedir <ArrowRight size={17}/></Link></div>
          </div>
        </section>

        <section className="bg-[#ead7aa] text-[#03241c]">
          <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
            <div className="flex flex-col justify-center px-5 py-16 lg:px-12 lg:py-24">
              <p className="mb-4 text-xs font-semibold tracking-[0.35em]">O NOSSO CARDÁPIO</p>
              <h2 className="font-serif text-5xl leading-tight sm:text-6xl">Escolha o seu<br/><em>próximo sabor.</em></h2>
              <p className="mt-6 max-w-lg leading-7 text-[#03241c]/70">Hambúrgueres, grelhados, pizzas, pratos tradicionais, sandes e sobremesas. Entre diretamente no pedido, escolha os seus favoritos e envie a encomenda.</p>
              <div className="mt-8 flex flex-wrap gap-3"><Link to="/pedidos" className="inline-flex items-center gap-2 rounded-full bg-[#03241c] px-6 py-3.5 font-semibold text-white">Pedir comida <ArrowRight size={18}/></Link></div>
            </div>
            <div className="min-h-[360px] overflow-hidden"><img src={foodImage} alt="Prato servido em restaurante" className="h-full w-full object-cover" loading="lazy"/></div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 text-center lg:px-8 lg:py-24">
          <p className="mb-4 text-xs tracking-[0.35em] text-[#e5bd62]">A SUA MESA ESPERA POR SI</p>
          <h2 className="font-serif text-5xl sm:text-6xl">Vamos tornar a próxima refeição <em className="text-[#e5bd62]">especial?</em></h2>
          <p className="mx-auto mt-5 max-w-2xl text-white/60">Faça o seu pedido ou reserve a sua mesa. Para informações rápidas, fale diretamente connosco pelo WhatsApp.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3"><Link to="/pedidos" className="inline-flex items-center gap-2 rounded-full bg-[#e5bd62] px-7 py-3.5 font-semibold text-[#03241c]">Pedir comida <ArrowRight size={18}/></Link><Link to="/reservas" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 font-semibold"><CalendarDays size={18}/> Reservar mesa</Link><a href="https://wa.me/244931243054" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 font-semibold"><MessageCircle size={18}/> WhatsApp</a></div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#021a14] px-5 py-8 lg:px-8"><div className="mx-auto flex max-w-7xl flex-col gap-3 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between"><span>© {new Date().getFullYear()} SULEIMAN Restaurante</span><span>{RESTAURANT.locationLabel}</span></div></footer>
    </div>
  );
}
