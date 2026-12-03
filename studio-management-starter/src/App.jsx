import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import{studio,rooms,members,trainers}
from './data/studioData.js';

function App() {
  const [count, setCount] = useState(0)

  return (
 <main className="dashboard">
  <header>
    <p>{studio.name}</p>
    <h1> Yönetim Paneli</h1>
  </header>
  <section className="stats" aria-label="Stüdyo Özeti">
    <article><strong>{rooms.length}</strong><p>Salon</p></article>
    <article><strong>{members.length}</strong><p>Üye</p></article>
    <article><strong>{trainers.length}</strong><p>Eğitmen</p></article>
  </section>
 </main>
  );
}

export default App