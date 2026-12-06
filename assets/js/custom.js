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

(() => {
    const modulis = document.getElementById("progress");
    if (!modulis) return;

    const busenos = ["Planuojama", "Mokomasi", "Atlikta"];

    const igudziai = [
        { id: 1, pavadinimas: "HTML", busena: "Planuojama", xp: 40 },
        { id: 2, pavadinimas: "CSS", busena: "Mokomasi", xp: 40 },
        { id: 3, pavadinimas: "JavaScript", busena: "Mokomasi", xp: 60 },
        { id: 4, pavadinimas: "GitHub", busena: "Planuojama", xp: 30 },
        { id: 5, pavadinimas: "MATLAB", busena: "Mokomasi", xp: 50 },
        { id: 6, pavadinimas: "C / C++", busena: "Planuojama", xp: 60 },
        { id: 7, pavadinimas: "SQL", busena: "Planuojama", xp: 50 },
        { id: 8, pavadinimas: "Dirbtinis intelektas", busena: "Planuojama", xp: 80 }
    ];

    const saugykla = "ld12-igudziai-v1";
    const gauti = id => document.getElementById(id);
    const pradinesBusenos = igudziai.map(i => i.busena);


    function issaugoti() {
        try {
            localStorage.setItem(
                saugykla,
                JSON.stringify(igudziai.map(i => ({
                    id: i.id,
                    busena: i.busena
                })))
            );
        } catch (klaida) {
            console.warn("Nepavyko išsaugoti pažangos.", klaida);
        }
    }

    function atkurti() {
        try {
            const duomenys = JSON.parse(
                localStorage.getItem(saugykla)
            );

            if (Array.isArray(duomenys)) {
                igudziai.forEach(i => {
                    const senas = duomenys.find(
                        d => d && d.id === i.id
                    );

                    if (senas && busenos.includes(senas.busena)) {
                        i.busena = senas.busena;
                    }
                });
            }
        } catch (klaida) {
            console.warn("Naudojamos pradinės būsenos.", klaida);
        }
    }


    function rodytiIgudzius() {

        const stulpeliai = [
            gauti("ld12-planned"),
            gauti("ld12-learning"),
            gauti("ld12-done")
        ];

        stulpeliai.forEach(s => s.replaceChildren());

        igudziai.forEach(i => {

            const kortele = document.createElement("article");
            kortele.className = "ld12-skill";

            const vardas = document.createElement("h4");
            vardas.textContent = i.pavadinimas;

            const taskai = document.createElement("span");
            taskai.className = "ld12-skill-xp";
            taskai.textContent = "+" + i.xp + " XP";

            const select = document.createElement("select");
            select.id = "ld12-skill-" + i.id;

            select.setAttribute(
                "aria-label",
                i.pavadinimas + " – būsena"
            );

            busenos.forEach(b => {
                const option = document.createElement("option");

                option.value = b;
                option.textContent = b;

                select.appendChild(option);
            });

            select.value = i.busena;

            select.addEventListener("change", () => {
                i.busena = select.value;

                issaugoti();
                atnaujinti();

                gauti("ld12-skill-" + i.id).focus({
                    preventScroll: true
                });
            });

            kortele.append(vardas, taskai, select);

            stulpeliai[busenos.indexOf(i.busena)]
                .appendChild(kortele);
        });

        stulpeliai.forEach(s => {

            if (!s.children.length) {

                const tuscia = document.createElement("p");

                tuscia.className = "ld12-empty";
                tuscia.textContent = "Įgūdžių nėra";

                s.appendChild(tuscia);
            }
        });
    }

    function skaiciuotiPazanga() {

        const atlikti = igudziai.filter(
            i => i.busena === "Atlikta"
        );

        const xp = atlikti.reduce(
            (suma, i) => suma + i.xp, 0
        );

        const procentai = Math.round(
            atlikti.length / igudziai.length * 100
        );

        let lygis, rangas, progresas, tekstas;

        if (xp >= 300) {

            lygis = 4;
            rangas = "Profesionalas";
            progresas = 100;
            tekstas = "Pasiektas aukščiausias lygis!";

        } else if (xp >= 150) {

            lygis = 3;
            rangas = "Specialistas";
            progresas = (xp - 150) / 150 * 100;
            tekstas = xp + " / 300 XP";

        } else if (xp >= 50) {

            lygis = 2;
            rangas = "Praktikantas";
            progresas = (xp - 50) / 100 * 100;
            tekstas = xp + " / 150 XP";

        } else {

            lygis = 1;
            rangas = "Pradedantysis";
            progresas = xp / 50 * 100;
            tekstas = xp + " / 50 XP";
        }

        return {
            xp,
            lygis,
            rangas,
            progresas,
            tekstas,
            atlikti: atlikti.length,
            procentai
        };
    }

    function keistiIkonele(lygis) {

        let failas;

        if (lygis === 4) {
            failas = "ld12-level-4.svg";

        } else if (lygis === 3) {
            failas = "ld12-level-3.svg";

        } else if (lygis === 2) {
            failas = "ld12-level-2.svg";

        } else {
            failas = "ld12-level-1.svg";
        }

        const avataras = gauti("ld12-avatar");

        avataras.src = "assets/img/" + failas;
        avataras.alt = lygis + " lygio personažas";
    }


    function rodytiPasiekimus(p) {

        const salygos = [
            p.atlikti >= 1,
            p.atlikti >= 4,
            p.lygis === 4
        ];

        document.querySelectorAll(
            "#progress .ld12-achievement"
        ).forEach((kortele, index) => {

            kortele.classList.toggle(
                "unlocked", salygos[index]
            );

            kortele.querySelector(".ld12-lock").textContent =
                salygos[index] ? "Atrakinta" : "Užrakinta";
        });
    }


    function atnaujinti() {

        rodytiIgudzius();

        const p = skaiciuotiPazanga();

        gauti("ld12-xp").textContent = p.xp + " XP";

        gauti("ld12-level").textContent =
            "Lygis " + p.lygis + " / 4";

        gauti("ld12-rank").textContent = p.rangas;

        gauti("ld12-total").textContent = igudziai.length;

        gauti("ld12-completed").textContent = p.atlikti;

        gauti("ld12-percent").textContent =
            p.procentai + "%";

        gauti("ld12-bar").style.width =
            p.progresas + "%";

        gauti("ld12-track").setAttribute(
            "aria-valuenow", Math.round(p.progresas)
        );

        gauti("ld12-progress-text").textContent =
            p.tekstas + " · " +
            Math.round(p.progresas) + "%";

        keistiIkonele(p.lygis);

        rodytiPasiekimus(p);
    }

    gauti("ld12-reset").addEventListener("click", () => {

        igudziai.forEach((i, index) => {
            i.busena = pradinesBusenos[index];
        });

        issaugoti();
        atnaujinti();
    });


    atkurti();
    atnaujinti();

})();
