
const landFilter = document.getElementById("landFilter");
const unternehmenFilter = document.getElementById("unternehmenFilter");
const sortierung = document.getElementById("sortierung");
const tabelle = document.querySelector("tbody");
const schreibrichtung = document.getElementById("schreibrichtung");

// Tabelle filtern
function filtern() {
    const land = landFilter.value.toLowerCase();
    const unternehmen = unternehmenFilter.value.toLowerCase();
    const zeilen = tabelle.querySelectorAll("tr");

    for (let i = 0; i < zeilen.length; i++) {
        const landText = zeilen[i].cells[0].textContent.toLowerCase();
        const firmaText = zeilen[i].cells[1].textContent.toLowerCase();

        if (landText.includes(land) && firmaText.includes(unternehmen)) {
            zeilen[i].style.display = "";
        } else {
            zeilen[i].style.display = "none";
        }
    }
}

// Tabelle sortieren
function sortieren() {
    const zeilen = Array.from(tabelle.querySelectorAll("tr"));
    let spalte = 0;

    if (sortierung.value === "unternehmen") {
        spalte = 1;
    } else if (sortierung.value !== "land") {
        return;
    }

    zeilen.sort(function(a, b) {
        return a.cells[spalte].textContent.localeCompare(b.cells[spalte].textContent);
    });

    for (let i = 0; i < zeilen.length; i++) {
        tabelle.appendChild(zeilen[i]);
    }
}

// Schreibrichtung ändern
function richtungAendern() {
    document.documentElement.dir = schreibrichtung.value;
}

landFilter.addEventListener("input", filtern);
unternehmenFilter.addEventListener("input", filtern);
sortierung.addEventListener("change", sortieren);
schreibrichtung.addEventListener("change", richtungAendern);
const sprache = navigator.language.split("-")[0];

if (sprache === "ar" || sprache === "he" ||
    sprache === "fa" || sprache === "ur") {
    schreibrichtung.value = "rtl";
    richtungAendern();
}