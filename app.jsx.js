import React, { useState, useEffect, useRef } from "react";

const InterFont = () => {
    useEffect(() => {
        const link = document.createElement("link");
        link.href = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap";
        link.rel = "stylesheet";
        document.head.appendChild(link);
    }, []);
    return null;
};

const C = {
    bg: "#ffffff", bgSoft: "#f5f5f3", bgMuted: "#f0efeb",
    text: "#1a1a1a", textMuted: "#6b6b6b",
    border: "rgba(0,0,0,0.10)", borderMd: "rgba(0,0,0,0.18)",
    brand: "#1a1a2e", radius: "8px", radiusLg: "12px",
};

const NAV_LINKS = ["Como funciona", "Nuestra App", "Licencia", "FAQ"];
const SECTION_IDS = ["como-funciona", "nuestra-app", "licencia", "faq"];

const features = [
    { img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80", title: "Gestion de mesas", desc: "Control visual en tiempo real del estado de cada mesa. Asignacion, combinacion y transferencia de pedidos desde cualquier dispositivo en la red local." },
    { img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80", title: "Motor de impresion de comandas", desc: "Enrutamiento inteligente de comandas hacia cocina y barra. Compatible con impresoras termicas en red local sin configuracion compleja." },
    { img: "https://plus.unsplash.com/premium_photo-1664303317127-cf45ffa51404?q=80&w=874&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", title: "Reportes de Ventas", desc: "Controla tus ventas diarias y tu stock disponible en cualquier momento. También podes exportarlo en un archivo .xlsx para una contabilidad segura." },
];

const networkItems = [
    { label: "Conectividad directa", detail: "Los dispositivos se comunican entre si mediante red Wi-Fi o cableada local. No se requiere conexion a Internet en ningun momento del servicio." },
    { label: "Sincronizacion en tiempo real", detail: "La terminal central y todos los dispositivos moviles reciben actualizaciones instantaneas. Los cambios en una mesa se reflejan en todos los puntos en menos de 100 ms." },
    { label: "Cero latencia de red publica", detail: "Al no depender de servidores externos, el sistema opera con la velocidad de tu red interna. La caida del proveedor de Internet no interrumpe el servicio." },
    { label: "Alta disponibilidad garantizada", detail: "El servidor local continua operativo aunque falle la conexion a Internet. Tu restaurante nunca se detiene por factores externos." },
];

const appFeatures = [
    { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></svg>, label: "Toma de pedidos rapida", detail: "Flujo optimizado para registrar ordenes en segundos, sin pasos innecesarios." },
    { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0" /><path d="M1.42 9a16 16 0 0 1 21.16 0" /><path d="M8.53 16.11a6 6 0 0 1 6.95 0" /><circle cx="12" cy="20" r="1" /></svg>, label: "Funciona sin Internet", detail: "Conectada directamente a la red local del local. Sin dependencia de datos moviles ni Wi-Fi externo." },
    { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" /><circle cx="12" cy="17" r="1" /></svg>, label: "Android e iOS", detail: "Disponible para ambas plataformas. Compatible con smartphones y tablets de cualquier marca." },
    { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 6 2 18 2 18 9" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect x="6" y="14" width="12" height="8" /></svg>, label: "Sincronizacion instantanea con cocina", detail: "Cada pedido llega impreso en cocina o barra en tiempo real, sin intermediarios ni demoras." },
    { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>, label: "Interfaz simple para el mozo", detail: "Disenada para uso en movimiento. Sin curva de aprendizaje: cualquier mozo la domina en minutos." },
];

const faqItems = [
    { q: "Necesito un servidor dedicado para usar MesApp Pro?", a: "No. MesApp Pro se instala directamente en una PC o notebook que ya tengas en el local. Esa computadora actua como servidor local y no requiere hardware especializado." },
    { q: "Cuantos dispositivos puedo conectar simultaneamente?", a: "No hay un limite fijo. El sistema soporta tantos dispositivos como tu red local permita. En la practica, locales con hasta 20 tablets y terminales operan sin inconvenientes." },
    { q: "Que pasa si se corta Internet durante el servicio?", a: "Nada. MesApp Pro no depende de Internet en ningun momento. La comunicacion ocurre dentro de tu red local, por lo que una caida del proveedor de Internet no afecta la operacion." },
    { q: "Que pasa si se corta la luz?", a: "El sistema se detiene junto con todos los dispositivos. Recomendamos un UPS (bateria de respaldo) para la terminal central en locales que requieran continuidad total." },
    { q: "Funciona en cualquier celular o tablet?", a: "La app MesApp Mozos esta disponible para Android e iOS y es compatible con la mayoria de smartphones y tablets del mercado, incluyendo dispositivos de gama media y modelos de anos anteriores." },
    { q: "Como se actualiza el sistema?", a: "Las actualizaciones se descargan una sola vez y se instalan localmente. No hay suscripcion de mantenimiento: las mejoras futuras estan incluidas en tu licencia vitalicia." },
    { q: "Cuanto tarda la instalacion?", a: "La instalacion completa, incluyendo la configuracion de red y la carga del menu, toma entre 2 y 4 horas en un local estandar. Nuestro equipo acompana el proceso de forma remota o presencial." },
];

const Accordion = ({ items, open, setOpen }) => (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {items.map((item, i) => (
            <div key={i} style={{ background: C.bg, border: `0.5px solid ${C.border}`, borderRadius: C.radius, overflow: "hidden" }}>
                <button onClick={() => setOpen(open === i ? null : i)} style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 16px", background: "none", border: "none", cursor: "pointer", textAlign: "left" }}>
                    <span style={{ fontSize: "13px", fontWeight: 500, color: C.text, fontFamily: "'Inter',sans-serif" }}>{item.label}</span>
                    <span style={{ fontSize: "18px", color: C.textMuted }}>{open === i ? "−" : "+"}</span>
                </button>
                {open === i && <div style={{ padding: "0 16px 14px", fontSize: "13px", color: C.textMuted, lineHeight: 1.7, fontFamily: "'Inter',sans-serif" }}>{item.detail}</div>}
            </div>
        ))}
    </div>
);

const FaqList = () => {
    const [open, setOpen] = useState(null);
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {faqItems.map((item, i) => (
                <div key={i} style={{ background: C.bg, border: `0.5px solid ${open === i ? C.borderMd : C.border}`, borderRadius: C.radius, overflow: "hidden" }}>
                    <button onClick={() => setOpen(open === i ? null : i)} style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", padding: "16px 20px", background: "none", border: "none", cursor: "pointer", textAlign: "left" }}>
                        <span style={{ fontSize: "14px", fontWeight: 500, color: C.text, fontFamily: "'Inter',sans-serif", lineHeight: 1.5 }}>{item.q}</span>
                        <span style={{ fontSize: "18px", color: C.textMuted, flexShrink: 0 }}>{open === i ? "−" : "+"}</span>
                    </button>
                    {open === i && <div style={{ padding: "0 20px 16px", fontSize: "13px", color: C.textMuted, lineHeight: 1.75, fontFamily: "'Inter',sans-serif" }}>{item.a}</div>}
                </div>
            ))}
        </div>
    );
};

const Modal = ({ onClose }) => {
    const [sent, setSent] = useState(false);
    const [form, setForm] = useState({ nombre: "", email: "", empresa: "", mensaje: "" });
    const handleSubmit = (e) => { e.preventDefault(); setSent(true); };
    return (
        <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 999, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
            <div onClick={e => e.stopPropagation()} style={{ background: C.bg, borderRadius: C.radiusLg, border: `0.5px solid ${C.border}`, width: "100%", maxWidth: "460px", padding: "32px", position: "relative" }}>
                <button onClick={onClose} style={{ position: "absolute", top: "16px", right: "16px", background: "none", border: "none", cursor: "pointer", color: C.textMuted, fontSize: "20px", lineHeight: 1 }}>×</button>
                {sent ? (
                    <div style={{ textAlign: "center", padding: "24px 0" }}>
                        <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: C.brand, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><polyline points="4,12 9,17 20,6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        </div>
                        <h3 style={{ fontSize: "18px", fontWeight: 600, margin: "0 0 10px", color: C.text }}>Mensaje enviado</h3>
                        <p style={{ fontSize: "14px", color: C.textMuted, lineHeight: 1.7, margin: "0 0 24px" }}>Nos pondremos en contacto contigo en menos de 24 horas habiles.</p>
                        <button onClick={onClose} style={{ background: C.brand, color: "white", border: "none", borderRadius: "8px", padding: "11px 28px", fontSize: "14px", fontWeight: 500, cursor: "pointer", fontFamily: "'Inter',sans-serif" }}>Cerrar</button>
                    </div>
                ) : (
                    <>
                        <h2 style={{ fontSize: "18px", fontWeight: 600, margin: "0 0 6px", color: C.text }}>Contactanos</h2>
                        <p style={{ fontSize: "13px", color: C.textMuted, margin: "0 0 24px" }}>Completa el formulario y te respondemos a la brevedad.</p>
                        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                            {[["nombre", "Nombre completo", "text"], ["email", "Correo electronico", "email"], ["empresa", "Nombre del local / empresa", "text"]].map(([field, label, t]) => (
                                <div key={field}>
                                    <label style={{ fontSize: "12px", fontWeight: 500, color: C.textMuted, display: "block", marginBottom: "5px" }}>{label}</label>
                                    <input required type={t} value={form[field]} onChange={e => setForm({ ...form, [field]: e.target.value })}
                                        style={{ width: "100%", padding: "9px 12px", fontSize: "13px", border: `0.5px solid ${C.borderMd}`, borderRadius: C.radius, fontFamily: "'Inter',sans-serif", color: C.text, background: C.bg, boxSizing: "border-box", outline: "none" }} />
                                </div>
                            ))}
                            <div>
                                <label style={{ fontSize: "12px", fontWeight: 500, color: C.textMuted, display: "block", marginBottom: "5px" }}>Mensaje</label>
                                <textarea required value={form.mensaje} onChange={e => setForm({ ...form, mensaje: e.target.value })} placeholder="En que podemos ayudarte?" rows={3}
                                    style={{ width: "100%", padding: "9px 12px", fontSize: "13px", border: `0.5px solid ${C.borderMd}`, borderRadius: C.radius, fontFamily: "'Inter',sans-serif", color: C.text, background: C.bg, resize: "vertical", boxSizing: "border-box", outline: "none" }} />
                            </div>
                            <button type="submit" style={{ background: C.brand, color: "white", border: "none", borderRadius: "8px", padding: "12px", fontSize: "14px", fontWeight: 500, cursor: "pointer", fontFamily: "'Inter',sans-serif", marginTop: "4px" }}>Enviar mensaje</button>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
};

export default function MesAppLanding() {
    const [openNet, setOpenNet] = useState(null);
    const [modal, setModal] = useState(false);

    const refs = {
        "como-funciona": useRef(null),
        "nuestra-app": useRef(null),
        "licencia": useRef(null),
        "faq": useRef(null),
    };

    const scrollTo = (id) => refs[id]?.current?.scrollIntoView({ behavior: "smooth", block: "start" });

    const Btn = ({ onClick, dark, children, style = {} }) => (
        <button onClick={onClick} style={{ background: dark ? C.brand : "transparent", color: dark ? "white" : C.text, border: dark ? "none" : `0.5px solid ${C.borderMd}`, borderRadius: "8px", padding: "13px 30px", fontSize: "14px", fontWeight: dark ? 500 : 400, cursor: "pointer", fontFamily: "'Inter',sans-serif", ...style }}>{children}</button>
    );

    return (
        <><InterFont />
            {modal && <Modal onClose={() => setModal(false)} />}
            <div style={{ fontFamily: "'Inter',sans-serif", color: C.text, background: C.bgMuted, minHeight: "100vh" }}>

                {/* NAV */}
                <nav style={{ background: C.bg, borderBottom: `0.5px solid ${C.border}`, padding: "0 2.5rem", display: "flex", alignItems: "center", justifyContent: "space-between", height: "58px", position: "sticky", top: 0, zIndex: 100 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div style={{ width: "28px", height: "28px", background: C.brand, borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11l19-9-9 19-2-8-8-2z" /></svg>
                        </div>
                        <span style={{ fontWeight: 600, fontSize: "15px", letterSpacing: "-0.3px" }}>MesApp Pro</span>
                    </div>
                    <div style={{ display: "flex", gap: "2rem" }}>
                        {NAV_LINKS.map((l, i) => (
                            <button key={l} onClick={() => scrollTo(SECTION_IDS[i])} style={{ fontSize: "13px", color: C.textMuted, background: "none", border: "none", cursor: "pointer", fontFamily: "'Inter',sans-serif", padding: 0 }}>{l}</button>
                        ))}
                    </div>
                    <button onClick={() => setModal(true)} style={{ background: C.brand, color: "white", border: "none", borderRadius: "7px", padding: "8px 18px", fontSize: "13px", fontWeight: 500, cursor: "pointer", fontFamily: "'Inter',sans-serif" }}>Contactanos</button>
                </nav>

                {/* HERO */}
                <section style={{ background: C.bg, borderBottom: `0.5px solid ${C.border}`, padding: "80px 2.5rem 0", textAlign: "center" }}>
                    <div style={{ display: "inline-block", background: C.bgSoft, border: `0.5px solid ${C.border}`, borderRadius: "100px", padding: "5px 16px", fontSize: "12px", fontWeight: 500, color: C.textMuted, marginBottom: "28px", letterSpacing: "0.4px", textTransform: "uppercase" }}>
                        Software de gestion gastronomica
                    </div>
                    <h1 style={{ fontSize: "clamp(32px,5vw,54px)", fontWeight: 600, letterSpacing: "-1.5px", lineHeight: 1.12, margin: "0 auto 20px", maxWidth: "780px" }}>
                        El sistema de gestión gastronómica <br />que no depende de Internet
                    </h1>
                    <p style={{ fontSize: "17px", color: C.textMuted, maxWidth: "560px", margin: "0 auto 40px", lineHeight: 1.7 }}>
                        Controlá tu stock, ventas y mozos con un pago único. Sin abonos mensuales y 100% offline. MesApp Pro opera completamente en tu red local y tu negocio está siempre disponible.
                    </p>
                    <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap", marginBottom: "56px" }}>
                        <Btn dark onClick={() => scrollTo("nuestra-app")}>Ver funcionalidades</Btn>
                        <Btn onClick={() => setModal(true)}>Contactar ventas</Btn>
                    </div>
                    <div style={{ maxWidth: "860px", margin: "0 auto", borderRadius: "12px 12px 0 0", overflow: "hidden", border: `0.5px solid ${C.border}`, borderBottom: "none" }}>
                        <img src="https://images.unsplash.com/photo-1647427017067-8f33ccbae493?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Panel de gestion" style={{ width: "100%", display: "block", objectFit: "cover", height: "360px" }} />
                    </div>
                </section>

                {/* STATS */}
                <section style={{ background: C.bg, borderBottom: `0.5px solid ${C.border}`, padding: "28px 2.5rem" }}>
                    <div style={{ display: "flex", justifyContent: "center", maxWidth: "960px", margin: "0 auto" }}>
                        {[["Pago único", "Sin suscripciones"], ["Red local", "Sin Internet"], ["100% offline", "Seguí trabajando aunque se caiga el Wi-Fi"], ["Multidispositivo", "Sin limites"]].map(([v, l], i) => (
                            <div key={i} style={{ textAlign: "center", padding: "0 40px", borderRight: i < 3 ? `0.5px solid ${C.border}` : "none" }}>
                                <div style={{ fontSize: "18px", fontWeight: 600, letterSpacing: "-0.5px" }}>{v}</div>
                                <div style={{ fontSize: "12px", color: C.textMuted, marginTop: "4px" }}>{l}</div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* COMO FUNCIONA */}
                <section ref={refs["como-funciona"]} style={{ padding: "80px 2.5rem", maxWidth: "960px", margin: "0 auto" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px", alignItems: "center" }}>
                        <div style={{ borderRadius: C.radiusLg, overflow: "hidden", border: `0.5px solid ${C.border}` }}>
                            <img src="https://plus.unsplash.com/premium_photo-1666997884705-8081913f94b2?q=80&w=821&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Red local" style={{ width: "100%", display: "block", objectFit: "cover", height: "340px" }} />
                            <div style={{ background: C.bg, padding: "16px 20px", borderTop: `0.5px solid ${C.border}`, display: "flex", gap: "24px" }}>
                                {[["Terminal", "Servidor local"], ["App Móvil", "Mozos"], ["Impresoras", "Cocina"]].map(([d, s], i) => (
                                    <div key={i}><div style={{ fontSize: "13px", fontWeight: 500 }}>{d}</div><div style={{ fontSize: "11px", color: C.textMuted }}>{s}</div></div>
                                ))}
                            </div>
                        </div>
                        <div>
                            <div style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "1.2px", textTransform: "uppercase", color: C.textMuted, marginBottom: "12px" }}>Como funciona</div>
                            <h2 style={{ fontSize: "clamp(22px,3vw,30px)", fontWeight: 600, letterSpacing: "-0.8px", margin: "0 0 14px" }}>Conectividad que no depende de nadie</h2>
                            <p style={{ fontSize: "14px", color: C.textMuted, lineHeight: 1.7, margin: "0 0 24px" }}>Diseñado para entornos gastronómicos reales donde la conexión a Internet es impredecible o inexistente.</p>
                            <Accordion items={networkItems} open={openNet} setOpen={setOpenNet} />
                        </div>
                    </div>
                </section>

                {/* NUESTRA APP */}
                <section ref={refs["nuestra-app"]} style={{ background: C.bg, borderTop: `0.5px solid ${C.border}`, borderBottom: `0.5px solid ${C.border}`, padding: "80px 2.5rem" }}>
                    <div style={{ maxWidth: "960px", margin: "0 auto" }}>
                        <div style={{ marginBottom: "48px" }}>
                            <div style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "1.2px", textTransform: "uppercase", color: C.textMuted, marginBottom: "12px" }}>Nuestra App</div>
                            <h2 style={{ fontSize: "clamp(22px,3vw,30px)", fontWeight: 600, letterSpacing: "-0.8px", margin: 0 }}>Todo lo que tu operacion necesita</h2>
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: "16px", marginBottom: "24px" }}>
                            {features.map(({ img, title, desc }, i) => (
                                <div key={i} style={{ background: C.bg, border: `0.5px solid ${C.border}`, borderRadius: C.radiusLg, overflow: "hidden" }}>
                                    <img src={img} alt={title} style={{ width: "100%", display: "block", objectFit: "cover", height: "180px" }} />
                                    <div style={{ padding: "20px 20px 24px" }}>
                                        <h3 style={{ fontSize: "15px", fontWeight: 500, margin: "0 0 10px" }}>{title}</h3>
                                        <p style={{ fontSize: "13px", color: C.textMuted, lineHeight: 1.7, margin: 0 }}>{desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div style={{ background: C.bg, border: `0.5px solid ${C.border}`, borderRadius: C.radiusLg, overflow: "hidden" }}>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
                                <div style={{ padding: "36px" }}>
                                    <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: C.brand, borderRadius: "100px", padding: "5px 14px", marginBottom: "20px" }}>
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" /><circle cx="12" cy="17" r="1" /></svg>
                                        <span style={{ fontSize: "11px", fontWeight: 600, color: "white", letterSpacing: "0.6px", textTransform: "uppercase" }}>App movil</span>
                                    </div>
                                    <h3 style={{ fontSize: "22px", fontWeight: 600, letterSpacing: "-0.6px", margin: "0 0 10px" }}>MesApp Móvil</h3>
                                    <p style={{ fontSize: "14px", color: C.textMuted, lineHeight: 1.7, margin: "0 0 28px" }}>
                                        La app movil para que tus mozos tomen pedidos directamente en la mesa, desde su celular o tablet, conectada a la red local sin necesidad de Internet.
                                    </p>
                                    <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                                        {appFeatures.map(({ icon, label, detail }, i) => (
                                            <div key={i} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                                                <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: C.bgSoft, border: `0.5px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: C.text }}>{icon}</div>
                                                <div>
                                                    <div style={{ fontSize: "13px", fontWeight: 500, marginBottom: "2px" }}>{label}</div>
                                                    <div style={{ fontSize: "12px", color: C.textMuted, lineHeight: 1.6 }}>{detail}</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div style={{ position: "relative", overflow: "hidden", minHeight: "420px" }}>
                                    <img src="https://images.unsplash.com/photo-1512054502232-10a0a035d672?w=800&q=80" alt="Mozo usando app movil" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                                    <div style={{ position: "absolute", bottom: "24px", left: "24px", background: "white", borderRadius: C.radiusLg, padding: "12px 16px", border: `0.5px solid ${C.border}`, display: "flex", alignItems: "center", gap: "10px" }}>
                                        <div style={{ width: "36px", height: "36px", borderRadius: "8px", background: C.brand, display: "flex", alignItems: "center", justifyContent: "center" }}>
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" /><circle cx="12" cy="17" r="1" /></svg>
                                        </div>
                                        <div>
                                            <div style={{ fontSize: "13px", fontWeight: 600 }}>MesApp Mozos</div>
                                            <div style={{ fontSize: "11px", color: C.textMuted }}>Android & iOS</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* LICENCIA */}
                <section ref={refs["licencia"]} style={{ padding: "80px 2.5rem" }}>
                    <div style={{ maxWidth: "960px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px", alignItems: "center" }}>
                        <div>
                            <div style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "1.2px", textTransform: "uppercase", color: C.textMuted, marginBottom: "12px" }}>Modelo de negocio</div>
                            <h2 style={{ fontSize: "clamp(22px,3vw,30px)", fontWeight: 600, letterSpacing: "-0.8px", margin: "0 0 16px" }}>Pago unico.<br />Licencia vitalicia.</h2>
                            <p style={{ fontSize: "14px", color: C.textMuted, lineHeight: 1.7, marginBottom: "32px" }}>Sin cuotas mensuales, sin renovaciones anuales, sin cargos por dispositivo adicional. Pagas una vez y el sistema es tuyo para siempre.</p>
                            <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginBottom: "36px" }}>
                                {[["Sin suscripcion", "Sin pagos recurrentes de ningun tipo"], ["Sin limite de dispositivos", "Conecta tantos equipos como necesites"], ["Soporte tecnico", "Asistencia incluida en la licencia"]].map(([tit, det], i) => (
                                    <div key={i} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                                        <div style={{ width: "20px", height: "20px", borderRadius: "50%", background: C.brand, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: "1px" }}>
                                            <svg width="10" height="10" viewBox="0 0 12 10" fill="none"><polyline points="1,5 4,8 11,1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                        </div>
                                        <div>
                                            <div style={{ fontSize: "13px", fontWeight: 500 }}>{tit}</div>
                                            <div style={{ fontSize: "12px", color: C.textMuted, marginTop: "2px" }}>{det}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <Btn dark onClick={() => setModal(true)}>Consultar precio de licencia</Btn>
                        </div>
                        <div style={{ borderRadius: C.radiusLg, overflow: "hidden", border: `0.5px solid ${C.border}` }}>
                            <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80" alt="Laptop con software" style={{ width: "100%", display: "block", objectFit: "cover", height: "420px" }} />
                        </div>
                    </div>
                </section>

                {/* FAQ */}
                <section ref={refs["faq"]} style={{ background: C.bg, borderTop: `0.5px solid ${C.border}`, borderBottom: `0.5px solid ${C.border}`, padding: "80px 2.5rem" }}>
                    <div style={{ maxWidth: "960px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 2fr", gap: "64px", alignItems: "start" }}>
                        <div style={{ position: "sticky", top: "80px" }}>
                            <div style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "1.2px", textTransform: "uppercase", color: C.textMuted, marginBottom: "12px" }}>FAQ</div>
                            <h2 style={{ fontSize: "clamp(22px,3vw,30px)", fontWeight: 600, letterSpacing: "-0.8px", margin: "0 0 16px" }}>Preguntas frecuentes</h2>
                            <p style={{ fontSize: "14px", color: C.textMuted, lineHeight: 1.7, margin: "0 0 24px" }}>Si tu pregunta no esta aqui, escribinos y te respondemos a la brevedad.</p>
                            <Btn onClick={() => setModal(true)}>Hacer una consulta</Btn>
                        </div>
                        <FaqList />
                    </div>
                </section>

                {/* CTA */}
                <section style={{ background: C.brand, padding: "64px 2.5rem", textAlign: "center" }}>
                    <h2 style={{ fontSize: "clamp(22px,3.5vw,34px)", fontWeight: 600, letterSpacing: "-0.8px", color: "white", margin: "0 0 14px" }}>Listo para dar el siguiente paso?</h2>
                    <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.55)", maxWidth: "480px", margin: "0 auto 36px", lineHeight: 1.7 }}>Contactanos y te asesoramos para encontrar la mejor solucion para tu negocio.</p>
                    <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
                        <button onClick={() => setModal(true)} style={{ background: "white", color: C.brand, border: "none", borderRadius: "8px", padding: "13px 28px", fontSize: "14px", fontWeight: 600, cursor: "pointer", fontFamily: "'Inter',sans-serif" }}>Contactanos</button>
                        <button onClick={() => scrollTo("licencia")} style={{ background: "transparent", color: "rgba(255,255,255,0.8)", border: "0.5px solid rgba(255,255,255,0.25)", borderRadius: "8px", padding: "13px 28px", fontSize: "14px", cursor: "pointer", fontFamily: "'Inter',sans-serif" }}>Ver precios</button>
                    </div>
                </section>

                {/* FOOTER */}
                <footer style={{ padding: "32px 2.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px", background: C.bg, borderTop: `0.5px solid ${C.border}` }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <div style={{ width: "22px", height: "22px", background: C.brand, borderRadius: "5px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11l19-9-9 19-2-8-8-2z" /></svg>
                        </div>
                        <span style={{ fontSize: "13px", fontWeight: 500 }}>MesApp Pro</span>
                    </div>
                    <span style={{ fontSize: "12px", color: C.textMuted }}>Software de gestion gastronomica de red local</span>
                    <span style={{ fontSize: "12px", color: C.textMuted }}>2026 — Todos los derechos reservados</span>
                </footer>

            </div></>
    );
}