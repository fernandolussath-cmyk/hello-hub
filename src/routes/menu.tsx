import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, ChefHat, MessageCircle, Search } from "lucide-react";
import { RESTAURANT } from "../config/restaurant";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu | SULEIMAN Restaurante — Cuito, Bié" },
      { name: "description", content: "Consulte o menu do restaurante SULEIMAN no Cuito, Bié: hambúrgueres, grelhados, pequeno-almoço, sandes, pratos, pizzas, bebidas e extras." },
    ],
  }),
  component: MenuPage,
});

import { categories } from "../data/menu";
import type { MenuItem } from "../data/menu";

function MenuPage() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("todos");
  const whatsappUrl = "https://wa.me/244931243054?text=" + encodeURIComponent("Olá, SULEIMAN! Gostaria de informações sobre o menu, por favor.");
  const filtered = useMemo(() => {
    const term = query.trim().toLocaleLowerCase("pt");
    return categories.filter((category) => (active === "todos" || category.id === active) &&
      (category.title.toLocaleLowerCase("pt").includes(term) ||
       category.items.some((item) => item.name.toLocaleLowerCase("pt").includes(term) || item.description?.toLocaleLowerCase("pt").includes(term))));
  }, [query, active]);

  return (
    <div className="site-shell menu-page">
      <div className="utility-bar">
        <span className="utility-location"><span aria-hidden="true">✦</span>{RESTAURANT.locationLabel}</span>
        <span className="utility-message">Boa comida. Boa companhia. Bons momentos.</span>
      </div>
      <header className="site-header menu-page-header">
        <a className="brand" href="/" aria-label="SULEIMAN — página inicial">
          <span className="brand-mark">S</span><span className="brand-copy"><strong>SULEIMAN</strong><small>RESTAURANTE</small></span>
        </a>
        <a className="menu-back-link" href="/"><ArrowLeft size={16} /> Voltar ao início</a>
        <a className="nav-reservation" href="/pedidos"><MessageCircle size={16} /> Pedir comida</a>
      </header>
      <main>
        <section className="menu-page-hero">
          <div className="page-container menu-page-hero-inner">
            <p className="eyebrow eyebrow--light"><span /> O CARDÁPIO SULEIMAN</p>
            <h1>Descubra o sabor<br /><em>que lhe apetece.</em></h1>
            <p>Explore a nossa seleção de pratos, escolha os seus favoritos e fale connosco para confirmar disponibilidade.</p>
            <div className="menu-page-location"><ChefHat size={17} /> Rua Sagrada Esperança · Cuito, Bié</div>
          </div>
        </section>
        <section className="menu-catalog-section">
          <div className="page-container">
            <div className="menu-catalog-intro">
              <div><p className="eyebrow"><span /> FEITO PARA A SUA MESA</p><h2>O nosso <em>menu</em></h2></div>
              <p>Os preços estão apresentados em kwanzas (Kz). Selecione uma categoria ou pesquise um prato.</p>
            </div>
            <label className="menu-search">
              <Search size={18} aria-hidden="true" />
              <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Pesquisar prato..." aria-label="Pesquisar prato no menu" />
            </label>
            <nav className="menu-category-nav" aria-label="Categorias do menu">
              <button className={active === "todos" ? "active" : ""} onClick={() => setActive("todos")} type="button">Menu completo</button>
              {categories.map((category) => <button key={category.id} className={active === category.id ? "active" : ""} onClick={() => setActive(category.id)} type="button">{category.title}</button>)}
            </nav>
            <div className="menu-catalog">
              {filtered.map((category) => (
                <section className="menu-category-block" id={category.id} key={category.id}>
                  <div className="menu-category-heading"><span>{String(categories.findIndex((item) => item.id === category.id) + 1).padStart(2, "0")}</span><div><h3>{category.title}</h3>{category.subtitle && <p>{category.subtitle}</p>}</div></div>
                  {category.id === "pizzas" && <div className="pizza-price-head"><span>Pizza</span><span>Média</span><span>Grande</span><span>Familiar</span></div>}
                  <div className="menu-item-list">
                    {category.items.map((item) => (
                      <article className={"menu-item" + (item.prices ? " menu-item--pizza" : "")} key={item.name}>
                        <div className="menu-item-main"><h4>{item.name}</h4>{item.description && <p>{item.description}</p>}</div>
                        {item.prices ? <div className="pizza-prices">{item.prices.map((price, index) => <span key={index} data-size={["Média", "Grande", "Familiar"][index]}>{price}</span>)}</div> : <strong className="menu-item-price">{item.price}</strong>}
                      </article>
                    ))}
                  </div>
                </section>
              ))}
              {filtered.length === 0 && <div className="menu-empty"><Search size={24} /><h3>Não encontrámos esse prato.</h3><p>Tente outra pesquisa ou selecione outra categoria.</p><button className="button button--dark" onClick={() => { setQuery(""); setActive("todos"); }} type="button">Ver menu completo</button></div>}
            </div>
            <p className="menu-final-note">Os preços e a disponibilidade podem ser confirmados diretamente com o restaurante.</p>
            <div className="menu-order-cta"><div><span>JÁ ESCOLHEU?</span><h3>Vamos preparar o seu próximo momento.</h3><p>Contacte a equipa SULEIMAN para esclarecer dúvidas e confirmar o seu pedido.</p></div><a className="button button--gold" href="/pedidos">Fazer pedido <ArrowUpRight size={17} /></a></div>
          </div>
        </section>
      </main>
      <a className="whatsapp-float" href="/pedidos" aria-label="Fazer pedido no SULEIMAN"><span className="whatsapp-float-label">Fale connosco</span><MessageCircle size={25} aria-hidden="true" /></a>
      <footer className="site-footer"><div className="page-container footer-main"><a className="brand brand--footer" href="/"><span className="brand-mark">S</span><span className="brand-copy"><strong>SULEIMAN</strong><small>RESTAURANTE</small></span></a><p>À mesa, os melhores momentos ganham sabor.</p><a className="footer-back-top" href="/">Página inicial <ArrowUpRight size={15} /></a></div><div className="page-container footer-bottom"><span>© {new Date().getFullYear()} SULEIMAN. Todos os direitos reservados.</span><span>{RESTAURANT.locationLabel}</span></div></footer>
    </div>
  );
}
