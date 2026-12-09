import { useState } from "react";
import Header from "./components/Header";
import { FavoritesProvider } from "./context/FavoritesContext";
import {EndMyLifeNow} from "./components/IWillThrowMyselfOffTheNearestCliff";
import { courses } from "./data";

export default function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Kõik");
  const [showFavorites, setShowFavorites] = useState(false);

  const visibleCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "Kõik" || course.category === category;
    return matchesSearch && matchesCategory;
  });

  return <div className="app">
    <FavoritesProvider>
      <Header />
      <main className="main">
        <section className="intro">
          <p className="eyebrow">ÕPIKESKUSE KOOLITUSED</p>
          <h1>Leia endale sobiv koolitus</h1>
          <p>Otsi kursusi, filtreeri kategooria järgi ja lisa huvipakkuvad lemmikutesse.</p>
        </section>
        <section className="controls">
          <input type="search" placeholder="Otsi kursuse nime järgi..." value={search}
            onChange={event => setSearch(event.target.value)} />
          <select value={category} onChange={event => setCategory(event.target.value)}>
            <option>Kõik</option><option>Programmeerimine</option><option>Andmeanalüüs</option><option>Veebiarendus</option>
          </select>
          <button className={showFavorites ? "filter-button selected" : "filter-button"}
            onClick={() => setShowFavorites(!showFavorites)}>
            {showFavorites ? "Kõik kursused" : "Ainult lemmikud"}
          </button>
        </section>
        <EndMyLifeNow visibleCourses={visibleCourses} showFavorites={showFavorites} />
      </main>
      <footer className="footer">ÕPIKESKUS · Koolituste kataloogi õppematerjal</footer>
    </FavoritesProvider>
  </div>;
}