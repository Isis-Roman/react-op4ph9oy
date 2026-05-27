import React, { useMemo, useState } from "react";

const menu = [
  { id: 1, name: "Rosa Imperial", type: "Cóctel", price: 14, icon: "🌹", desc: "Frutos rojos, pétalos de rosa y espuma dorada." },
  { id: 2, name: "Golden Mirage", type: "Cóctel", price: 16, icon: "✨", desc: "Champagne, maracuyá y brillo comestible." },
  { id: 3, name: "Midnight Velvet", type: "Cóctel", price: 15, icon: "🖤", desc: "Whisky ahumado, vainilla negra y cereza." },
  { id: 4, name: "Royal Midnight Burger", type: "Comida", price: 22, icon: "🍔", desc: "Burger gourmet con pan negro y queso ahumado." },
  { id: 5, name: "Velvet Truffle Pasta", type: "Comida", price: 24, icon: "🍝", desc: "Pasta cremosa con trufa negra." },
  { id: 6, name: "Black Gold", type: "Postre", price: 12, icon: "🍫", desc: "Chocolate oscuro con helado dorado." },
];

const zones = ["Mesa Ruleta 3", "Sala VIP", "Sports Lounge", "Lounge Rosa", "Spa & Relax", "Atrio Central"];
const memberships = ["Pase Diario", "Rosa", "Dorada", "Imperial", "Leyenda"];

export default function App() {
  const [screen, setScreen] = useState("inicio");
  const [cart, setCart] = useState([]);
  const [zone, setZone] = useState("Mesa Ruleta 3");
  const [sent, setSent] = useState(false);
  const [membership, setMembership] = useState("Dorada");

  const total = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.qty, 0), [cart]);
  const count = useMemo(() => cart.reduce((sum, item) => sum + item.qty, 0), [cart]);

  function addItem(product) {
    setSent(false);
    setCart((prev) => {
      const found = prev.find((item) => item.id === product.id);
      if (found) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  }

  function removeItem(id) {
    setCart((prev) =>
      prev.flatMap((item) => {
        if (item.id !== id) return [item];
        if (item.qty === 1) return [];
        return [{ ...item, qty: item.qty - 1 }];
      })
    );
  }

  function sendOrder() {
    if (cart.length === 0) return;
    setSent(true);
  }

  return (
    <div className="min-h-screen bg-[#050505] text-[#f8ead6] font-serif">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top,rgba(177,69,99,0.30),transparent_28%),radial-gradient(circle_at_bottom,rgba(212,175,55,0.16),transparent_30%)]" />

      <div className="relative max-w-md mx-auto min-h-screen border-x border-[#d4af37]/20 bg-[#050505]/95 shadow-2xl">
        <header className="sticky top-0 z-20 bg-[#050505]/90 backdrop-blur-xl border-b border-[#d4af37]/20 p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.45em] text-[#b14563]">Casino App</p>
              <h1 className="text-3xl text-[#d4af37] tracking-[0.15em] drop-shadow-[0_0_18px_rgba(212,175,55,0.45)]">
                🌹 La Rosa Dorada
              </h1>
            </div>

            <button onClick={() => setScreen("pedido")} className="relative rounded-full border border-[#d4af37]/40 p-3 bg-[#120508]">
              🛍️
              {count > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#b14563] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {count}
                </span>
              )}
            </button>
          </div>
        </header>

        <main className="p-5 pb-28 space-y-5">
          {screen === "inicio" && <Inicio setScreen={setScreen} membership={membership} setMembership={setMembership} />}
          {screen === "menu" && <Menu addItem={addItem} cart={cart} removeItem={removeItem} />}
          {screen === "pedido" && <Pedido cart={cart} removeItem={removeItem} addItem={addItem} total={total} zone={zone} setZone={setZone} sendOrder={sendOrder} sent={sent} />}
          {screen === "reservas" && <Reservas />}
          {screen === "perfil" && <Perfil />}
          {screen === "vestimenta" && <Vestimenta />}
        </main>

        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 max-w-md w-full bg-[#050505]/95 border-t border-[#d4af37]/20 grid grid-cols-5 p-2">
          <Nav icon="🏠" label="Inicio" active={screen === "inicio"} onClick={() => setScreen("inicio")} />
          <Nav icon="🍽️" label="Menú" active={screen === "menu"} onClick={() => setScreen("menu")} />
          <Nav icon="🛍️" label="Pedido" active={screen === "pedido"} onClick={() => setScreen("pedido")} />
          <Nav icon="📅" label="Reservas" active={screen === "reservas"} onClick={() => setScreen("reservas")} />
          <Nav icon="👤" label="Perfil" active={screen === "perfil"} onClick={() => setScreen("perfil")} />
        </nav>
      </div>
    </div>
  );
}

