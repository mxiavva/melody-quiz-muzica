let scor = 0;
let indexCurent = 0;
let raspunsDat = false;
let timpRamas = 15;
let intervalCronometru = null;
let sunetActiv = true;
let audioCtx = null;

const butonStart = document.getElementById("start");
const butonUrmatorul = document.getElementById("urmatorul");
const butonReia = document.getElementById("reia-btn");
const butonIndiciu = document.getElementById("indiciu-btn");
const butonSunet = document.getElementById("sunet-btn");

const zonaScor = document.getElementById("scor");
const zonaTimp = document.getElementById("timp");
const textStart = document.getElementById("text-start");
const progresContainer = document.getElementById("progres-container");
const baraProgres = document.getElementById("bara-progres");
const zonaNumar = document.getElementById("numar-intrebare");
const zonaIntrebare = document.getElementById("intrebare");
const zonaIndiciu = document.getElementById("indiciu-text");
const zonaRaspunsuri = document.getElementById("raspunsuri");
const zonaMesaj = document.getElementById("mesaj");
const zonaRang = document.getElementById("rang-final");

const mascotaImg = document.getElementById("mascota-img");
const reactieMascota = document.getElementById("reactie-mascota");

const intrebari = [
  {
    text: "Câte note muzicale există în alfabetul muzical?",
    variante: ["5", "7", "12"],
    corect: 1,
    indiciu: "Gândește-te la notele Do, Re, Mi, Fa, Sol, La, Si."
  },
  {
    text: "Care este prima notă din gama Do major?",
    variante: ["Sol", "La", "Do"],
    corect: 2,
    indiciu: "Gama își ia numele chiar de la prima ei notă."
  },
  {
    text: "Ce cheie muzicală se folosește cel mai des pentru a scrie notele înalte (acute)?",
    variante: ["Cheia Sol", "Cheia Fa", "Cheia Do"],
    corect: 0,
    indiciu: "Este cheia folosită frecvent la mâna dreaptă la pian."
  },
  {
    text: "Pe ce linie a portativului începe să se deseneze Cheia Sol?",
    variante: ["Pe prima linie", "Pe a doua linie", "Pe a treia linie"],
    corect: 1,
    indiciu: "Numără liniile portativului de jos în sus."
  },
  {
    text: "Ce indică cele două puncte puse înaintea unei bare verticale groase pe portativ?",
    variante: [
      "Că piesa s-a terminat",
      "Că fragmentul muzical trebuie repetat",
      "Că trebuie să faci o pauză lungă"
    ],
    corect: 1,
    indiciu: "Este semnul de repetiție în muzică."
  }
];

