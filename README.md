# Filtrare_inregistrari_web
# Registru Angajați — Filtrarea Înregistrărilor

Aplicație web simplă, front-end, pentru încărcarea unei liste de angajați dintr-un fișier CSV/TXT și filtrarea/căutarea acestora direct în browser.

## Funcționalități

- **Încărcare fișier** — citește date dintr-un fișier `.csv` sau `.txt` folosind FileReader API (fără server/backend).
- **Căutare** după nume, prenume sau poziție, insensibilă la majuscule/minuscule.
- **Filtru vechime** — afișează doar angajații cu cel puțin 6 luni vechime în companie.
- **Badge vechime** — calculează și afișează vechimea fiecărui angajat (ani/luni) direct în tabel.
- **Contor înregistrări** — afișează numărul de rezultate găsite, actualizat în timp real.
- **Sortare alfabetică** automată a rezultatelor după nume.
- **Interfață responsivă**, fără dependențe externe (HTML, CSS și JavaScript vanilla).

## Structura proiectului

```
├── index.html      # Structura paginii (formular căutare, upload, tabel rezultate)
├── style.css        # Stilizare interfață
└── script.js         # Logica de citire, parsare, filtrare și afișare a datelor
```

## Format fișier CSV așteptat

Fiecare linie din fișier trebuie să conțină, separate prin virgulă:

```
prenume, nume, pozitie, data_angajarii
```

Exemplu:

```
Ana, Popescu, Contabil, 2022-03-15
Ion, Ionescu, Dezvoltator, 2025-11-01
Maria, Georgescu, Manager HR, 2020-06-10
```

> Formatul datei trebuie să fie `YYYY-MM-DD` pentru a fi interpretat corect.

## Cum se folosește

1. Deschide fișierul `index.html` într-un browser modern (Chrome, Firefox, Edge etc.).
2. Apasă butonul **„Încarcă fișier CSV / TXT”** și selectează fișierul cu angajați.
3. Datele vor apărea automat în tabel.
4. Folosește câmpul de căutare pentru a filtra după nume, prenume sau poziție.
5. Bifează opțiunea **„Angajați cu cel puțin 6 luni vechime”** pentru a afișa doar angajații mai vechi de 6 luni.

## Tehnologii folosite

- HTML5
- CSS3 (fără framework-uri)
- JavaScript (ES6+), fără librării externe
- FileReader API pentru citirea fișierelor local, direct în browser

## Note

- Nu este necesar un server — proiectul rulează complet în browser (client-side).
- Datele nu sunt salvate/persistate; la reîncărcarea paginii, fișierul trebuie încărcat din nou.
- Comparațiile de nume la sortare folosesc `localeCompare` cu setarea de limbă `ro` pentru diacritice corecte.

## Posibile îmbunătățiri viitoare

- Export al rezultatelor filtrate în CSV.
- Validare mai strictă a formatului fișierului la încărcare, cu mesaje de eroare.
- Suport pentru mai multe formate de dată la parsare.
- Paginare pentru liste mari de angajați.
