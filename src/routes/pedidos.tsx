import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, Trash2, Check, MapPin } from "lucide-react";
import { RESTAURANT } from "../config/restaurant";
import { categories } from "../data/menu";
import { loadCart, money, parsePrice, saveCart, type CartLine } from "../lib/cart";

export const Route = createFileRoute("/pedidos")({
  head: () => ({ meta: [
    { title: "Pedir comida online | SULEIMAN Restaurante — Cuito, Bié" },
    { name: "description", content: "Escolha pratos do menu SULEIMAN e monte o seu pedido para entrega ou consumo no restaurante." },
    { property: "og:title", content: "Pedir comida online | SULEIMAN Restaurante" },
    { property: "og:description", content: "Escolha os seus pratos e monte o seu pedido." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ]}),
  component: OrdersPage,
});

function OrdersPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("todos");
  const [cart, setCart] = useState<CartLine[]>([]);
  const [sizeByItem, setSizeByItem] = useState<Record<string, number>>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setCart(loadCart());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) saveCart(cart);
  }, [cart, hydrated]);

  const filtered = useMemo(() => {
    const term = search.trim().toLocaleLowerCase("pt");
    return categories.filter(c =>
      (category === "todos" || c.id === category) &&
      (c.title.toLocaleLowerCase("pt").includes(term) ||
        c.items.some(i => i.name.toLocaleLowerCase("pt").includes(term) || i.description?.toLocaleLowerCase("pt").includes(term)))
    );
  }, [search, category]);

  const qtyById = useMemo(() => Object.fromEntries(cart.map(l => [l.id, l.quantity])) as Record<string, number>, [cart]);
  const itemCount = cart.reduce((n, l) => n + l.quantity, 0);
  const total = cart.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);

  function add(item: (typeof categories)[number]["items"][number], catId: string) {
    const index = sizeByItem[catId + ":" + item.name] ?? 0;
    const size = item.prices ? ["Média", "Grande", "Familiar"][index] : undefined;
    const unitPrice = item.prices ? parsePrice(item.prices[index] ?? "0") : parsePrice(item.price || "0");
    const id = catId + ":" + item.name + (size ? ":" + size : "");
    setCart(old => {
      const existing = old.find(line => line.id === id);
      return existing
        ? old.map(line => line.id === id ? { ...line, quantity: line.quantity + 1 } : line)
        : [...old, { id, name: item.name + (size ? " (" + size + ")" : ""), unitPrice, quantity: 1, size }];
    });
  }

  function changeQty(id: string, delta: number) {
    setCart(old => old.map(line => line.id === id ? { ...line, quantity: line.quantity + delta } : line).filter(line => line.quantity > 0));
  }

  return <div className="site-shell workflow-page">
    <div className="utility-bar"><span className="utility-location"><MapPin size={14}/>{RESTAURANT.locationLabel}</span><span className="utility-message">Escolha em casa. Saboreie onde preferir.</span></div>
    <header className="site-header menu-page-header">
      <Link className="brand" to="/"><span className="brand-mark">S</span><span className="brand-copy"><strong>SULEIMAN</strong><small>RESTAURANTE</small></span></Link>
      <Link className="menu-back-link" to="/"><ArrowLeft size={16}/> Início</Link>
      <Link className="nav-reservation" to="/reservas">Reservar mesa</Link>
    </header>
    <main>
      <section className="menu-page-hero"><div className="page-container menu-page-hero-inner">
        <h1>Cardápio SULEIMAN</h1>
        <p>Escolha os pratos, ajuste as quantidades e continue para uma página segura de preenchimento do pedido. Pode pedir entrega ao domicílio ou escolher consumir no restaurante.</p>
      </div></section>
      <section className="order-section"><div className="page-container">
        <div className="menu-catalog-intro"><div><p className="eyebrow"><span/> ESCOLHA OS SEUS FAVORITOS</p><h2>Faça o seu <em>pedido</em></h2></div><p>Preços em kwanzas (Kz). O subtotal não inclui eventual taxa de entrega, que será confirmada pela equipa.</p></div>
        <div className="order-layout">
          <div className="order-catalog">
            <label className="menu-search"><span aria-hidden="true">⌕</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Pesquisar prato..." aria-label="Pesquisar produtos"/></label>
            <nav className="menu-category-nav" aria-label="Filtrar categorias"><button type="button" className={category === "todos" ? "active" : ""} onClick={() => setCategory("todos")}>Todas</button>{categories.map(c => <button type="button" key={c.id} className={category === c.id ? "active" : ""} onClick={() => setCategory(c.id)}>{c.title}</button>)}</nav>
            {filtered.length === 0 && <p className="order-empty">Não encontrámos produtos para esta pesquisa.</p>}
            {filtered.map(c => <section className="order-category" key={c.id}><div className="menu-category-heading"><span>{String(categories.findIndex(x => x.id === c.id) + 1).padStart(2, "0")}</span><div><h3>{c.title}</h3>{c.subtitle && <p>{c.subtitle}</p>}</div></div>
              {c.items.filter(i => !search.trim() || i.name.toLocaleLowerCase("pt").includes(search.trim().toLocaleLowerCase("pt")) || i.description?.toLocaleLowerCase("pt").includes(search.trim().toLocaleLowerCase("pt"))).map(item => {
                const key = c.id + ":" + item.name;
                const chosen = sizeByItem[key] ?? 0;
                const lineId = key + (item.prices ? ":" + ["Média", "Grande", "Familiar"][chosen] : "");
                const inCart = qtyById[lineId] ?? 0;
                return <article className={"order-product" + (inCart ? " is-in-cart" : "")} key={key}><div className="order-product-info"><h4>{item.name}</h4>{item.description && <p>{item.description}</p>}{item.prices && <label className="pizza-size-select"><span>Tamanho</span><select value={chosen} onChange={e => setSizeByItem(old => ({ ...old, [key]: Number(e.target.value) }))}>{["Média", "Grande", "Familiar"].map((size, i) => <option value={i} key={size}>{size} — {item.prices![i]}</option>)}</select></label>}<strong>{item.prices ? item.prices[chosen] : item.price}</strong>{inCart > 0 && <span className="order-in-cart-badge"><Check size={12}/> {inCart} nos pedidos{item.prices ? " · " + ["Média", "Grande", "Familiar"][chosen] : ""}</span>}</div><button type="button" className={"order-add-button" + (inCart ? " is-added" : "")} onClick={() => add(item, c.id)} aria-label={"Adicionar " + item.name + (inCart ? " (já tem " + inCart + ")" : "")}>{inCart ? <><Check size={16}/><span>Adicionado · {inCart}</span></> : <><Plus size={18}/><span>Adicionar</span></>}</button></article>;
              })}
            </section>)}
          </div>
          <aside className="order-cart" id="pedidos" aria-label="Os meus pedidos"><div className="order-cart-heading"><ShoppingBag size={20}/><h3>Os meus pedidos</h3><span>{itemCount}</span></div>
            {!cart.length ? <div className="cart-empty"><ShoppingBag size={28}/><p>Ainda não adicionou pedidos.</p><small>Escolha um prato e toque em “Adicionar”.</small></div> : <div className="cart-lines">{cart.map(line => <div className="cart-line" key={line.id}><div><strong>{line.name}</strong><span>{money(line.unitPrice)} / unidade</span><b>{money(line.unitPrice * line.quantity)}</b></div><div className="cart-qty"><button type="button" onClick={() => changeQty(line.id, -1)} aria-label="Diminuir quantidade"><Minus size={14}/></button><span>{line.quantity}</span><button type="button" onClick={() => changeQty(line.id, 1)} aria-label="Aumentar quantidade"><Plus size={14}/></button><button type="button" onClick={() => setCart(old => old.filter(x => x.id !== line.id))} aria-label="Remover pedido"><Trash2 size={14}/></button></div></div>)}</div>}
            <div className="cart-total"><span>Total dos pedidos</span><strong>{money(total)}</strong></div><p className="cart-delivery-note">A taxa de entrega, se aplicável, será confirmada pelo restaurante.</p>
            <Link className="button button--dark cart-checkout-button" aria-disabled={!cart.length} to={cart.length ? "/checkout" : "/pedidos"} onClick={event => { if (!cart.length) event.preventDefault(); }}>Ver pedidos <ArrowRight size={17}/></Link>
            <Link className="cart-back-menu" to="/pedidos">Continuar a escolher</Link>
          </aside>
        </div>
      </div></section>
      {itemCount > 0 && <Link to="/checkout" className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#172b22] px-5 py-3 text-sm font-semibold text-white shadow-2xl ring-1 ring-white/20 transition-transform hover:-translate-y-1 sm:bottom-7 sm:right-7"><ShoppingBag size={17}/><span>Ver pedidos</span><span className="grid min-w-6 place-items-center rounded-full bg-[#c8a96b] px-1.5 py-0.5 text-xs font-bold text-[#172b22]">{itemCount}</span></Link>}
    </main>
  </div>;
}
