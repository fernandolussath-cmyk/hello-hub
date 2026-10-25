import { useEffect, useMemo, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, MessageCircle, Minus, Plus, ShoppingBag, Trash2, MapPin } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { RESTAURANT } from "../config/restaurant";
import { loadCart, money, saveCart, type CartLine } from "../lib/cart";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [
    { title: "Finalizar pedido | SULEIMAN Restaurante — Cuito, Bié" },
    { name: "description", content: "Preencha os seus dados e envie o pedido do SULEIMAN pelo WhatsApp." },
  ]}),
  component: CheckoutPage,
});

function CheckoutPage() {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [fulfilment, setFulfilment] = useState("entrega");
  const [customer, setCustomer] = useState({ name: "", phone: "", address: "", time: "", notes: "", payer: "", paymentNote: "" });
  const [status, setStatus] = useState("");

  useEffect(() => {
    setCart(loadCart());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) saveCart(cart);
  }, [cart, hydrated]);

  const total = useMemo(() => cart.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0), [cart]);
  const itemCount = cart.reduce((sum, line) => sum + line.quantity, 0);

  function changeQty(id: string, delta: number) {
    setCart(old => old.map(line => line.id === id ? { ...line, quantity: line.quantity + delta } : line).filter(line => line.quantity > 0));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!cart.length) {
      setStatus("Os seus pedidos estão vazios. Volte ao cardápio e escolha pelo menos um produto.");
      return;
    }
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const lines = cart.map(line => "- " + line.quantity + " × " + line.name + " — " + money(line.unitPrice * line.quantity));
    const message = [
      "Olá, SULEIMAN! Quero fazer este pedido pelo site.",
      "", "CLIENTE", "Nome: " + customer.name, "Telefone/WhatsApp: " + customer.phone,
      "Modalidade: " + (fulfilment === "entrega" ? "Entrega ao domicílio" : "Consumir/levantar no restaurante"),
      fulfilment === "entrega" ? "Morada/localização: " + customer.address : "",
      fulfilment !== "entrega" && customer.time ? "Hora pretendida: " + customer.time : "",
      customer.notes ? "Observações: " + customer.notes : "",
      "", "PEDIDOS", ...lines, "", "Subtotal dos produtos: " + money(total),
      "TAXA DE ENTREGA: a confirmar pela equipa, não incluída no subtotal.",
      "", "PAGAMENTO POR REFERÊNCIA", "Entidade: 10116", "Referência: 926892288",
      "Titular do pagamento: " + customer.payer,
      customer.paymentNote ? "Observação/código do pagamento: " + customer.paymentNote : "",
      "Valor a pagar pelos produtos: " + money(total),
      "", "Vou efetuar o pagamento e anexar o comprovativo nesta conversa do WhatsApp. Por favor, confirmem o pedido e eventual taxa de entrega."
    ].filter(Boolean).join("\n");

    window.open("https://wa.me/" + RESTAURANT.whatsappNumber + "?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
    setStatus("O WhatsApp foi aberto com o resumo. Envie a mensagem e anexe o comprovativo de pagamento na conversa. A equipa confirmará o pedido e eventual taxa de entrega.");
  }

  return <div className="site-shell workflow-page">
    <div className="utility-bar"><span className="utility-location"><MapPin size={14}/>{RESTAURANT.locationLabel}</span><span className="utility-message">Finalize os seus pedidos com tranquilidade.</span></div>
    <header className="site-header menu-page-header">
      <Link className="brand" to="/"><span className="brand-mark">S</span><span className="brand-copy"><strong>SULEIMAN</strong><small>RESTAURANTE</small></span></Link>
      <Link className="menu-back-link" to="/pedidos"><ArrowLeft size={16}/> Voltar ao cardápio</Link>
      <Link className="nav-reservation" to="/reservas">Reservar mesa</Link>
    </header>

    <main>
      <section className="menu-page-hero"><div className="page-container menu-page-hero-inner">
        <p className="eyebrow"><span/> OS MEUS PEDIDOS</p>
        <h1>Confirme os seus <em>dados.</em></h1>
        <p>Confira os seus pedidos, preencha primeiro os seus dados e, no final, escolha o método de pagamento.</p>
      </div></section>

      <section className="checkout-section" id="pedidos"><div className="page-container checkout-layout">
        <div className="workflow-intro">
          <p className="eyebrow"><span/> RESUMO DOS PEDIDOS</p>
          <h2>Os seus<br/><em>pedidos.</em></h2>
          <p>{itemCount} {itemCount === 1 ? "item selecionado" : "itens selecionados"}. Confira tudo antes de continuar.</p>
        </div>

        <div className="reservation-form workflow-form">
          {!cart.length ? <div className="cart-empty"><ShoppingBag size={30}/><p>Os seus pedidos estão vazios.</p><small>Volte ao cardápio para escolher os produtos.</small><Link className="button button--dark" to="/pedidos">Voltar ao cardápio <ArrowRight size={17}/></Link></div> : <>
            <div className="form-heading"><span>OS MEUS PEDIDOS</span><h3>Resumo dos produtos</h3><p>As quantidades podem ser ajustadas antes de preencher os seus dados.</p></div>
            <div className="cart-lines">{cart.map(line => <div className="cart-line" key={line.id}><div><strong>{line.name}</strong><span>{money(line.unitPrice)} / unidade</span><b>{money(line.unitPrice * line.quantity)}</b></div><div className="cart-qty"><button type="button" onClick={() => changeQty(line.id, -1)} aria-label="Diminuir quantidade"><Minus size={14}/></button><span>{line.quantity}</span><button type="button" onClick={() => changeQty(line.id, 1)} aria-label="Aumentar quantidade"><Plus size={14}/></button><button type="button" onClick={() => setCart(old => old.filter(x => x.id !== line.id))} aria-label="Remover produto"><Trash2 size={14}/></button></div></div>)}</div>
            <div className="checkout-total"><span>Total dos pedidos</span><strong>{money(total)}</strong><small>Eventual taxa de entrega não incluída.</small></div>

            <form onSubmit={submit}>
              <div className="form-heading"><span>DADOS DO CLIENTE</span><h3>Primeiro, os seus dados</h3><p>Preencha os dados de contacto e indique como pretende receber ou consumir o pedido.</p></div>
              <div className="fulfilment-options"><label className={fulfilment === "entrega" ? "selected" : ""}><input type="radio" name="fulfilment" checked={fulfilment === "entrega"} onChange={() => setFulfilment("entrega")}/><span><strong>Entrega ao domicílio</strong><small>Informe a morada/localização</small></span></label><label className={fulfilment === "restaurante" ? "selected" : ""}><input type="radio" name="fulfilment" checked={fulfilment === "restaurante"} onChange={() => setFulfilment("restaurante")}/><span><strong>Consumir/levantar no restaurante</strong><small>Escolha esta opção para ser atendido no local</small></span></label></div>
              <div className="form-grid">
                <label className="form-field form-field--full"><span>Nome completo</span><input value={customer.name} onChange={e => setCustomer({ ...customer, name: e.target.value })} required autoComplete="name" placeholder="O seu nome"/></label>
                <label className="form-field form-field--full"><span>Telefone / WhatsApp</span><input value={customer.phone} onChange={e => setCustomer({ ...customer, phone: e.target.value })} required type="tel" autoComplete="tel" placeholder="O seu contacto"/></label>
                {fulfilment === "entrega" ? <label className="form-field form-field--full"><span>Morada / localização de entrega</span><textarea value={customer.address} onChange={e => setCustomer({ ...customer, address: e.target.value })} required rows={3} placeholder="Bairro, rua, referência ou localização"/></label> : <label className="form-field form-field--full"><span>Hora pretendida <small>(opcional)</small></span><input type="time" value={customer.time} onChange={e => setCustomer({ ...customer, time: e.target.value })}/></label>}
                <label className="form-field form-field--full"><span>Observações do pedido <small>(opcional)</small></span><textarea value={customer.notes} onChange={e => setCustomer({ ...customer, notes: e.target.value })} rows={2} placeholder="Instruções adicionais"/></label>
              </div>

              <section className="payment-reference" aria-labelledby="payment-title">
                <span>MÉTODO DE PAGAMENTO</span>
                <h3 id="payment-title">Pagamento por referência</h3>
                <p>Depois de preencher os seus dados, utilize os dados abaixo para efetuar o pagamento.</p>
                <div><small>Entidade</small><strong>10116</strong></div>
                <div><small>Referência</small><strong>926892288</strong></div>
                <label className="form-field form-field--full"><span>Nome do titular do pagamento</span><input value={customer.payer} onChange={e => setCustomer({ ...customer, payer: e.target.value })} required placeholder="Nome que constará no pagamento"/></label>
                <label className="form-field form-field--full"><span>Código ou observação do pagamento <small>(opcional)</small></span><input value={customer.paymentNote} onChange={e => setCustomer({ ...customer, paymentNote: e.target.value })} placeholder="Se tiver, indique aqui"/></label>
                <p>O pagamento é confirmado manualmente pela equipa. Depois de pagar, anexe o comprovativo na conversa do WhatsApp.</p>
              </section>

              <div className="checkout-total"><span>Total dos pedidos</span><strong>{money(total)}</strong><small>Eventual taxa de entrega será confirmada pela equipa.</small></div>
              <button className="button button--dark form-submit" type="submit">Enviar pedido pelo WhatsApp <MessageCircle size={17}/></button>
              {status && <p className="form-status" role="status">{status}</p>}
            </form>
          </>}
        </div>
      </div></section>
    </main>
  </div>;
}
