const bancaIntrebari = {
  usor: [
    {
      text: "Câte note muzicale de bază există în alfabetul muzical?",
      variante: ["5", "7", "12"],
      corect: 1,
      indiciu: "Gândește-te la notele Do, Re, Mi, Fa, Sol, La, Si.",
      explicatie: "Există 7 note muzicale de bază: Do, Re, Mi, Fa, Sol, La și Si."
    },
    {
      text: "Care este prima notă din gama Do major?",
      variante: ["Sol", "La", "Do"],
      corect: 2,
      indiciu: "Gama își ia numele chiar de la prima ei notă.",
      explicatie: "Gama Do major începe și se termină pe nota Do."
    },
    {
      text: "Din câte linii orizontale este format un portativ muzical?",
      variante: ["4 linii", "5 linii", "6 linii"],
      corect: 1,
      indiciu: "Numără degetele de la o mână.",
      explicatie: "Portativul are 5 linii paralele și 4 spații între ele."
    },
    {
      text: "Ce cheie muzicală se folosește cel mai des pentru notele înalte (acute)?",
      variante: ["Cheia Sol", "Cheia Fa", "Cheia Do"],
      corect: 0,
      indiciu: "Este cheia folosită frecvent la mâna dreaptă la pian.",
      explicatie: "Cheia Sol (cheia de violină) notează sunetele din registrul mediu și acut."
    },
    {
      text: "Cum se numără liniile și spațiile portativului?",
      variante: ["De sus în jos", "De jos în sus", "Din mijloc spre margini"],
      corect: 1,
      indiciu: "Pe măsură ce urci pe portativ, sunetele devin mai înalte.",
      explicatie: "Liniile și spațiile portativului se numără întotdeauna de jos în sus."
    },
    {
      text: "Ce indică cele două puncte puse înaintea unei bare verticale groase?",
      variante: [
        "Că piesa s-a terminat",
        "Că fragmentul muzical trebuie repetat",
        "Că trebuie să cânți mai încet"
      ],
      corect: 1,
      indiciu: "Este semnul de repetiție în muzică.",
      explicatie: "Cele două puncte alcătuiesc semnul de repetiție și cer reluarea fragmentului."
    }
  ],
  mediu: [
    {
      text: "Pe ce linie a portativului începe să se deseneze Cheia Sol?",
      variante: ["Pe prima linie", "Pe a doua linie", "Pe a treia linie"],
      corect: 1,
      indiciu: "Chiar pe linia unde se scrie nota Sol1.",
      explicatie: "Bucla centrală a Cheii Sol pornește de pe a doua linie de jos."
    },
    {
      text: "Câți timpi durează o notă întreagă într-o măsură de 4/4?",
      variante: ["2 timpi", "3 timpi", "4 timpi"],
      corect: 2,
      indiciu: "Umple singură o întreagă măsură de 4/4.",
      explicatie: "Nota întreagă are valoarea de 4 timpi."
    },
    {
      text: "Ce face un diez (♯) pus în fața unei note muzicale?",
      variante: [
        "Urcă nota cu un semiton",
        "Coboară nota cu un semiton",
        "Dublează durata notei"
      ],
      corect: 0,
      indiciu: "Este semnul de alterație suitor.",
      explicatie: "Diezul urcă intonația notei cu un semiton."
    },
    {
      text: "Ce înseamnă termenul muzical «piano» (notat cu p)?",
      variante: ["Foarte repede", "Încet / slab ca intensitate", "Foarte tare"],
      corect: 1,
      indiciu: "Opusul lui «forte» (f).",
      explicatie: "În dinamică, «p» (piano) indică o intensitate slabă (încet)."
    },
    {
      text: "Câte pătrimi încap într-o doime?",
      variante: ["2 pătrimi", "3 pătrimi", "4 pătrimi"],
      corect: 0,
      indiciu: "O doime are 2 timpi, iar o pătrime are 1 timp.",
      explicatie: "O doime (2 timpi) este egală cu două pătrimi (1 + 1 timp)."
    },
    {
      text: "Ce este o pauză în notația muzicală?",
      variante: [
        "Un semn care indică o tăcere măsurată în timp",
        "Finalul obligatoriu al piesei",
        "O notă cântată mai tare"
      ],
      corect: 0,
      indiciu: "Fiecare durată de notă are o pauză corespunzătoare.",
      explicatie: "Pauza marchează întreruperea sunetului pe o durată precisă."
    }
  ],
  greu: [
    {
      text: "Pe ce linie a portativului începe să se scrie Cheia Fa?",
      variante: ["Pe a doua linie", "Pe a treia linie", "Pe a patra linie"],
      corect: 2,
      indiciu: "Punctele ei încadrează a patra linie de jos.",
      explicatie: "Cheia Fa pornește de pe a patra linie, fixând nota Fa din octava mică."
    },
    {
      text: "Câți diezi sau bemoli are la armură gama Do major?",
      variante: ["Niciunul (0)", "1 diez", "2 bemoli"],
      corect: 0,
      indiciu: "Pe pian se cântă doar pe clapele albe.",
      explicatie: "Gama Do major nu are nicio alterație constitutivă la armură."
    },
    {
      text: "Ce rol are semnul numit «becar» (♮)?",
      variante: [
        "Urcă nota cu un ton întreg",
        "Anulează efectul unui diez sau al unui bemol",
        "Leagă două note identice"
      ],
      corect: 1,
      indiciu: "Readuce nota la înălțimea ei naturală.",
      explicatie: "Becarul anulează alterațiile anterioare (♯ sau ♭) și readuce sunetul natural."
    },
    {
      text: "Câte optimi sunt necesare pentru a egala o notă întreagă?",
      variante: ["4 optimi", "6 optimi", "8 optimi"],
      corect: 2,
      indiciu: "Numele «optime» vine chiar de la împărțirea întregului.",
      explicatie: "O notă întreagă (4 timpi) se împarte în 8 optimi (câte 1/2 timp fiecare)."
    },
    {
      text: "Ce reprezintă un «punct de prelungire» pus la dreapta unei note?",
      variante: [
        "Prelungește durata notei cu jumătate din valoarea ei",
        "Dublează durata notei",
        "Indică o notă scurtă (staccato)"
      ],
      corect: 0,
      indiciu: "De exemplu, o doime cu punct durează 2 + 1 = 3 timpi.",
      explicatie: "Punctul pus în dreapta notei adaugă 50% din durata inițială a acesteia."
    },
    {
      text: "Cum se numește distanța cea mai mică dintre două sunete în sistemul muzical temperat?",
      variante: ["Ton", "Semiton", "Octavă"],
      corect: 1,
      indiciu: "De exemplu, distanța dintre Mi și Fa sau dintre Si și Do.",
      explicatie: "Semitonul este cea mai mică distanță intonațională între două trepte alăturate."
    }
  ]
};

