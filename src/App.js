import React from 'react';
import './App.css';
import BoutonAlerte from './BoutonAlerte';

function App() {
  const evenements = [
    {
      id: 1,
      titre: "Conférence Informatique",
      date: "15 Décembre 2026",
      lieu: "EST Laâyoune",
      description: "Découvrez les nouvelles technologies et le monde du développement."
    },
    {
      id: 2,
      titre: "Atelier de Programmation",
      date: "20 Décembre 2026",
      lieu: "Salle informatique",
      description: "Participez à un atelier pratique pour améliorer vos compétences."
    },
    {
      id: 3,
      titre: "Journée Étudiante",
      date: "25 Décembre 2026",
      lieu: "EST Laâyoune",
      description: "Une journée spéciale de partage, de créativité et de rencontres."
    }
  ];

  return (
    <div className="app">
      <header className="header">
        <div className="logo">Event<span>ia</span></div>
        <nav>
          <a href="#accueil">Accueil</a>
          <a href="#evenements">Événements</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero" id="accueil">
        <div className="hero-content">
          <p className="subtitle">BIENVENUE SUR EVENTIA</p>
          <h1>Découvrez et participez à nos événements</h1>
          <p>
            Retrouvez les événements qui vous intéressent et
            ne manquez aucune occasion de découvrir de nouvelles expériences.
          </p>
          <a href="#evenements" className="main-button">
            Découvrir les événements
          </a>
        </div>
      </section>

      <section className="events-section" id="evenements">
        <p className="subtitle">NOTRE PROGRAMME</p>
        <h2>Événements à venir</h2>

        <div className="events-container">
          {evenements.map((event) => (
            <div className="event-card" key={event.id}>
              <div className="event-icon">✦</div>
              <h3>{event.titre}</h3>
              <p>{event.description}</p>
              <div className="event-info">
                <span>📅 {event.date}</span>
                <span>📍 {event.lieu}</span>
              </div>
              <BoutonAlerte />
            </div>
          ))}
        </div>
      </section>

      <footer id="contact">
        <h3>Eventia</h3>
        <p>Organisons ensemble de belles expériences.</p>
        <p>© 2026 Eventia - Tous droits réservés.</p>
      </footer>
    </div>
  );
}

export default App;