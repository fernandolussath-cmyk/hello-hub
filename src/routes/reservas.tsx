import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, MessageCircle, MapPin } from "lucide-react";
import { RESTAURANT } from "../config/restaurant";

export const Route = createFileRoute("/reservas")({
  head: () => ({ meta: [
    { title: "Reservar mesa | SULEIMAN Restaurante — Cuito, Bié" },
    { name: "description", content: "Solicite uma reserva de mesa no SULEIMAN, no Cuito, Bié. Envie os dados pelo WhatsApp e aguarde confirmação da equipa." },
  ]}),
  component: ReservationsPage,
});

function ReservationsPage() {
  const [status, setStatus] = useState("");
  const today = new Date();
  const minDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0,10);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const d = new FormData(form);
    const message = [
      "Olá, SULEIMAN! Gostaria de solicitar uma reserva de mesa.",
      "", "Nome: " + d.get("name"), "Telefone: " + d.get("phone"),
      "Data: " + d.get("date"), "Hora: " + d.get("time"),
      "Número de pessoas: " + d.get("people"),
      d.get("note") ? "Observações: " + d.get("note") : "",
      "", "Envio feito através da página de reservas do site.",
      "Por favor, confirmem a disponibilidade da mesa."
    ].filter(Boolean).join("\n");
    window.open("https://wa.me/" + RESTAURANT.whatsappNumber + "?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
    setStatus("Abrimos o WhatsApp com os seus dados. Envie a mensagem e aguarde a confirmação da equipa; a reserva ainda não está confirmada.");
  }
  return <div className="site-shell workflow-page">
    <div className="utility-bar"><span className="utility-location"><MapPin size={14}/>{RESTAURANT.locationLabel}</span><span className="utility-message">Boa comida. Boa companhia. Bons momentos.</span></div>
    <header className="site-header menu-page-header">
      <Link className="brand" to="/"><span className="brand-mark">S</span><span className="brand-copy"><strong>SULEIMAN</strong><small>RESTAURANTE</small></span></Link>
      <Link className="menu-back-link" to="/"><ArrowLeft size={16}/> Voltar ao início</Link>
      <Link className="nav-reservation" to="/menu">Ver menu</Link>
    </header>
    <main>
      <section className="menu-page-hero"><div className="page-container menu-page-hero-inner">
        <p className="eyebrow eyebrow--light"><span/> A SUA MESA ESPERA POR SI</p>
        <h1>Reserve o seu<br/><em>momento.</em></h1>
        <p>Indique quando pretende visitar-nos e quantas pessoas estarão consigo. A nossa equipa confirmará a disponibilidade pelo WhatsApp.</p>
        <div className="menu-page-location"><MapPin size={17}/> {RESTAURANT.address}</div>
      </div></section>
      <section className="workflow-section"><div className="page-container workflow-grid">
        <div className="workflow-intro"><p className="eyebrow"><span/> UMA EXPERIÊNCIA À SUA MEDIDA</p><h2>Prepare a visita<br/><em>com tranquilidade.</em></h2><p>Preencha o formulário e envie o pedido pelo WhatsApp. A reserva só fica confirmada depois de receber a resposta do restaurante.</p><Link className="text-link" to="/pedidos">Prefere pedir comida? Faça a sua encomenda <ArrowRight size={16}/></Link></div>
        <form className="reservation-form workflow-form" onSubmit={submit}>
          <div className="form-heading"><span>RESERVAS</span><h3>Solicitar uma mesa</h3><p>Todos os campos assinalados são necessários.</p></div>
          <div className="form-grid">
            <label className="form-field form-field--full"><span>Nome completo</span><input name="name" autoComplete="name" required placeholder="O seu nome"/></label>
            <label className="form-field"><span>Telefone / WhatsApp</span><input name="phone" type="tel" autoComplete="tel" required placeholder="Contacto"/></label>
            <label className="form-field"><span>Número de pessoas</span><select name="people" defaultValue="2" required>{["1","2","3","4","5","6","7","8","9 ou mais"].map(n=><option key={n} value={n}>{n}{n==="1"?" pessoa":n==="9 ou mais"?" pessoas":" pessoas"}</option>)}</select></label>
            <label className="form-field"><span>Data pretendida</span><input name="date" type="date" min={minDate} required/></label>
            <label className="form-field"><span>Hora pretendida</span><input name="time" type="time" required/></label>
            <label className="form-field form-field--full"><span>Observações <small>(opcional)</small></span><textarea name="note" rows={3} placeholder="Pedido especial ou ocasião?"/></label>
          </div>
          <button className="button button--dark form-submit" type="submit">Continuar pelo WhatsApp <MessageCircle size={17}/></button>
          {status && <p className="reservation-status" role="status">{status}</p>}
          <p className="form-privacy">O pedido é enviado através do WhatsApp. Os dados não são guardados neste site.</p>
        </form>
      </div></section>
    </main>
    <footer className="site-footer"><div className="page-container footer-main"><Link className="brand brand--footer" to="/"><span className="brand-mark">S</span><span className="brand-copy"><strong>SULEIMAN</strong><small>RESTAURANTE</small></span></Link><p>À mesa, os melhores momentos ganham sabor.</p><Link className="footer-back-top" to="/menu">Ver menu <ArrowRight size={15}/></Link></div><div className="page-container footer-bottom"><span>© {new Date().getFullYear()} SULEIMAN. Todos os direitos reservados.</span><span>{RESTAURANT.locationLabel}</span></div></footer>
  </div>;
}
