import { useMemo, useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, Trash2, Check, MessageCircle, MapPin } from "lucide-react";
import { RESTAURANT } from "../config/restaurant";
import { categories } from "../data/menu";

export const Route = createFileRoute("/pedidos")({
  head: () => ({ meta: [
    { title: "Pedir comida online | SULEIMAN Restaurante — Cuito, Bié" },
    { name: "description", content: "Escolha pratos do menu SULEIMAN, monte o seu pedido e envie pelo WhatsApp para entrega ou consumo no restaurante. Pagamento por referência." },
    { property: "og:title", content: "Pedir comida online | SULEIMAN Restaurante" },
    { property: "og:description", content: "Monte o seu pedido e envie pelo WhatsApp." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ]}),
  component: OrdersPage,
});

type CartLine = { id: string; name: string; unitPrice: number; quantity: number; size?: string | undefined };
const parsePrice = (price: string) => Number(price.replace(/[^0-9]/g, ""));
const money = (value: number) => new Intl.NumberFormat("pt-AO").format(value) + " Kz";

function OrdersPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("todos");
  const [cart, setCart] = useState<CartLine[]>([]);
  const [sizeByItem, setSizeByItem] = useState<Record<string, number>>({});
  const [status, setStatus] = useState("");
  const [fulfilment, setFulfilment] = useState("entrega");
  const [customer, setCustomer] = useState({name:"", phone:"", address:"", time:"", notes:"", payer:"", paymentNote:""});
  const [showCheckout, setShowCheckout] = useState(false);
  const filtered = useMemo(() => {
    const term = search.trim().toLocaleLowerCase("pt");
    return categories.filter(c => (category === "todos" || c.id === category) &&
      (c.title.toLocaleLowerCase("pt").includes(term) || c.items.some(i => i.name.toLocaleLowerCase("pt").includes(term) || i.description?.toLocaleLowerCase("pt").includes(term))));
  }, [search, category]);
  const qtyById = useMemo(() => Object.fromEntries(cart.map(l => [l.id, l.quantity])) as Record<string, number>, [cart]);
  const itemCount = cart.reduce((n,l)=>n+l.quantity,0);
  const total = cart.reduce((sum,line)=>sum+line.unitPrice*line.quantity,0);
  function add(item: (typeof categories)[number]["items"][number], catId: string) {
    const index = sizeByItem[catId+":"+item.name] ?? 0;
    const size = item.prices ? ["Média","Grande","Familiar"][index] : undefined;
    const unitPrice = item.prices ? parsePrice(item.prices[index] ?? "0") : parsePrice(item.price || "0");
    const id = catId+":"+item.name+(size ? ":"+size : "");
    setCart(old => { const existing=old.find(line=>line.id===id); return existing ? old.map(line=>line.id===id?{...line,quantity:line.quantity+1}:line) : [...old,{id,name:item.name+(size?" ("+size+")":""),unitPrice,quantity:1,size}]; });
    setStatus("");
  }
  function changeQty(id:string, delta:number) { setCart(old=>old.map(line=>line.id===id?{...line,quantity:line.quantity+delta}:line).filter(line=>line.quantity>0)); }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!cart.length) { setStatus("Adicione pelo menos um produto ao pedido."); return; }
    const form=event.currentTarget;
    if (!form.reportValidity()) return;
    const lines=cart.map(line=>"- "+line.quantity+" × "+line.name+" — "+money(line.unitPrice*line.quantity));
    const message=[
      "Olá, SULEIMAN! Quero fazer este pedido pelo site.",
      "", "CLIENTE", "Nome: "+customer.name, "Telefone/WhatsApp: "+customer.phone,
      "Modalidade: "+(fulfilment==="entrega"?"Entrega ao domicílio":"Consumir/levantar no restaurante"),
      fulfilment==="entrega"?"Morada/localização: "+customer.address:"",
      fulfilment!=="entrega" && customer.time ? "Hora pretendida: "+customer.time:"",
      customer.notes?"Observações: "+customer.notes:"",
      "", "PEDIDO", ...lines, "", "Subtotal dos produtos: "+money(total),
      "TAXA DE ENTREGA: a confirmar pela equipa, não incluída no subtotal.",
      "", "PAGAMENTO POR REFERÊNCIA", "Entidade: 10116", "Referência: 926892288",
      "Titular do pagamento: "+customer.payer,
      customer.paymentNote?"Observação/código do pagamento: "+customer.paymentNote:"",
      "Valor a pagar pelos produtos: "+money(total),
      "", "Vou efetuar o pagamento e anexar o comprovativo nesta conversa do WhatsApp. Por favor, confirmem o pedido e eventual taxa de entrega."
    ].filter(Boolean).join("\n");
    window.open("https://wa.me/"+RESTAURANT.whatsappNumber+"?text="+encodeURIComponent(message),"_blank","noopener,noreferrer");
    setStatus("O WhatsApp foi aberto com o resumo. Envie a mensagem e anexe o comprovativo de pagamento na conversa. A equipa confirmará o pedido e eventual taxa de entrega.");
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
        <p className="eyebrow eyebrow--light"><span/> ENCOMENDAS SULEIMAN</p><h1>O seu prato,<br/><em>à sua maneira.</em></h1>
        <p>Escolha os pratos, ajuste as quantidades e envie o pedido pelo WhatsApp. Pode pedir entrega ao domicílio ou escolher consumir no restaurante.</p>
        <div className="menu-page-location"><ShoppingBag size={17}/> Pagamento por referência · Entidade 10116</div>
      </div></section>
      <section className="order-section"><div className="page-container">
        <div className="menu-catalog-intro"><div><p className="eyebrow"><span/> ESCOLHA OS SEUS FAVORITOS</p><h2>Monte o seu <em>pedido</em></h2></div><p>Preços em kwanzas (Kz). O subtotal não inclui eventual taxa de entrega, que será confirmada pela equipa.</p></div>
        <div className="order-layout">
          <div className="order-catalog">
            <div className="order-cart-bar" role="status" aria-live="polite"><strong><ShoppingBag size={17}/> Carrinho · {itemCount} {itemCount===1?"item":"itens"}</strong><span>{money(total)}</span><button type="button" onClick={()=>document.getElementById("carrinho")?.scrollIntoView({behavior:"smooth",block:"start"})}>Ver carrinho</button></div>
            <label className="menu-search"><span aria-hidden="true">⌕</span><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Pesquisar prato..." aria-label="Pesquisar produtos"/></label>
            <nav className="menu-category-nav" aria-label="Filtrar categorias"><button type="button" className={category==="todos"?"active":""} onClick={()=>setCategory("todos")}>Todas</button>{categories.map(c=><button type="button" key={c.id} className={category===c.id?"active":""} onClick={()=>setCategory(c.id)}>{c.title}</button>)}</nav>
            {filtered.length===0 && <p className="order-empty">Não encontrámos produtos para esta pesquisa.</p>}
            {filtered.map(c=><section className="order-category" key={c.id}><div className="menu-category-heading"><span>{String(categories.findIndex(x=>x.id===c.id)+1).padStart(2,"0")}</span><div><h3>{c.title}</h3>{c.subtitle&&<p>{c.subtitle}</p>}</div></div>
              {c.items.filter(i=>!search.trim()||i.name.toLocaleLowerCase("pt").includes(search.trim().toLocaleLowerCase("pt"))||i.description?.toLocaleLowerCase("pt").includes(search.trim().toLocaleLowerCase("pt"))).map(item=>{
                const key=c.id+":"+item.name; const chosen=sizeByItem[key]??0;
                const lineId=key+(item.prices?":"+["Média","Grande","Familiar"][chosen]:""); const inCart=qtyById[lineId]??0;
                return <article className={"order-product"+(inCart?" is-in-cart":"")} key={key}><div className="order-product-info"><h4>{item.name}</h4>{item.description&&<p>{item.description}</p>}{item.prices&&<label className="pizza-size-select"><span>Tamanho</span><select value={chosen} onChange={e=>setSizeByItem(old=>({...old,[key]:Number(e.target.value)}))}>{["Média","Grande","Familiar"].map((size,i)=><option value={i} key={size}>{size} — {item.prices![i]}</option>)}</select></label>}<strong>{item.prices?item.prices[chosen]:item.price}</strong>{inCart>0&&<span className="order-in-cart-badge"><Check size={12}/> {inCart} no carrinho{item.prices?" · "+["Média","Grande","Familiar"][chosen]:""}</span>}</div><button type="button" className={"order-add-button"+(inCart?" is-added":"")} onClick={()=>add(item,c.id)} aria-label={"Adicionar "+item.name+(inCart?" (já tem "+inCart+")":"")}>{inCart?<><Check size={16}/><span>Adicionado · {inCart}</span></>:<><Plus size={18}/><span>Adicionar</span></>}</button></article>;
              })}
            </section>)}
          </div>
          <aside className="order-cart" id="carrinho" aria-label="Carrinho de compras"><div className="order-cart-heading"><ShoppingBag size={20}/><h3>O seu carrinho</h3><span>{itemCount}</span></div>
            {!cart.length?<div className="cart-empty"><ShoppingBag size={28}/><p>Ainda não adicionou produtos.</p><small>Escolha um prato e toque em “Adicionar”.</small></div>:<div className="cart-lines">{cart.map(line=><div className="cart-line" key={line.id}><div><strong>{line.name}</strong><span>{money(line.unitPrice)} / unidade</span><b>{money(line.unitPrice*line.quantity)}</b></div><div className="cart-qty"><button type="button" onClick={()=>changeQty(line.id,-1)} aria-label="Diminuir quantidade"><Minus size={14}/></button><span>{line.quantity}</span><button type="button" onClick={()=>changeQty(line.id,1)} aria-label="Aumentar quantidade"><Plus size={14}/></button><button type="button" onClick={()=>setCart(old=>old.filter(x=>x.id!==line.id))} aria-label="Remover produto"><Trash2 size={14}/></button></div></div>)}</div>}
            <div className="cart-total"><span>Subtotal dos produtos</span><strong>{money(total)}</strong></div><p className="cart-delivery-note">A taxa de entrega, se aplicável, será confirmada pelo restaurante.</p>
            <button className="button button--dark cart-checkout-button" type="button" disabled={!cart.length} onClick={()=>{setShowCheckout(true);setStatus("");}}>Continuar pedido <ArrowRight size={17}/></button>
            <Link className="cart-back-menu" to="/menu">Ver menu completo</Link>
          </aside>
        </div>
      </div></section>
      {showCheckout&&<section className="checkout-section" id="checkout"><div className="page-container checkout-layout"><div className="workflow-intro"><p className="eyebrow"><span/> QUASE PRONTO</p><h2>Confirme os<br/><em>seus dados.</em></h2><p>Confira o resumo no carrinho e preencha os dados para enviar a encomenda.</p><div className="payment-reference"><span>PAGAMENTO POR REFERÊNCIA</span><div><small>Entidade</small><strong>10116</strong></div><div><small>Referência</small><strong>926892288</strong></div><p>Pague o subtotal dos produtos pela referência e depois anexe o comprovativo na conversa WhatsApp. A equipa verificará o pagamento manualmente.</p></div></div>
        <form className="reservation-form workflow-form" onSubmit={submit}><div className="form-heading"><span>FINALIZAR PEDIDO</span><h3>Dados e entrega</h3><p>O envio abre uma conversa no WhatsApp; não há pagamento automático no site.</p></div>
          <div className="fulfilment-options"><label className={fulfilment==="entrega"?"selected":""}><input type="radio" name="fulfilment" checked={fulfilment==="entrega"} onChange={()=>setFulfilment("entrega")}/><span><strong>Entrega ao domicílio</strong><small>Informe a morada/localização</small></span></label><label className={fulfilment==="restaurante"?"selected":""}><input type="radio" name="fulfilment" checked={fulfilment==="restaurante"} onChange={()=>setFulfilment("restaurante")}/><span><strong>Consumir/levantar no restaurante</strong><small>Escolha esta opção para ser atendido no local</small></span></label></div>
          <div className="form-grid"><label className="form-field form-field--full"><span>Nome completo</span><input value={customer.name} onChange={e=>setCustomer({...customer,name:e.target.value})} required autoComplete="name" placeholder="O seu nome"/></label>
          <label className="form-field form-field--full"><span>Telefone / WhatsApp</span><input value={customer.phone} onChange={e=>setCustomer({...customer,phone:e.target.value})} required type="tel" autoComplete="tel" placeholder="O seu contacto"/></label>
          {fulfilment==="entrega"?<label className="form-field form-field--full"><span>Morada / localização de entrega</span><textarea value={customer.address} onChange={e=>setCustomer({...customer,address:e.target.value})} required rows={3} placeholder="Bairro, rua, referência ou localização"/></label>:<label className="form-field form-field--full"><span>Hora pretendida <small>(opcional)</small></span><input type="time" value={customer.time} onChange={e=>setCustomer({...customer,time:e.target.value})}/></label>}
          <label className="form-field form-field--full"><span>Observações do pedido <small>(opcional)</small></span><textarea value={customer.notes} onChange={e=>setCustomer({...customer,notes:e.target.value})} rows={2} placeholder="Instruções adicionais"/></label>
          <label className="form-field form-field--full"><span>Nome do titular do pagamento</span><input value={customer.payer} onChange={e=>setCustomer({...customer,payer:e.target.value})} required placeholder="Nome que constará no pagamento"/></label>
          <label className="form-field form-field--full"><span>Código ou observação do pagamento <small>(opcional)</small></span><input value={customer.paymentNote} onChange={e=>setCustomer({...customer,paymentNote:e.target.value})} placeholder="Se tiver, indique aqui"/></label></div>
          <div className="checkout-total"><span>Total dos produtos</span><strong>{money(total)}</strong><small>Eventual taxa de entrega não incluída.</small></div>
          <button className="button button--dark form-submit" type="submit">Enviar pedido pelo WhatsApp <MessageCircle size={17}/></button>
          {status&&<p className="reservation-status" role="status" aria-live="polite">{status}</p>}
          <p className="form-privacy">Depois de abrir o WhatsApp, envie a mensagem e anexe o comprovativo como imagem ou documento na conversa.</p>
        </form></div></section>}
    </main>
    <a className="whatsapp-float" href={"https://wa.me/"+RESTAURANT.whatsappNumber+"?text="+encodeURIComponent("Olá, SULEIMAN! Gostaria de fazer um pedido.")} target="_blank" rel="noreferrer" aria-label="Contactar SULEIMAN pelo WhatsApp"><span className="whatsapp-float-label">Fale connosco</span><MessageCircle size={25}/></a>
    <footer className="site-footer"><div className="page-container footer-main"><Link className="brand brand--footer" to="/"><span className="brand-mark">S</span><span className="brand-copy"><strong>SULEIMAN</strong><small>RESTAURANTE</small></span></Link><p>À mesa, os melhores momentos ganham sabor.</p><Link className="footer-back-top" to="/reservas">Reservar mesa <ArrowRight size={15}/></Link></div><div className="page-container footer-bottom"><span>© {new Date().getFullYear()} SULEIMAN. Todos os direitos reservados.</span><span>{RESTAURANT.locationLabel}</span></div></footer>
  </div>;
}
