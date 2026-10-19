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

type MenuItem = { name: string; price?: string; description?: string; prices?: [string, string, string] };
type MenuCategory = { id: string; title: string; subtitle?: string; items: MenuItem[] };

const categories: MenuCategory[] = [
  { id: "hamburgueres", title: "Hambúrgueres", subtitle: "Clássicos favoritos e combinações generosas", items: [
    { name: "Zinguer", price: "4.000 Kz", description: "Peito de frango panado, queijo, tomate, alface e molho de alho." },
    { name: "Hambúrguer com cogumelo", price: "5.500 Kz", description: "Duplo bife, molho de cogumelos, queijo mozzarella e cebola." },
    { name: "Hambúrguer de frango", price: "3.500 Kz", description: "Frango, queijo, cebola, tomate, alface, milho e molho de alho." },
    { name: "Clássico", price: "3.000 Kz", description: "Bife, ovo, alface, repolho, tomate, milho e molhos." },
    { name: "Hambúrguer Brasil", price: "3.500 Kz", description: "Bife, queijo, salsicha, ovo, alface, tomate e molhos." },
    { name: "Hambúrguer Americano", price: "4.500 Kz", description: "Duplo bife, duplo queijo, ovo, tomate, alface e molhos." },
  ]},
  { id: "grelhados", title: "Grelhados", subtitle: "Sabores na brasa", items: [
    { name: "Cabrite", price: "4.000 Kz" }, { name: "Carne grelhada", price: "10.000 Kz" },
    { name: "Churrasco de frango completo", price: "12.000 Kz" }, { name: "Meio churrasco de frango", price: "7.000 Kz" },
    { name: "Galinha natural", price: "13.000 Kz" }, { name: "Kebab Turco", price: "8.000 Kz" },
    { name: "Peito de frango", price: "4.000 Kz" },
  ]},
  { id: "pequeno-almoco", title: "Pequeno-almoço", subtitle: "Comece o dia à mesa", items: [
    { name: "Café", price: "1.000 Kz" }, { name: "Caldo", price: "2.000 Kz" }, { name: "Chá em pacote", price: "500 Kz" },
    { name: "Chá natural", price: "1.000 Kz" }, { name: "Foul", price: "3.500 Kz" }, { name: "Galão", price: "1.500 Kz" },
    { name: "Leite", price: "1.000 Kz" }, { name: "Omelete de carne", price: "4.000 Kz" },
    { name: "Omelete simples", price: "3.000 Kz" }, { name: "Prato misto", price: "3.500 Kz" },
    { name: "Sopa com carne", price: "1.800 Kz" }, { name: "Tosta de atum", price: "2.000 Kz" },
    { name: "Tosta de carne", price: "2.000 Kz" }, { name: "Tosta de queijo", price: "1.500 Kz" },
  ]},
  { id: "sandes", title: "Sandes", subtitle: "Uma opção saborosa a qualquer hora", items: [
    { name: "Cachorro", price: "1.500 Kz" }, { name: "Fahita de atum", price: "4.000 Kz" },
    { name: "Fahita de carne", price: "3.500 Kz" }, { name: "Fahita de frango", price: "3.500 Kz" },
    { name: "Fahita de legumes", price: "3.000 Kz" }, { name: "Fahita mista", price: "4.000 Kz" },
    { name: "Falafel", price: "4.000 Kz" }, { name: "Kebab Turco", price: "4.000 Kz" },
    { name: "Sandes de ovo", price: "1.000 Kz" }, { name: "Shawarma de carne", price: "4.000 Kz" },
    { name: "Shawarma de frango", price: "4.000 Kz" }, { name: "Shawarma mista", price: "4.000 Kz" },
    { name: "Tawook", price: "4.000 Kz" },
  ]},
  { id: "kfc", title: "KFC", subtitle: "Acompanha batata frita, salada de repolho, molho de alho, molho especial e pão de tortilha", items: [
    { name: "Mini · 3 peças", price: "4.000 Kz" }, { name: "Grande · 6 peças", price: "6.500 Kz" },
    { name: "Familiar · 12 peças", price: "11.500 Kz" },
  ]},
  { id: "frango", title: "Pratos com frango", subtitle: "Pratos completos e cheios de sabor", items: [
    { name: "Frango com cogumelo e natas", price: "7.500 Kz", description: "Frango, cogumelos, natas, azeitonas, salada, batata frita e arroz." },
    { name: "Funje com frango", price: "4.500 Kz" },
    { name: "Fahita de frango (prato)", price: "8.000 Kz", description: "Frango, milho, cogumelos, queijo, legumes, batata frita, salada, arroz e pão de tortilha." },
    { name: "Chawarma de frango", price: "8.000 Kz", description: "Frango, molho de alho, legumes, pão de tortilha, batata frita e arroz." },
    { name: "Frango panado", price: "6.000 Kz" },
  ]},
  { id: "carne", title: "Pratos com carne", subtitle: "Receitas para uma refeição completa", items: [
    { name: "Bife com cogumelos e natas", price: "7.500 Kz", description: "Bife, cogumelos, natas, azeitonas, salada, batata frita e arroz." },
    { name: "Bitoque", price: "7.000 Kz", description: "Bife, ovo, azeitonas, arroz, batata frita, salada e molho tropical." },
    { name: "Funje com carne", price: "4.500 Kz" }, { name: "Funje com peixe", price: "5.500 Kz" },
    { name: "Funje com tiras", price: "6.000 Kz" }, { name: "Funje com calulu e feijão de óleo de palma", price: "6.000 Kz" },
    { name: "Prego no prato", price: "5.500 Kz" }, { name: "Falafel", price: "7.000 Kz" },
    { name: "Fahita de carne (prato)", price: "8.000 Kz", description: "Carne, milho, cogumelos, queijo, legumes, batata frita, salada, arroz e pão de tortilha." },
    { name: "Chawarma de carne", price: "8.000 Kz", description: "Carne, molho de alho, legumes, pão de tortilha, batata frita e arroz." },
  ]},
  { id: "pizzas", title: "Pizzas", subtitle: "Escolha o tamanho ideal para a sua mesa", items: [
    { name: "Cogumelo", prices: ["8.000 Kz", "10.000 Kz", "11.500 Kz"] },
    { name: "Carne", prices: ["8.000 Kz", "10.000 Kz", "12.000 Kz"] },
    { name: "Mista", prices: ["8.000 Kz", "10.000 Kz", "12.000 Kz"] },
    { name: "Frango", prices: ["7.500 Kz", "9.000 Kz", "11.000 Kz"] },
    { name: "4 Estações", prices: ["9.000 Kz", "11.000 Kz", "13.000 Kz"] },
    { name: "Atum", prices: ["8.500 Kz", "10.000 Kz", "12.000 Kz"] },
    { name: "Vegetariana", prices: ["7.000 Kz", "9.000 Kz", "11.000 Kz"] },
    { name: "Margarida", prices: ["6.500 Kz", "8.000 Kz", "10.000 Kz"] },
    { name: "Com ananás", prices: ["8.000 Kz", "9.500 Kz", "10.500 Kz"] },
  ]},
  { id: "bebidas", title: "Bebidas & sobremesas", subtitle: "Para brindar e terminar em beleza", items: [
    { name: "Água mineral", price: "300 Kz" }, { name: "Batido", price: "2.000 Kz" },
    { name: "Bebida em lata", price: "1.000 Kz" }, { name: "Crepe", price: "3.500 Kz" },
    { name: "Fatia de bolo", price: "1.000 Kz" }, { name: "Mousse", price: "3.000 Kz" },
    { name: "Salada de frutas", price: "4.500 Kz" }, { name: "Sumo natural", price: "1.500 Kz" },
    { name: "Tropical", price: "2.000 Kz" },
  ]},
  { id: "extras", title: "Extras", subtitle: "Complete o seu prato", items: [
    { name: "Salada de atum", price: "3.500 Kz" }, { name: "Dose de batata frita", price: "1.500 Kz" },
    { name: "Dose de arroz", price: "1.000 Kz" }, { name: "Dose de feijão preto", price: "1.000 Kz" },
    { name: "Dose de feijão manteiga", price: "1.000 Kz" }, { name: "Dose de feijão com óleo de palma", price: "1.500 Kz" },
    { name: "Hummus", price: "3.000 Kz" },
  ]},
];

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
        <a className="nav-reservation" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={16} /> Pedir pelo WhatsApp</a>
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
            <div className="menu-order-cta"><div><span>JÁ ESCOLHEU?</span><h3>Vamos preparar o seu próximo momento.</h3><p>Contacte a equipa SULEIMAN para esclarecer dúvidas e confirmar o seu pedido.</p></div><a className="button button--gold" href={whatsappUrl} target="_blank" rel="noreferrer">Falar pelo WhatsApp <ArrowUpRight size={17} /></a></div>
          </div>
        </section>
      </main>
      <a className="whatsapp-float" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Contactar o SULEIMAN pelo WhatsApp"><span className="whatsapp-float-label">Fale connosco</span><MessageCircle size={25} aria-hidden="true" /></a>
      <footer className="site-footer"><div className="page-container footer-main"><a className="brand brand--footer" href="/"><span className="brand-mark">S</span><span className="brand-copy"><strong>SULEIMAN</strong><small>RESTAURANTE</small></span></a><p>À mesa, os melhores momentos ganham sabor.</p><a className="footer-back-top" href="/">Página inicial <ArrowUpRight size={15} /></a></div><div className="page-container footer-bottom"><span>© {new Date().getFullYear()} SULEIMAN. Todos os direitos reservados.</span><span>{RESTAURANT.locationLabel}</span></div></footer>
    </div>
  );
}
