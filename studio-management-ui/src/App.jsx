import StatCard from './components/StatCard.jsx';
import Toolbar from './components/Toolbar.jsx';
import AppFooter from './components/AppFooter.jsx';
import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { studio, rooms, members, trainers,sessions }
  from './data/studioData.js';
import ScheduleTable from './components/ScheduleTable.jsx';

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="dashboard">
      <Toolbar />
      <section className="stats" aria-label="Stüdyo Özeti">
        <StatCard label="Salon" value={rooms.length} />
        <StatCard label="Eğitmen" value={trainers.length} />
        <StatCard label="Üye" value={members.length} />
      </section>
      <section className="schedule" id="program">
        <h2>Bugünün Ders Programı</h2>
        <ScheduleTable rows={sessions} />
      </section>
      <AppFooter />
    </main>
  );
}

export default App
// kodun iki parçasını ayrı yerlere ekliyoruz. yorum satırları konumunu tarif eder 
//jsx içine bu satırları kopyalamaya gerek yok 
//App.jsx içinde kapanan ana tag farklıysa footerı,mecvut ana kapsayıcının sonuna kopyalayabiliriz.
//ikinci bir app footer satırı yazarsak ikinci görünür. ek dosyada tanımlanması yalnız bir kez görüneceği anlamına gelmez 
//deneme için iki kez kullanıp metni tek dosyadan değiştirebilir. ardından ikinci kullanımını silebiliriz.