const configuratieNivel = {
  usor: { nume: "Ușor", timp: 15, puncte: 10 },
  mediu: { nume: "Mediu", timp: 12, puncte: 15 },
  greu: { nume: "Greu", timp: 8, puncte: 20 }
};

let nivelSelectat = "usor";
let intrebariCurente = [];
let scor = 0;
let indexCurent = 0;
let raspunsDat = false;
let timpRamas = 15;
let intervalCronometru = null;
let sunetActiv = true;
let audioCtx = null;

let istoricScoruri = [];
try {
  istoricScoruri = JSON.parse(localStorage.getItem("melodyIstoric") || "[]");
  if (!Array.isArray(istoricScoruri)) istoricScoruri = [];
} catch (e) {
  istoricScoruri = [];
}

// Elemente DOM
const meniuBtn = document.getElementById("meniu-btn");
const meniuPanou = document.getElementById("meniu-panou");
const navTabs = document.querySelectorAll(".nav-tab");
const meniuNavItems = document.querySelectorAll(".meniu-nav-item");
const sectiuni = document.querySelectorAll(".pagina-sectiune");
const butonSunet = document.getElementById("sunet-btn");

const nivelBtns = document.querySelectorAll(".nivel-btn");
const nivelBadge = document.getElementById("nivel-curent-badge");
const zonaScor = document.getElementById("scor");
const zonaTimp = document.getElementById("timp");