function Card({ children }) {
  return (
    <div className="rounded-[30px] border border-[#d4af37]/25 bg-gradient-to-b from-[#1b090d] via-[#120508] to-[#050505] p-5 shadow-[0_0_30px_rgba(212,175,55,0.08)]">
      {children}
    </div>
  );
}

function GoldButton({ children, onClick }) {
  return (
    <button onClick={onClick} className="w-full rounded-2xl bg-gradient-to-r from-[#8f6820] via-[#d4af37] to-[#f1d38a] text-black py-3 font-bold shadow-[0_0_22px_rgba(212,175,55,0.28)] hover:scale-[1.02] transition-all duration-300">
      {children}
    </button>
  );
}

function Nav({ icon, label, active, onClick }) {
  return (
    <button onClick={onClick} className={`py-2 rounded-2xl flex flex-col items-center gap-1 text-[10px] ${active ? "text-[#d4af37] bg-[#d4af37]/10" : "text-[#f8ead6]/45"}`}>
      <span>{icon}</span>
      {label}
    </button>
  );
}

function Inicio({ setScreen, membership, setMembership }) {
  return (
    <>
      <Card>
        <div className="text-center">
          <div className="text-4xl mb-3">✨</div>
          <h2 className="text-3xl text-[#d4af37] mb-2">Experiencia interactiva</h2>
          <p className="text-sm text-[#f8ead6]/75 leading-relaxed">
            Controla reservas, pedidos, vestimenta, spa, música y atención desde la app.
          </p>
        </div>
        <div className="mt-5">
          <GoldButton onClick={() => setScreen("menu")}>Pedir comida o bebida</GoldButton>
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-3">
        {[
          ["🍸", "Cócteles", "Pedido a mesa", "menu"],
          ["👗", "Vestimenta", "Ver diseños y precios", "vestimenta"],
          ["🛡️", "Seguridad", "Ambiente seguro", "perfil"],
          ["📅", "Reservas", "Zonas VIP", "reservas"],
        ].map(([icon, title, text, target]) => (
          <button key={title} onClick={() => setScreen(target)} className="rounded-3xl border border-[#d4af37]/20 bg-[#120508] hover:bg-[#1b090d] transition-all duration-300 p-4 text-left">
            <div className="text-2xl mb-3">{icon}</div>
            <p className="font-bold">{title}</p>
            <p className="text-xs text-[#f8ead6]/55">{text}</p>
          </button>
        ))}
      </div>

      <Card>
        <h3 className="text-xl text-[#d4af37] mb-3">Membresía</h3>
        <div className="grid grid-cols-2 gap-2">
          {memberships.map((m) => (
            <button key={m} onClick={() => setMembership(m)} className={`rounded-2xl p-3 border transition-all duration-300 ${membership === m ? "border-[#d4af37] bg-[#d4af37]/15 text-[#d4af37]" : "border-[#d4af37]/20 bg-[#120508] hover:bg-[#1b090d]"}`}>
              {m}
            </button>
          ))}
        </div>
      </Card>
    </>
  );
}

