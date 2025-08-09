import React, { useState } from "react";
import { format, addDays, isBefore, isEqual } from "date-fns";

const pizzaMenu = [
  { id: 1, name: "Margherita", description: "San Marzano, Fior di Latte, bazylia", price: 26 },
  { id: 2, name: "Marinara", description: "San Marzano, czosnek, oregano", price: 22 },
  { id: 3, name: "Prosciutto", description: "Szynka parmeńska, rukola, ser", price: 39 },
  { id: 4, name: "Vegetariana", description: "Warzywa sezonowe, sery", price: 31 },
];

const App = () => {
  const [selectedPizzas, setSelectedPizzas] = useState([]);
  const [reservedDate, setReservedDate] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  const togglePizza = (pizza) => {
    if (selectedPizzas.find(p => p.id === pizza.id)) {
      setSelectedPizzas(selectedPizzas.filter(p => p.id !== pizza.id));
    } else {
      setSelectedPizzas([...selectedPizzas, pizza]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !phone || !reservedDate || selectedPizzas.length === 0) {
      alert("Proszę uzupełnić wszystkie pola i wybrać przynajmniej jedną pizzę.");
      return;
    }
    // Prosty symulator akcji zamówienia
    setOrderConfirmed(true);
  };

  // Generowanie dostępnych dat rezerwacji: dziś + 14 dni
  const today = new Date();
  const maxDate = addDays(today, 14);
  const availableDates = [];
  for(let i=0; i<=14; i++) {
    const d = addDays(today, i);
    availableDates.push(d);
  }

  return (
    <div className="container">
      <header>
        <div className="logo">Sqrczybykus</div>
        <nav>
          <a href="#menu">Menu</a>
          <a href="#reservation">Rezerwacja</a>
          <a href="#opinie">Opinie</a>
          <a href="#kontakt">Kontakt</a>
        </nav>
      </header>

      <section id="hero">
        <h1>Sqrczybykus - Najlepsza pizza neapolitańska w Żarach</h1>
        <p>Ciemny motyw, szybka realizacja, numer telefonu: 997112998</p>
        <button onClick={() => window.scrollTo({top: document.getElementById('menu').offsetTop, behavior: 'smooth'})}>Zobacz menu</button>
      </section>

      <section id="menu">
        <h2>Menu</h2>
        {pizzaMenu.map(pizza => (
          <div key={pizza.id} className="card">
            <h3>{pizza.name} - {pizza.price} zł</h3>
            <p>{pizza.description}</p>
            <button onClick={() => togglePizza(pizza)}>
              {selectedPizzas.find(p => p.id === pizza.id) ? "Usuń z zamówienia" : "Dodaj do zamówienia"}
            </button>
          </div>
        ))}
      </section>

      <section id="reservation">
        <h2>Rezerwacja i Zamówienie Online</h2>
        {orderConfirmed ? (
          <div className="card" style={{backgroundColor: "green", color: "white", padding: '20px'}}>
            <h3>Dziękujemy za zamówienie, {name}!</h3>
            <p>Twoja rezerwacja na {format(new Date(reservedDate), "dd.MM.yyyy")} została przyjęta.</p>
            <p>Wybrane pizze:</p>
            <ul>
              {selectedPizzas.map(p => <li key={p.id}>{p.name} - {p.price} zł</li>)}
            </ul>
            <button onClick={() => window.location.reload()}>Zrób nowe zamówienie</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="card">
            <label htmlFor="name">Imię i nazwisko:</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              required
              placeholder="Twoje imię"
            />

            <label htmlFor="phone">Telefon:</label>
            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              required
              placeholder="np. 997112998"
            />

            <label htmlFor="reservedDate">Data rezerwacji / odbioru:</label>
            <select
              id="reservedDate"
              value={reservedDate}
              onChange={e => setReservedDate(e.target.value)}
              required
            >
              <option value="">Wybierz datę</option>
              {availableDates.map(d => (
                <option key={d.toISOString()} value={d.toISOString()}>
                  {format(d, "dd.MM.yyyy")}
                </option>
              ))}
            </select>

            <label>Wybrane pizze:</label>
            <ul>
              {selectedPizzas.length > 0 ? selectedPizzas.map(p => <li key={p.id}>{p.name} - {p.price} zł</li>) : <li>Brak wybranych</li>}
            </ul>

            <button type="submit">Potwierdź zamówienie</button>
          </form>
        )}
      </section>

      <section id="opinie">
        <h2>Opinie klientów</h2>
        <div className="card">
          <blockquote>„Świetna pizza, wspaniała atmosfera!”</blockquote>
          <p>— Kasia</p>
        </div>
        <div className="card">
          <blockquote>„Szybka dostawa i wyśmienity smak.”</blockquote>
          <p>— Michał</p>
        </div>
      </section>

      <footer id="kontakt">
        <p>Sqrczybykus &copy; 2025 | ul. Przykładowa, Żary | Tel: 997112998 | email: pizza@sqrczybykus.pl</p>
      </footer>
    </div>
  );
};

export default App;