const ecranStart = document.getElementById("ecran-start");
const ecranJoc = document.getElementById("ecran-joc");
const butonStart = document.getElementById("start");
const butonUrmatorul = document.getElementById("urmatorul");
const butonReia = document.getElementById("reia-btn");
const butonVeziClasament = document.getElementById("vezi-clasament-btn");
const butonIndiciu = document.getElementById("indiciu-btn");

const baraProgres = document.getElementById("bara-progres");
const zonaNumar = document.getElementById("numar-intrebare");
const zonaIntrebare = document.getElementById("intrebare");
const zonaIndiciu = document.getElementById("indiciu-text");
const zonaRaspunsuri = document.getElementById("raspunsuri");
const zonaMesaj = document.getElementById("mesaj");
const zonaExplicatie = document.getElementById("explicatie-raspuns");
const zonaRang = document.getElementById("rang-final");

const mascotaImg = document.getElementById("mascota-img");
const reactieMascota = document.getElementById("reactie-mascota");

const corpClasament = document.getElementById("corp-clasament");
const tabelClasament = document.getElementById("tabel-clasament");
const clasamentGol = document.getElementById("clasament-gol");
const rezumatRecord = document.getElementById("rezumat-record");
const recordMeniu = document.getElementById("record-meniu");
const resetClasamentBtn = document.getElementById("reset-clasament-btn");
const mergiLaQuizBtn = document.getElementById("mergi-la-quiz-btn");

// Mascota hover cu fallback automat pentru numele fisierului
let imgNormalSrc = "mascota-normal.png";
let imgPianSrc = "mascota-pian.png";

mascotaImg.addEventListener("error", function () {
  if (mascotaImg.src.includes("mascota-normal.png")) {
    imgNormalSrc = "mascota_normal.png";
    mascotaImg.src = imgNormalSrc;
  } else if (mascotaImg.src.includes("mascota-pian.png")) {
    imgPianSrc = "mascota_piano.png";
    mascotaImg.src = imgPianSrc;
  }
});

mascotaImg.addEventListener("mouseenter", function () {
  mascotaImg.src = imgPianSrc;
  reactieMascota.textContent = "♪ La la la... la pian! ♪";
  redaSunet("click");
});

mascotaImg.addEventListener("mouseleave", function () {
  mascotaImg.src = imgNormalSrc;
  reactieMascota.textContent = "Du cursorul peste mine ca să cânt la pian!";
});

// Navigare intre sectiuni
function schimbaSectiunea(idSectiune) {
  sectiuni.forEach(function (sec) {
    sec.hidden = sec.id !== idSectiune;
  });

  navTabs.forEach(function (tab) {
    tab.classList.toggle("activ", tab.dataset.sectiune === idSectiune);
  });

  meniuPanou.hidden = true;
  meniuBtn.setAttribute("aria-expanded", "false");

  if (idSectiune === "sectiune-clasament") {
    randeazaClasament();
  }
  redaSunet("click");
}

navTabs.forEach(function (tab) {
  tab.addEventListener("click", function () {
    schimbaSectiunea(tab.dataset.sectiune);
  });
});

meniuNavItems.forEach(function (item) {
  item.addEventListener("click", function () {
    schimbaSectiunea(item.dataset.sectiune);
  });
});

