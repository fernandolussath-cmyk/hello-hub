import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, MapPin, MessageCircle, MoonStar, Utensils, Sparkles, Heart } from "lucide-react";
import { RESTAURANT } from "../config/restaurant";

import salaInteriorWide from "../assets/sala-interior-wide.jpg.asset.json";
import mesaRosas from "../assets/mesa-rosas.jpg.asset.json";
import mesaOuro from "../assets/mesa-ouro.jpg.asset.json";
import terracoNoiteWide from "../assets/terracenoite-wide.jpg.asset.json";
import corredor from "../assets/corredor.jpg.asset.json";
import mural from "../assets/mural.jpg.asset.json";
import salaInterior1 from "../assets/sala-interior-1.jpg.asset.json";
import terracoNoite2 from "../assets/terraco-noite-2.jpg.asset.json";
import palhotaNoite from "../assets/palhota-noite.jpg.asset.json";
import mesaDetalhe from "../assets/mesa-detalhe.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SULEIMAN Restaurante — Cuito, Bié" },
      { name: "description", content: "SULEIMAN Restaurante no Cuito, Bié. Menu, reservas e pedidos pelo WhatsApp." },
      { property: "og:title", content: "SULEIMAN Restaurante — Cuito, Bié" },
      { property: "og:description", content: "Boa comida, ambiente acolhedor e momentos para partilhar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const gallery = [
  { src: corredor.url, alt: "Corredor de entrada do SULEIMAN" },
  { src: mural.url, alt: "Mural pintado à mão na sala do restaurante" },
  { src: salaInterior1.url, alt: "Sala principal com cadeiras vermelhas" },
  { src: mesaDetalhe.url, alt: "Mesa posta com caminho de mesa dourado" },
  { src: terracoNoite2.url, alt: "Mesa no terraço ao entardecer" },
  { src: palhotaNoite.url, alt: "Palhota iluminada no jardim à noite" },
];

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
            <Link to="/pedidos" className="hover:text-[#e5bd62]">Menu</Link>
            <Link to="/reservas" className="hover:text-[#e5bd62]">Reservas</Link>
          </nav>
          <a href="https://wa.me/244931243054" target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-full border border-[#e5bd62] px-4 py-2 text-sm text-[#e5bd62] sm:flex"><MessageCircle size={17}/> WhatsApp</a>
        </div>
      </header>

      <main>
        <section id="inicio" className="relative flex min-h-[680px] items-end overflow-hidden pt-24 lg:min-h-[780px]">
          <img src={salaInteriorWide.url} alt="Sala principal do restaurante SULEIMAN" className="absolute inset-0 h-full w-full object-cover object-center" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#03241c]/90 via-[#03241c]/45 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-[#03241c] via-[#03241c]/80 to-transparent" />
          <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 lg:px-8 lg:pb-20">
            <div className="max-w-2xl">
              <p className="mb-4 flex items-center gap-3 text-xs font-medium tracking-[0.35em] text-[#e5bd62]"><span className="h-px w-10 bg-[#e5bd62]"/> BEM-VINDO AO SULEIMAN</p>
              <h1 className="font-serif text-6xl leading-[0.95] sm:text-7xl lg:text-8xl">Sabores que<br/><em className="text-[#e5bd62]">reúnem.</em></h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-white/85 sm:text-lg">Um espaço pensado para boa comida, boa companhia e momentos que merecem ser lembrados.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/pedidos" className="inline-flex items-center gap-3 rounded-full bg-[#e5bd62] px-6 py-3.5 font-semibold text-[#03241c]">Explorar o menu <ArrowRight size={18}/></Link>
                <Link to="/reservas" className="inline-flex items-center gap-3 rounded-full border border-white/70 bg-black/30 px-6 py-3.5 font-semibold backdrop-blur-sm">Reservar mesa <CalendarDays size={18}/></Link>
              </div>
              <p className="mt-8 flex items-center gap-2 text-sm text-white/75"><MapPin size={17} className="text-[#e5bd62]"/> {RESTAURANT.locationLabel}</p>
            </div>
          </div>
        </section>

        <section className="border-y border-white/10 bg-[#03241c]">
          <div className="mx-auto grid max-w-7xl gap-0 sm:grid-cols-3">
            <div className="flex items-center gap-4 border-white/10 px-6 py-7 sm:border-r"><Utensils className="shrink-0 text-[#e5bd62]"/><div><strong className="block">Comida de qualidade</strong><span className="text-sm text-white/55">Sabores para todos os apetites</span></div></div>
            <div className="flex items-center gap-4 border-white/10 px-6 py-7 sm:border-r"><Sparkles className="shrink-0 text-[#e5bd62]"/><div><strong className="block">Ambiente acolhedor</strong><span className="text-sm text-white/55">Ideal para família e amigos</span></div></div>
            <div className="flex items-center gap-4 px-6 py-7"><Heart className="shrink-0 text-[#e5bd62]"/><div><strong className="block">Momentos especiais</strong><span className="text-sm text-white/55">Uma mesa feita para partilhar</span></div></div>
          </div>
        </section>

        <section id="experiencia" className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-28">
          <div className="order-2 flex justify-center lg:order-1"><img src={mesaRosas.url} alt="Mesa posta com rosas e mural ao fundo" className="max-h-[620px] w-full max-w-[480px] rounded-sm object-cover" loading="lazy"/></div>
          <div className="order-1 lg:order-2 lg:pl-8">
            <p className="mb-4 flex items-center gap-3 text-xs tracking-[0.35em] text-[#e5bd62]"><span className="h-px w-10 bg-[#e5bd62]"/> A EXPERIÊNCIA SULEIMAN</p>
            <h2 className="font-serif text-5xl leading-tight sm:text-6xl">Mais do que uma refeição.<br/><em className="text-[#e5bd62]">Um momento.</em></h2>
            <p className="mt-6 max-w-xl leading-7 text-white/65">Mesas postas com cuidado, murais pintados à mão e um espaço pensado para receber bem. Venha descobrir um restaurante onde a comida aproxima as pessoas.</p>
            <div className="mt-8 flex flex-wrap gap-3"><Link to="/pedidos" className="inline-flex items-center gap-2 border-b border-[#e5bd62] pb-2 text-[#e5bd62]">Conhecer o menu <ArrowRight size={17}/></Link></div>
          </div>
        </section>

        <section className="bg-[#ead7aa] text-[#03241c]">
          <div className="mx-auto grid max-w-7xl lg:grid-cols-2">
            <div className="flex flex-col justify-center px-5 py-16 lg:px-12 lg:py-24">
              <p className="mb-4 text-xs font-semibold tracking-[0.35em]">O NOSSO CARDÁPIO</p>
              <h2 className="font-serif text-5xl leading-tight sm:text-6xl">Escolha o seu<br/><em>próximo sabor.</em></h2>
              <p className="mt-6 max-w-lg leading-7 text-[#03241c]/70">Hambúrgueres, grelhados, pizzas, pratos tradicionais, sandes e sobremesas. Entre diretamente no pedido, escolha os seus favoritos e envie a encomenda.</p>
              <div className="mt-8 flex flex-wrap gap-3"><Link to="/pedidos" className="inline-flex items-center gap-2 rounded-full bg-[#03241c] px-6 py-3.5 font-semibold text-white">Menu <ArrowRight size={18}/></Link></div>
            </div>
            <div className="flex items-center justify-center bg-[#03241c] p-6 lg:p-10"><img src={mesaOuro.url} alt="Mesa com caminho de mesa dourado SULEIMAN" className="max-h-[620px] w-full max-w-[460px] rounded-sm object-cover" loading="lazy"/></div>
          </div>
        </section>

        <section className="grid lg:grid-cols-2">
          <div className="relative min-h-[420px] lg:min-h-[560px]"><img src={terracoNoiteWide.url} alt="Terraço do SULEIMAN iluminado à noite" className="absolute inset-0 h-full w-full object-cover" loading="lazy"/></div>
          <div className="flex flex-col justify-center px-5 py-16 lg:px-12 lg:py-24">
            <p className="mb-4 flex items-center gap-3 text-xs tracking-[0.35em] text-[#e5bd62]"><MoonStar size={16}/> AO FIM DA TARDE</p>
            <h2 className="font-serif text-5xl leading-tight sm:text-6xl">A noite tem<br/><em className="text-[#e5bd62]">luz própria.</em></h2>
            <p className="mt-6 max-w-xl leading-7 text-white/65">Quando o sol se põe, o terraço acende as luzes entre as palhotas e o jardim. Um ambiente diferente, mais fresco, ideal para jantares demorados.</p>
            <div className="mt-8 flex flex-wrap gap-3"><Link to="/reservas" className="inline-flex items-center gap-2 border-b border-[#e5bd62] pb-2 text-[#e5bd62]">Reservar no terraço <ArrowRight size={17}/></Link></div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
          <p className="mb-4 text-xs tracking-[0.35em] text-[#e5bd62]">UM OLHAR PELA CASA</p>
          <h2 className="font-serif text-5xl leading-tight sm:text-6xl">Cada canto tem a sua<br/><em className="text-[#e5bd62]">história.</em></h2>
          <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {gallery.map((g) => (
              <figure key={g.src} className="overflow-hidden rounded-sm">
                <img src={g.src} alt={g.alt} className="h-56 w-full object-cover transition-transform duration-500 hover:scale-[1.04] sm:h-72 lg:h-80" loading="lazy"/>
              </figure>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-20 text-center lg:px-8 lg:py-24">
          <p className="mb-4 text-xs tracking-[0.35em] text-[#e5bd62]">A SUA MESA ESPERA POR SI</p>
          <h2 className="font-serif text-5xl sm:text-6xl">Vamos tornar a próxima refeição <em className="text-[#e5bd62]">especial?</em></h2>
          <p className="mx-auto mt-5 max-w-2xl text-white/60">Faça o seu pedido ou reserve a sua mesa. Para informações rápidas, fale diretamente connosco pelo WhatsApp.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3"><Link to="/pedidos" className="inline-flex items-center gap-2 rounded-full bg-[#e5bd62] px-7 py-3.5 font-semibold text-[#03241c]">Menu <ArrowRight size={18}/></Link><Link to="/reservas" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 font-semibold"><CalendarDays size={18}/> Reservar mesa</Link><a href="https://wa.me/244931243054" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 font-semibold"><MessageCircle size={18}/> WhatsApp</a></div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#021a14] px-5 py-8 lg:px-8"><div className="mx-auto flex max-w-7xl flex-col gap-3 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between"><span>© {new Date().getFullYear()} SULEIMAN Restaurante</span><span>{RESTAURANT.locationLabel}</span></div></footer>
    </div>
  );
}