function Menu({ addItem, cart, removeItem }) {
  return (
    <section className="space-y-4">
      <h2 className="text-3xl text-[#d4af37]">Menú interactivo</h2>
      <p className="text-sm text-[#f8ead6]/65">Agrega productos y envía el pedido directamente a cocina/bar.</p>

      {menu.map((item) => {
        const inCart = cart.find((x) => x.id === item.id);
        return (
          <Card key={item.id}>
            <div className="flex gap-4 items-center">
              <div className="h-16 w-16 rounded-2xl bg-[#d4af37]/10 border border-[#d4af37]/25 flex items-center justify-center text-3xl">
                {item.icon}
              </div>

              <div className="flex-1">
                <p className="text-[#d4af37] font-bold">{item.name}</p>
                <p className="text-xs text-[#b14563] uppercase tracking-widest">{item.type}</p>
                <p className="text-xs text-[#f8ead6]/60 mt-1">{item.desc}</p>
                <p className="mt-2 font-bold">{item.price}€</p>
              </div>

              {inCart ? (
                <div className="flex items-center gap-2">
                  <button onClick={() => removeItem(item.id)} className="p-2 rounded-full border border-[#d4af37]/30">−</button>
                  <span>{inCart.qty}</span>
                  <button onClick={() => addItem(item)} className="p-2 rounded-full border border-[#d4af37]/30">+</button>
                </div>
              ) : (
                <button onClick={() => addItem(item)} className="p-3 rounded-full bg-[#d4af37] text-black">
                  +
                </button>
              )}
            </div>
          </Card>
        );
      })}
    </section>
  );
}

