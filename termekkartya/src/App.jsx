import './App.css'
import TermekKartya from './components/TermekKartya.jsx';
import Kategori from './components/Kategori.jsx';
import round from './components/round.js';

function App() {

  const TERMEKEK = [
  {
    id: 1,
    nev: "Logitech G102 Gamer Egér",
    kategoria: "Periféria",
    ar: 7990, // 20% kedvezménnyel 6390 Ft (ez lesz a legolcsóbb akciós árral!)
    akcio: 20,
    keszlet: 12,
    ertekeles: 4.5, // 5 csillag (kerekítve)
  },
  {
    id: 2,
    nev: "ASUS TUF 24\" IPS Monitor",
    kategoria: "Monitor",
    ar: 54990,
    akcio: 15,
    keszlet: 3, // Narancs: Utolsó 3 darab!
    ertekeles: 3.9, // 4 csillag (kerekítve)
  },
  {
    id: 3,
    nev: "Kingston Fury 16GB DDR4 RAM",
    kategoria: "Komponens",
    ar: 18990,
    akcio: 0,
    keszlet: 0, // Piros: Elfogyott + halvány kártya + tiltott gomb
    ertekeles: 4.8,
  },
  {
    id: 4,
    nev: "HyperX Alloy Mechanikus Billentyűzet",
    kategoria: "Periféria",
    ar: 24990,
    akcio: 10,
    keszlet: 7,
    ertekeles: 4.2,
  },
  {
    id: 5,
    nev: "Samsung Odyssey G5 27\" Monitor",
    kategoria: "Monitor",
    ar: 89990,
    akcio: 0,
    keszlet: 0, // Piros: Elfogyott
    ertekeles: 4.6,
  },
  {
    id: 6,
    nev: "AMD Ryzen 5 5600 Processzor",
    kategoria: "Komponens",
    ar: 45990,
    akcio: 10,
    keszlet: 2, // Narancs: Utolsó 2 darab!
    ertekeles: 4.9,
  },
  {
    id: 7,
    nev: "SteelSeries QcK Egérpad",
    kategoria: "Periféria",
    ar: 6990, // Akció nélkül olcsóbb lenne az 1-esnél, így teszteli az akciós ár szerinti minimumkeresést
    akcio: 0,
    keszlet: 15,
    ertekeles: 3.4,
  },
  {
    id: 8,
    nev: "Samsung 980 1TB NVMe SSD",
    kategoria: "Komponens",
    ar: 32990,
    akcio: 0,
    keszlet: 9,
    ertekeles: 4.7,
  },];

  const osszesDb = TERMEKEK.length;
  const akciosDb = TERMEKEK.filter((t) => t.akcio > 0).length;
  const elfogyottDb = TERMEKEK.filter((t) => t.keszlet === 0).length;

  const legolcsobb = TERMEKEK.reduce((min, akt) => {
    const minAr = round(min.ar, min.akcio);
    const aktAr = round(akt.ar, akt.akcio);
    return aktAr < minAr ? akt : min;
  });


  const kategoriak = [...new Set(TERMEKEK.map((t) => t.kategoria))].sort((a, b) =>
  a.localeCompare(b, "hu")
  );

  return (
    <>
      <p>összestermek:{osszesDb} akciostermek:{akciosDb} elfogyotttermek:{elfogyottDb}</p>
      <p>legolcsobbtermek: {legolcsobb.nev} {legolcsobb.ar} FT</p>
      {kategoriak.map((kat) => {
      const kategoriaTermekek = TERMEKEK.filter((t) => t.kategoria === kat);

        return (
        <Kategori key={kat} nev={kat} db={kategoriaTermekek.length}>
          {kategoriaTermekek.map((t) => (
            <TermekKartya key={t.id} {...t} />
          ))}
        </Kategori>
        );
        })}
    </>
  )
}

export default App