mergiLaQuizBtn.addEventListener("click", function () {
  schimbaSectiunea("sectiune-quiz");
});

meniuBtn.addEventListener("click", function (e) {
  e.stopPropagation();
  const seDeschide = meniuPanou.hidden;
  meniuPanou.hidden = !seDeschide;
  meniuBtn.setAttribute("aria-expanded", String(seDeschide));
  redaSunet("click");
});

document.addEventListener("click", function (e) {
  if (!meniuPanou.hidden && !meniuPanou.contains(e.target) && !meniuBtn.contains(e.target)) {
    meniuPanou.hidden = true;
    meniuBtn.setAttribute("aria-expanded", "false");
  }
});

// Selectare dificultate
nivelBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    nivelSelectat = btn.dataset.nivel;
    nivelBtns.forEach(function (b) {
      b.classList.toggle("activ", b === btn);
    });
    nivelBadge.textContent = "Nivel: " + configuratieNivel[nivelSelectat].nume;
    redaSunet("click");
  });
});

// Sunet Web Audio API
butonSunet.addEventListener("click", function () {
  sunetActiv = !sunetActiv;
  butonSunet.textContent = sunetActiv ? "🔊 Sunet: ON" : "🔇 Sunet: OFF";
  if (sunetActiv) redaSunet("click");
});

function redaSunet(tip) {
  if (!sunetActiv) return;
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    audioCtx = new AudioCtx();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);

  const acum = audioCtx.currentTime;
  if (tip === "corect") {
    osc.type = "sine";
    osc.frequency.setValueAtTime(523.25, acum);
    osc.frequency.setValueAtTime(659.25, acum + 0.1);
    gain.gain.setValueAtTime(0.14, acum);
    gain.gain.exponentialRampToValueAtTime(0.001, acum + 0.28);
    osc.start(acum);
    osc.stop(acum + 0.28);
  } else if (tip === "gresit") {
    osc.type = "triangle";
    osc.frequency.setValueAtTime(220, acum);
    osc.frequency.linearRampToValueAtTime(165, acum + 0.22);
    gain.gain.setValueAtTime(0.14, acum);
    gain.gain.exponentialRampToValueAtTime(0.001, acum + 0.24);
    osc.start(acum);
    osc.stop(acum + 0.24);
  } else if (tip === "click") {
    osc.type = "sine";
    osc.frequency.setValueAtTime(440, acum);
    gain.gain.setValueAtTime(0.06, acum);
    gain.gain.exponentialRampToValueAtTime(0.001, acum + 0.06);
    osc.start(acum);
    osc.stop(acum + 0.06);
  }
}

// Amestecare Fisher-Yates
function amestecaVector(lista) {
  const copie = lista.slice();
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copie[i];
    copie[i] = copie[j];
    copie[j] = temp;
  }
  return copie;
}

// Cronometru
function opresteCronometru() {
  if (intervalCronometru) {
    clearInterval(intervalCronometru);
    intervalCronometru = null;
  }
  zonaTimp.classList.remove("alerta");
}

function pornesteCronometru() {
  opresteCronometru();
  timpRamas = configuratieNivel[nivelSelectat].timp;
  zonaTimp.hidden = false;
  zonaTimp.textContent = "⏱️ " + timpRamas + "s";

  intervalCronometru = setInterval(function () {
    timpRamas--;
    zonaTimp.textContent = "⏱️ " + timpRamas + "s";

    if (timpRamas <= 4 && timpRamas > 0) {
      zonaTimp.classList.add("alerta");
    }

    if (timpRamas <= 0) {
      opresteCronometru();
      if (!raspunsDat) {
        raspunsDat = true;
        butonIndiciu.hidden = true;
        const butoane = zonaRaspunsuri.querySelectorAll("button");
        butoane.forEach(function (b) {
          b.disabled = true;
        });

        const intrebare = intrebariCurente[indexCurent];
        zonaMesaj.textContent =
          "Timpul a expirat! Răspunsul corect era: " + intrebare.variante[intrebare.corect];
        zonaExplicatie.textContent = intrebare.explicatie;
        reactieMascota.textContent = "Nu-i nimic, data viitoare prindem ritmul!";
        redaSunet("gresit");
        butonUrmatorul.hidden = false;
      }
    }
  }, 1000);
}

