/* ===================================================
   Filtrarea Înregistrărilor — script.js
   Cerințe îndeplinite:
   ✅ Căutare după nume / prenume
   ✅ Căutare după poziție
   ✅ Insensibil la majuscule (case-insensitive)
   ✅ Filtru angajați cu ≥ 6 luni vechime
   ✅ Citire date din fișier (FileReader API)
   ✅ Date stocate în tablou de obiecte (tablou asociativ)
   =================================================== */

let employees = [];

const searchInput   = document.getElementById("searchInput");
const recentFilter  = document.getElementById("recentFilter");
const resultsTable  = document.getElementById("resultsTable");
const fileInput     = document.getElementById("fileInput");
const countBadge    = document.getElementById("countBadge");
const fileNameLabel = document.getElementById("fileName");

/* ---------- Ascultători de evenimente ---------- */
searchInput.addEventListener("input",  filterEmployees);
recentFilter.addEventListener("change", filterEmployees);
fileInput.addEventListener("change",   handleFileUpload);

/* ---------- Încărcare fișier (FileReader API) ---------- */
function handleFileUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    fileNameLabel.textContent = file.name;

    const reader = new FileReader();
    reader.onload = function (e) {
        const text = e.target.result;
        employees = parseCSV(text);
        filterEmployees();
    };
    reader.readAsText(file, "UTF-8");
}

/* ---------- Parsare CSV ----------
   Format așteptat pe fiecare linie:
   prenume, nume, pozitie, data_angajarii (YYYY-MM-DD)
   -------------------------------------------- */
function parseCSV(data) {
    const lines = data.trim().split("\n");

    return lines
        .filter(line => line.trim() !== "")
        .map(line => {
            const parts = line.split(",").map(item => item.trim());
            return {
                prenume:       parts[0] || "",
                nume:          parts[1] || "",
                pozitie:       parts[2] || "",
                dataAngajarii: parts[3] || ""
            };
        });
}

/* ---------- Verificare vechime ≥ 6 luni ---------- */
function isOlderThanSixMonths(dateStr) {
    const hireDate = new Date(dateStr);
    if (isNaN(hireDate)) return false;

    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    return hireDate <= sixMonthsAgo;
}

/* ---------- Calcul vechime (text descriptiv) ---------- */
function getVechime(dateStr) {
    const hireDate = new Date(dateStr);
    if (isNaN(hireDate)) return "";

    const today = new Date();
    let ani   = today.getFullYear() - hireDate.getFullYear();
    let luni  = today.getMonth()    - hireDate.getMonth();

    if (luni < 0) { ani--; luni += 12; }

    if (ani > 0) return `${ani} an${ani > 1 ? "i" : ""} ${luni > 0 ? luni + " luni" : ""}`.trim();
    if (luni > 0) return `${luni} lun${luni === 1 ? "ă" : "i"}`;
    return "< 1 lună";
}

/* ---------- Filtrare (căutare + dată) ---------- */
function filterEmployees() {
    const query      = searchInput.value.toLowerCase().trim();
    const onlyOld    = recentFilter.checked;

    const filtered = employees.filter(emp => {
        /* Căutare case-insensitive după nume complet și poziție */
        const numeComplet = `${emp.prenume} ${emp.nume}`.toLowerCase();
        const pozitie     = emp.pozitie.toLowerCase();
        const matchSearch = !query ||
                            numeComplet.includes(query) ||
                            pozitie.includes(query);

        /* Filtru vechime ≥ 6 luni */
        const matchDate   = !onlyOld || isOlderThanSixMonths(emp.dataAngajarii);

        return matchSearch && matchDate;
    });

    /* Sortare alfabetică după nume */
    filtered.sort((a, b) =>
        `${a.nume} ${a.prenume}`.localeCompare(`${b.nume} ${b.prenume}`, "ro")
    );

    displayResults(filtered);
    updateBadge(filtered.length);
}

/* ---------- Afișare rezultate ---------- */
function displayResults(list) {
    resultsTable.innerHTML = "";

    if (list.length === 0) {
        resultsTable.innerHTML = `
            <tr class="empty-state">
                <td colspan="4">
                    <div class="empty-inner">
                        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                            <circle cx="20" cy="20" r="18" stroke="#B0C4DE" stroke-width="1.5"/>
                            <path d="M14 20h12" stroke="#B0C4DE" stroke-width="1.5" stroke-linecap="round"/>
                        </svg>
                        <p>Nicio înregistrare găsită pentru criteriile selectate.</p>
                    </div>
                </td>
            </tr>`;
        return;
    }

    list.forEach(emp => {
        /* Inițiale pentru avatar */
        const initiale = `${emp.prenume.charAt(0)}${emp.nume.charAt(0)}`.toUpperCase();

        /* Badge vechime */
        const vechi    = isOlderThanSixMonths(emp.dataAngajarii);
        const vechime  = getVechime(emp.dataAngajarii);
        const badge    = `<span class="${vechi ? "badge-old" : "badge-new"}">${vechime}</span>`;

        /* Formatare dată angajare */
        const dataFmt  = formatData(emp.dataAngajarii);

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>
                <div class="name-cell">
                    <span class="avatar">${initiale}</span>
                    ${emp.prenume} ${emp.nume}
                </div>
            </td>
            <td>${emp.pozitie}</td>
            <td>${dataFmt}</td>
            <td>${badge}</td>
        `;
        resultsTable.appendChild(row);
    });
}

/* ---------- Formatare dată (YYYY-MM-DD → ZZ.LL.AAAA) ---------- */
function formatData(dateStr) {
    const d = new Date(dateStr);
    if (isNaN(d)) return dateStr;
    return d.toLocaleDateString("ro-RO", { day: "2-digit", month: "2-digit", year: "numeric" });
}

/* ---------- Actualizare badge număr înregistrări ---------- */
function updateBadge(count) {
    countBadge.textContent =
        count === 0  ? "0 înregistrări"  :
        count === 1  ? "1 înregistrare"  :
                       `${count} înregistrări`;
}