function Pedido({ cart, removeItem, addItem, total, zone, setZone, sendOrder, sent }) {
  return (
    <section className="space-y-4">
      <h2 className="text-3xl text-[#d4af37]">Tu pedido</h2>

      <Card>
        <p className="text-sm text-[#f8ead6]/70 mb-2">📍 ¿Dónde lo entregamos?</p>
        <select value={zone} onChange={(e) => setZone(e.target.value)} className="w-full bg-[#120508] border border-[#d4af37]/30 rounded-2xl p-3 text-[#d4af37] focus:outline-none focus:border-[#f1d38a]">
          {zones.map((z) => <option key={z}>{z}</option>)}
        </select>
      </Card>

      {cart.length === 0 ? (
        <Card>
          <p>Tu carrito está vacío. Ve al menú y añade algo digno de una noche peligrosa pero elegante.</p>
        </Card>
      ) : (
        cart.map((item) => (
          <Card key={item.id}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[#d4af37] font-bold">{item.icon} {item.name}</p>
                <p className="text-sm text-[#f8ead6]/60">{item.qty} × {item.price}€</p>
              </div>

              <div className="flex gap-2">
                <button onClick={() => removeItem(item.id)} className="p-2 rounded-full border border-[#d4af37]/30">−</button>
                <button onClick={() => addItem(item)} className="p-2 rounded-full border border-[#d4af37]/30">+</button>
              </div>
            </div>
          </Card>
        ))
      )}

      <Card>
        <div className="flex justify-between text-xl mb-4">
          <span>Total</span>
          <span className="text-[#d4af37]">{total}€</span>
        </div>

        <GoldButton onClick={sendOrder}>📨 Enviar a cocina/bar</GoldButton>

        {sent && (
          <p className="mt-4 text-[#d4af37]">
            ✅ Pedido enviado. Llegará a {zone} en unos minutos.
          </p>
        )}
      </Card>
    </section>
  );
}

function Reservas() {
  const [selected, setSelected] = useState("Lounge Rosa");
  const options = ["Lounge Rosa", "Sala VIP", "Spa & Sauna", "Mesa de Ruleta", "Sports Lounge", "Vestimenta a medida"];

  return (
    <section className="space-y-4">
      <h2 className="text-3xl text-[#d4af37]">Reservas</h2>

      {options.map((o) => (
        <button key={o} onClick={() => setSelected(o)} className={`w-full rounded-3xl p-5 border text-left transition-all duration-300 ${selected === o ? "border-[#d4af37] bg-[#d4af37]/15" : "border-[#d4af37]/20 bg-[#120508] hover:bg-[#1b090d]"}`}>
          📅 {o}
        </button>
      ))}

      <Card>
        <p>Reserva seleccionada: <span className="text-[#d4af37]">{selected}</span></p>
      </Card>
    </section>
  );
}

function Perfil() {
  return (
    <section className="space-y-4">
      <Card>
        <div className="text-center">
          <div className="text-4xl mb-3">👤</div>
          <h2 className="text-3xl text-[#d4af37]">Invitado Dorado</h2>
          <p className="text-sm text-[#f8ead6]/65">Preferencias sensoriales y experiencia personalizada.</p>
        </div>
      </Card>

      {[
        "Aroma: rosa oscura, sándalo y vainilla",
        "Música: jazz lounge y deep house elegante",
        "Vestimenta: rojo vino, dorado y negro",
        "Seguridad: acompañante de experiencia disponible",
      ].map((x) => (
        <Card key={x}>🔔 {x}</Card>
      ))}
    </section>
  );
}

function Vestimenta() {
  const designs = [
    {
      name: "Traje Noir Dorado",
      type: "Caballero",
      price: "Alquiler: 45€ / noche",
      tailor: "Ajuste de sastre: +25€",
      laundry: "Lavandería premium: +15€",
      desc: "Traje negro cálido con detalles dorados, ideal para sala VIP."
    },
    {
      name: "Vestido Rosa Imperial",
      type: "Dama",
      price: "Alquiler: 55€ / noche",
      tailor: "Ajuste de sastre: +30€",
      laundry: "Lavandería premium: +18€",
      desc: "Vestido rojo-rosa elegante con acabado satinado y detalles dorados."
    },
    {
      name: "Smoking La Rosa Dorada",
      type: "Caballero",
      price: "Alquiler: 70€ / noche",
      tailor: "Ajuste de sastre: +35€",
      laundry: "Lavandería premium: +20€",
      desc: "Smoking premium para eventos, cenas privadas y membresía Imperial."
    },
    {
      name: "Vestido Golden Velvet",
      type: "Dama",
      price: "Alquiler: 80€ / noche",
      tailor: "Ajuste de sastre: +40€",
      laundry: "Lavandería premium: +22€",
      desc: "Vestido de terciopelo rojo vino con brillo dorado sutil."
    },
  ];

  return (
    <section className="space-y-4">
      <h2 className="text-3xl text-[#d4af37]">Vestimenta premium</h2>
      <p className="text-sm text-[#f8ead6]/65">
        Diseños inspirados en La Rosa Dorada: negro cálido, rojo-rosa y dorado elegante.
      </p>

      {designs.map((item) => (
        <Card key={item.name}>
          <div className="flex gap-4">
            <div className="h-20 w-20 rounded-2xl bg-[#d4af37]/10 border border-[#d4af37]/25 flex items-center justify-center text-3xl">
              👗
            </div>

            <div className="flex-1">
              <p className="text-[#d4af37] font-bold">{item.name}</p>
              <p className="text-xs text-[#b14563] uppercase tracking-widest">{item.type}</p>
              <p className="text-xs text-[#f8ead6]/60 mt-1">{item.desc}</p>

              <div className="mt-3 text-sm space-y-1">
                <p>{item.price}</p>
                <p>✂️ {item.tailor}</p>
                <p>🧺 {item.laundry}</p>
              </div>

              <button className="mt-4 w-full rounded-2xl border border-[#d4af37]/30 bg-[#120508] text-[#d4af37] py-2 hover:bg-[#1b090d] transition-all duration-300">
                👁️ Ver diseño
              </button>
            </div>
          </div>
        </Card>
      ))}
    </section>
  );
}