function redaSunet(tip) {
  if (!sunetActiv) return;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    audioCtx = new AudioContextClass();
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
    osc.frequency.setValueAtTime(523.25, acum); // Do5
    osc.frequency.setValueAtTime(659.25, acum + 0.1); // Mi5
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

butonSunet.addEventListener("click", function () {
  sunetActiv = !sunetActiv;
  butonSunet.textContent = sunetActiv ? "🔊 Sunet: ON" : "🔇 Sunet: OFF";
  if (sunetActiv) redaSunet("click");
});

// Schimbare imagine mascotă la hover
mascotaImg.addEventListener("mouseenter", function () {
  mascotaImg.src = mascotaImg.dataset.hover;
  reactieMascota.textContent = "♪ La la la... la pian! ♪";
  redaSunet("click");
});

mascotaImg.addEventListener("mouseleave", function () {
  mascotaImg.src = mascotaImg.dataset.normal;
  reactieMascota.textContent = "Du cursorul peste mine ca să cânt la pian!";
});

function opresteCronometru() {
  if (intervalCronometru) {
    clearInterval(intervalCronometru);
    intervalCronometru = null;
  }
  zonaTimp.classList.remove("alerta");
}

function pornesteCronometru() {
  opresteCronometru();
  timpRamas = 15;
  zonaTimp.style.display = "inline-block";
  zonaTimp.textContent = "⏱️ " + timpRamas + "s";

  intervalCronometru = setInterval(function () {
    timpRamas--;
    zonaTimp.textContent = "⏱️ " + timpRamas + "s";

    if (timpRamas <= 5 && timpRamas > 0) {
      zonaTimp.classList.add("alerta");
    }

    if (timpRamas <= 0) {
      opresteCronometru();
      if (!raspunsDat) {
        raspunsDat = true;
        butonIndiciu.style.display = "none";
        const butoane = zonaRaspunsuri.querySelectorAll("button");
        butoane.forEach(function (b) {
          b.disabled = true;
        });

        const intrebare = intrebari[indexCurent];
        zonaMesaj.textContent =
          "Timpul a expirat! Răspunsul corect era: " + intrebare.variante[intrebare.corect];
        reactieMascota.textContent = "Nu-i nimic, data viitoare prindem ritmul!";
        redaSunet("gresit");
        butonUrmatorul.style.display = "inline-block";
      }
    }
  }, 1000);
}

butonStart.addEventListener("click", function () {
  redaSunet("click");
  scor = 0;
  indexCurent = 0;
  zonaScor.textContent = "Scor: 0";
  zonaRang.textContent = "";
  butonReia.style.display = "none";
  butonStart.style.display = "none";
  textStart.style.display = "none";
  progresContainer.style.display = "block";
  afiseazaIntrebare();
});

butonIndiciu.addEventListener("click", function () {
  redaSunet("click");
  zonaIndiciu.textContent = intrebari[indexCurent].indiciu;
  butonIndiciu.style.display = "none";
});

butonUrmatorul.addEventListener("click", function () {
  redaSunet("click");
  indexCurent++;
  if (indexCurent < intrebari.length) {
    afiseazaIntrebare();
  } else {
    opresteCronometru();
    zonaTimp.style.display = "none";
    butonIndiciu.style.display = "none";
    zonaIndiciu.textContent = "";
    baraProgres.style.width = "100%";

    zonaNumar.textContent = "";
    zonaIntrebare.textContent = "Ai terminat!";
    zonaRaspunsuri.innerHTML = "";
    zonaMesaj.textContent = "Scor: " + scor + " din " + (intrebari.length * 10);

    if (scor >= 40) {
      zonaRang.textContent = "🎼 Rang: Maestro în devenire!";
      reactieMascota.textContent = "Bravo! Ai ureche muzicală excelentă!";
    } else if (scor >= 20) {
      zonaRang.textContent = "🎵 Rang: Muzician curios!";
      reactieMascota.textContent = "Foarte bine! Mai exersăm puțin și e perfect!";
    } else {
      zonaRang.textContent = "🌱 Rang: Începător la început de drum";
      reactieMascota.textContent = "Încearcă din nou — fiecare notă se învață pas cu pas!";
    }

    butonUrmatorul.style.display = "none";
    butonReia.style.display = "inline-block";
  }
});

butonReia.addEventListener("click", function () {
  redaSunet("click");
  scor = 0;
  indexCurent = 0;
  zonaScor.textContent = "Scor: 0";
  zonaRang.textContent = "";
  zonaMesaj.textContent = "";
  butonReia.style.display = "none";
  afiseazaIntrebare();
});

function afiseazaIntrebare() {
  raspunsDat = false;
  zonaRaspunsuri.innerHTML = "";
  zonaMesaj.textContent = "";
  zonaIndiciu.textContent = "";
  butonUrmatorul.style.display = "none";
  butonIndiciu.style.display = "inline-block";

  const procent = ((indexCurent + 1) / intrebari.length) * 100;
  baraProgres.style.width = procent + "%";

  const intrebare = intrebari[indexCurent];
  zonaNumar.textContent = "Întrebarea " + (indexCurent + 1) + " din " + intrebari.length;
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
  butonIndiciu.style.display = "none";

  const butoane = zonaRaspunsuri.querySelectorAll("button");
  butoane.forEach(function (b) {
    b.disabled = true;
  });

  const intrebare = intrebari[indexCurent];

  if (alegere === intrebare.corect) {
    scor += 10;
    zonaMesaj.textContent = "Corect! +10 puncte";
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

  zonaScor.textContent = "Scor: " + scor;
  butonUrmatorul.style.display = "inline-block";
}