// Pornire si desfasurare quiz
function pornesteQuiz() {
  redaSunet("click");
  scor = 0;
  indexCurent = 0;
  intrebariCurente = amestecaVector(bancaIntrebari[nivelSelectat]);
  zonaScor.textContent = "Scor: 0";
  nivelBadge.textContent = "Nivel: " + configuratieNivel[nivelSelectat].nume;
  zonaRang.textContent = "";
  zonaExplicatie.textContent = "";

  ecranStart.hidden = true;
  ecranJoc.hidden = false;
  butonReia.hidden = true;
  butonVeziClasament.hidden = true;

  afiseazaIntrebare();
}

butonStart.addEventListener("click", pornesteQuiz);

butonReia.addEventListener("click", function () {
  opresteCronometru();
  zonaTimp.hidden = true;
  ecranJoc.hidden = true;
  ecranStart.hidden = false;
  redaSunet("click");
});

butonVeziClasament.addEventListener("click", function () {
  schimbaSectiunea("sectiune-clasament");
});

butonIndiciu.addEventListener("click", function () {
  redaSunet("click");
  zonaIndiciu.textContent = intrebariCurente[indexCurent].indiciu;
  butonIndiciu.hidden = true;
});

function afiseazaIntrebare() {
  raspunsDat = false;
  zonaRaspunsuri.innerHTML = "";
  zonaMesaj.textContent = "";
  zonaExplicatie.textContent = "";
  zonaIndiciu.textContent = "";
  butonUrmatorul.hidden = true;
  butonIndiciu.hidden = false;

  const procent = ((indexCurent + 1) / intrebariCurente.length) * 100;
  baraProgres.style.width = procent + "%";

  const intrebare = intrebariCurente[indexCurent];
  zonaNumar.textContent = "Întrebarea " + (indexCurent + 1) + " din " + intrebariCurente.length;
  zonaIntrebare.textContent = intrebare.text;

  for (let i = 0; i < intrebare.variante.length; i++) {
    const buton = document.createElement("button");
    buton.type = "button";
    buton.textContent = intrebare.variante[i];
    buton.addEventListener("click", function () {
      verifica(i, buton);
    });
    zonaRaspunsuri.appendChild(buton);
  }

  pornesteCronometru();
}

function verifica(alegere, butonApasat) {
  if (raspunsDat) return;
  raspunsDat = true;
  opresteCronometru();
  butonIndiciu.hidden = true;

  const butoane = zonaRaspunsuri.querySelectorAll("button");
  butoane.forEach(function (b) {
    b.disabled = true;
  });

  const intrebare = intrebariCurente[indexCurent];
  const punctePeIntrebare = configuratieNivel[nivelSelectat].puncte;

  if (alegere === intrebare.corect) {
    scor += punctePeIntrebare;
    zonaMesaj.textContent = "Corect! +" + punctePeIntrebare + " puncte";
    butonApasat.style.backgroundColor = "#c8f7c5";
    butonApasat.style.borderColor = "#2ecc71";
    reactieMascota.textContent = "Super! Încă un pas spre perfecțiune!";
    redaSunet("corect");
  } else {
    zonaMesaj.textContent =
      "Nu chiar. Răspunsul corect era: " + intrebare.variante[intrebare.corect];
    butonApasat.style.backgroundColor = "#f7c5c5";
    butonApasat.style.borderColor = "#e74c3c";
    reactieMascota.textContent = "Aproape! Următoarea e a ta!";
    redaSunet("gresit");
  }

  zonaExplicatie.textContent = intrebare.explicatie;
  zonaScor.textContent = "Scor: " + scor;
  butonUrmatorul.hidden = false;
}

