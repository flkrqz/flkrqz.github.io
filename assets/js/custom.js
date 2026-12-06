const forma = document.getElementById("ld11-form");
const laukai = forma.querySelectorAll("input");
const siusti = document.getElementById("ld11-send");
const isvalyti = document.getElementById("ld11-clear");
const telefonas = document.getElementById("telefonas");


function patikrintiLauka(laukas) {

    const verte = laukas.value.trim();

    if (verte === "") {
        return "Šis laukas yra privalomas.";
    }

    if (laukas.id === "vardas" ||
        laukas.id === "pavarde") {

        const raides = /^\p{L}+$/u;

        if (!raides.test(verte.normalize("NFC"))) {
            return "Galima įvesti tik raides.";
        }
    }

    if (laukas.id === "pastas") {

        const pastoFormatas =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!pastoFormatas.test(verte) ||
            laukas.validity.typeMismatch) {
            return "Neteisingas el. pašto adresas.";
        }
    }

    if (laukas.id === "telefonas") {

        const telefonoFormatas =
            /^\+370 6\d{2} \d{5}$/;

        if (!telefonoFormatas.test(verte)) {
            return "Įveskite numerį +370 6xx xxxxx formatu.";
        }
    }

    if (laukas.type === "number") {

        const skaicius = Number(verte);

        if (!Number.isInteger(skaicius) ||
            skaicius < 1 || skaicius > 10) {
            return "Įvertinimas turi būti nuo 1 iki 10.";
        }
    }

    return "";
}


function rodytiKlaida(laukas) {

    const klaida = patikrintiLauka(laukas);

    const tekstas = document.getElementById(
        laukas.id + "-error"
    );

    tekstas.textContent = klaida;

    laukas.classList.toggle(
        "ld11-invalid", klaida !== ""
    );

    laukas.setAttribute(
        "aria-invalid", klaida !== ""
    );
}


function tikrintiForma() {

    const teisinga = Array.from(laukai).every(
        laukas => patikrintiLauka(laukas) === ""
    );

    siusti.disabled = !teisinga;
}


telefonas.addEventListener("beforeinput", function(e) {

    if (e.inputType === "insertText" &&
        e.data && !/^\d+$/.test(e.data)) {
        e.preventDefault();
    }
});

telefonas.addEventListener("input", function() {

    let numeris = telefonas.value.replace(/\D/g, "");

    if (numeris.startsWith("370")) {
        numeris = numeris.slice(3);
    }

    if (numeris.startsWith("8") ||
        numeris.startsWith("0")) {
        numeris = numeris.slice(1);
    }

    numeris = numeris.slice(0, 8);

    if (numeris.length === 0) {

        telefonas.value = "";

    } else {

        telefonas.value = "+370 " + numeris.slice(0, 3);

        if (numeris.length > 3) {
            telefonas.value += " " + numeris.slice(3);
        }
    }
});


laukai.forEach(function(laukas) {

    laukas.addEventListener("input", function() {

        rodytiKlaida(laukas);
        tikrintiForma();
    });

    laukas.addEventListener("blur", function() {

        rodytiKlaida(laukas);
        tikrintiForma();
    });
});


forma.addEventListener("submit", function(e) {

    e.preventDefault();

    tikrintiForma();

    if (siusti.disabled) {
        return;
    }


    const duomenys = {

        vardas: document.getElementById("vardas").value.trim(),

        pavarde: document.getElementById("pavarde").value.trim(),

        pastas: document.getElementById("pastas").value.trim(),

        telefonas: telefonas.value,

        adresas: document.getElementById("adresas").value.trim(),

        dizainas: Number(
            document.getElementById("dizainas").value
        ),

        patogumas: Number(
            document.getElementById("patogumas").value
        ),

        turinys: Number(
            document.getElementById("turinys").value
        )
    };


    console.log("Formos duomenys:", duomenys);


    const vidurkis = (
        duomenys.dizainas +
        duomenys.patogumas +
        duomenys.turinys
    ) / 3;

    console.log("Vertinimų vidurkis:", vidurkis);


    const rezultatas =
        document.getElementById("ld11-result");

    const duomenuBlokas =
        document.getElementById("ld11-data");

    duomenuBlokas.textContent = "";

    const eilutes = [
        ["Vardas", duomenys.vardas],
        ["Pavardė", duomenys.pavarde],
        ["El. paštas", duomenys.pastas],
        ["Tel. numeris", duomenys.telefonas],
        ["Adresas", duomenys.adresas],
        ["Dizainas", duomenys.dizainas],
        ["Patogumas", duomenys.patogumas],
        ["Turinys", duomenys.turinys]
    ];

    eilutes.forEach(function(eilute) {

        const p = document.createElement("p");

        p.textContent = eilute[0] + ": " + eilute[1];

        duomenuBlokas.appendChild(p);
    });


    document.getElementById("ld11-average").textContent =
        duomenys.vardas + " " +
        duomenys.pavarde + ": " +
        vidurkis.toFixed(2);

    rezultatas.hidden = false;
});


isvalyti.addEventListener("click", function() {

    forma.reset();

    laukai.forEach(function(laukas) {

        laukas.classList.remove("ld11-invalid");

        laukas.removeAttribute("aria-invalid");

        document.getElementById(
            laukas.id + "-error"
        ).textContent = "";
    });

    document.getElementById("ld11-data").textContent = "";

    document.getElementById("ld11-average").textContent = "";

    document.getElementById("ld11-result").hidden = true;

    tikrintiForma();
});


tikrintiForma();