butonUrmatorul.addEventListener("click", function () {
  redaSunet("click");
  indexCurent++;
  if (indexCurent < intrebariCurente.length) {
    afiseazaIntrebare();
  } else {
    finalizeazaQuiz();
  }
});

function finalizeazaQuiz() {
  opresteCronometru();
  zonaTimp.hidden = true;
  butonIndiciu.hidden = true;
  zonaIndiciu.textContent = "";
  zonaExplicatie.textContent = "";
  baraProgres.style.width = "100%";

  const cfg = configuratieNivel[nivelSelectat];
  const scorMaxim = intrebariCurente.length * cfg.puncte;
  const procent = Math.round((scor / scorMaxim) * 100);

  let rang = "🌱 Începător curios";
  if (procent >= 80) {
    rang = "🎼 Maestro în devenire";
    reactieMascota.textContent = "Bravo! Ai ureche muzicală excelentă!";
  } else if (procent >= 50) {
    rang = "🎵 Muzician atent";
    reactieMascota.textContent = "Foarte bine! Mai exersăm puțin și e perfect!";
  } else {
    reactieMascota.textContent = "Încearcă din nou — fiecare notă se învață pas cu pas!";
  }

  zonaNumar.textContent = "Rezultat final • Nivel " + cfg.nume;
  zonaIntrebare.textContent = "Ai terminat runda!";
  zonaRaspunsuri.innerHTML = "";
  zonaMesaj.textContent = "Scor: " + scor + " din " + scorMaxim + " puncte (" + procent + "%)";
  zonaRang.textContent = "Rang obținut: " + rang;

  salveazaScorInClasament(cfg.nume, scor, scorMaxim, rang);

  butonUrmatorul.hidden = true;
  butonReia.hidden = false;
  butonVeziClasament.hidden = false;
}

// Clasament si record in localStorage
function salveazaScorInClasament(numeNivel, puncte, maxim, rang) {
  const acum = new Date();
  const dataFormatata = acum.toLocaleDateString("ro-RO");

  istoricScoruri.push({
    nivel: numeNivel,
    scor: puncte,
    maxim: maxim,
    rang: rang,
    data: dataFormatata
  });

  istoricScoruri.sort(function (a, b) {
    return b.scor - a.scor;
  });

  istoricScoruri = istoricScoruri.slice(0, 10);
  localStorage.setItem("melodyIstoric", JSON.stringify(istoricScoruri));
  randeazaClasament();
}

function randeazaClasament() {
  const celMaiBun = istoricScoruri.length > 0 ? istoricScoruri[0].scor : 0;
  rezumatRecord.textContent = "Cel mai bun scor salvat: " + celMaiBun + " puncte";
  recordMeniu.textContent = "Record personal: " + celMaiBun + " pct";

  corpClasament.innerHTML = "";
  if (istoricScoruri.length === 0) {
    tabelClasament.hidden = true;
    clasamentGol.hidden = false;
    return;
  }

  tabelClasament.hidden = false;
  clasamentGol.hidden = true;

  istoricScoruri.forEach(function (intrare, idx) {
    const tr = document.createElement("tr");
    tr.innerHTML =
      "<td>" + (idx + 1) + "</td>" +
      "<td>" + intrare.nivel + "</td>" +
      "<td><strong>" + intrare.scor + "</strong> / " + intrare.maxim + "</td>" +
      "<td>" + intrare.rang + "</td>" +
      "<td>" + intrare.data + "</td>";
    corpClasament.appendChild(tr);
  });
}

resetClasamentBtn.addEventListener("click", function () {
  istoricScoruri = [];
  localStorage.removeItem("melodyIstoric");
  randeazaClasament();
  redaSunet("click");
});

randeazaClasament();
