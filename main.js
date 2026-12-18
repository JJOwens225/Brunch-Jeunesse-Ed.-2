const nom = "Brunch Jeunesse";

const initials = nom
  .split(" ")
  .map((n) => {
    return n[0];
  })
  .join("");

const CONFIG = {
  nom: nom,
  edition: "Édition 2",
  initiales: initials,
  hashtag: "#BrunchJeunesseEd2",

  dateJour: "2026-12-26T14:00:00", // date et heure du compte à rebours
  dateTexte: "Samedi 26 décembre 2026",
  heure: "14h00",

  accueilPhrase:
    "Une journée de partage, de rires et de cadeaux pour clore l'année en beauté.",
  boutonOuvrir: "Ouvrir notre invitation",

  inspiration: {
    titre: "Notre inspiration",
    etapes: [
      {
        titre: "L'idée",
        texte:
          "Dans l'esprit de donner une connotation plus conviviale à notre jeunesse durant ce mandat, nous avons eu l'idée d'organiser un brunch de fin d'année en vue de clore chaque année ecclésiastique en beauté.",
      },
      {
        titre: "L'engouement",
        texte:
          "L'engouement s'est fait sentir et aujourd'hui nous avons décidé d'en faire un événement annuel, avec une connotation innovante à chaque fois.",
      },
      {
        titre: "Cette année",
        texte:
          "Cette année, l'innovation est de permettre à chaque participant de s'offrir mutuellement des cadeaux.",
      },
    ],
  },

  galerieTitre: "Galerie",
  galerie: [
    "photos/photo-1.jpeg",
    "photos/photo-2.jpeg",
    "photos/photo-3.jpeg",
    "photos/photo-4.jpeg",
  ],

  programme: {
    titre: "Le programme",
    moments: [
      {
        heure: "14h00",
        texte: "Accueil et installation des participants",
      },
      {
        heure: "15h – 15h45",
        texte: "Prière d'aplanissement et discours d'ouverture de la PCO",
      },
      { heure: "16h00", texte: "Enseignement" },
      { heure: "17h00", texte: "Repas, causeries et débats" },
      {
        heure: "18h00",
        texte: "Échange de cadeaux et jeux d'invisibilité",
      },
      {
        heure: "19h00",
        texte:
          "Mot de fin de la présidente de la jeunesse et ouverture du bal de fin d'année",
      },
    ],
  },

  lieu: {
    titre: "Le lieu",
    nom: "Église Méthodiste Canaan Akeikoi Extension",
    adresse: "Akeikoi, Abobo, Abidjan, Côte d'Ivoire",
    requeteCarte: "Église Méthodiste Canaan Akeikoi Extension, Abobo, Abidjan",
    boutonItineraire: "Ouvrir l'itinéraire",
  },

  tenue: {
    titre: "Tenue",
    texte:
      "Le dress code de la journée : marron, orange et blanc. Choisissez l'une de ces couleurs, ou mariez-les.",
    couleurs: [
      { nom: "Marron foncé", hex: "#3B2314" },
      { nom: "Orange", hex: "#D9731A" },
      { nom: "Blanc", hex: "#FFFFFF" },
    ],
  },

  presence: {
    titre: "Confirmer ma présence",
    texte: "Merci de nous répondre avant le 25 décembre 2026.",
    bouton: "Je confirme ma présence",
    lien: "https://docs.google.com/forms/d/e/1FAIpQLSd3U6TlJ8LRINt2LsGPaG0QNEyYy-JOZTs_yS54PE34i126Jw/viewform?usp=dialog", // ← colle ici le lien de ton formulaire
  },

  pied: "Merci de partager ce moment convivial avec nous",
};

const C = CONFIG,
  $ = (s) => document.querySelector(s);
const reduit = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Textes simples */
document
  .querySelectorAll("[data-t]")
  .forEach((el) => (el.textContent = C[el.dataset.t]));
document.title = C.nom + " – " + C.edition;

/* Titres : mot par mot */
const titres = {
  "t-insp": C.inspiration.titre,
  "t-gal": C.galerieTitre,
  "t-prog": C.programme.titre,
  "t-lieu": C.lieu.titre,
  "t-tenue": C.tenue.titre,
  "t-pres": C.presence.titre,
};
for (const id in titres) {
  $("#" + id).innerHTML = titres[id]
    .split(" ")
    .map((m, i) => `<span class="mot" style="--i:${i}">${m}</span>`)
    .join(" ");
}

/* Frise */
$("#frise").insertAdjacentHTML(
  "beforeend",
  C.inspiration.etapes
    .map(
      (e) =>
        `<div class="etape apparait"><h3>${e.titre}</h3><p>${e.texte}</p></div>`,
    )
    .join(""),
);

/* Galerie */
$("#photos").innerHTML = C.galerie
  .map(
    (src, i) =>
      `<div class="photo apparait"><img src="${src}" alt="Photo ${i + 1} de la galerie" loading="lazy"></div>`,
  )
  .join("");

/* Programme */
$("#moments").innerHTML = C.programme.moments
  .map(
    (m) =>
      `<div class="moment apparait"><span class="inter">${m.heure}</span><p>${m.texte}</p></div>`,
  )
  .join("");

/* Lieu */
$("#lieu-nom").textContent = C.lieu.nom;
$("#lieu-adr").textContent = C.lieu.adresse;
$("#carte").src =
  "https://maps.google.com/maps?q=" +
  encodeURIComponent(C.lieu.requeteCarte) +
  "&z=16&output=embed";
$("#itineraire").href =
  "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent(C.lieu.requeteCarte);
$("#itineraire").textContent = C.lieu.boutonItineraire;

/* Tenue */
$("#tenue-txt").textContent = C.tenue.texte;
$("#pastilles").innerHTML = C.tenue.couleurs
  .map(
    (c) =>
      `<div class="pastille"><i style="background:${c.hex}"></i><span>${c.nom}</span></div>`,
  )
  .join("");

/* Présence */
$("#pres-txt").textContent = C.presence.texte;
$("#pres-btn").textContent = C.presence.bouton;
$("#pres-btn").href = C.presence.lien;

/* Compte à rebours */
const cible = new Date(C.dateJour).getTime();
function tic() {
  let d = Math.max(0, cible - Date.now());
  const j = Math.floor(d / 864e5);
  d %= 864e5;
  const h = Math.floor(d / 36e5);
  d %= 36e5;
  const m = Math.floor(d / 6e4);
  const s = Math.floor((d % 6e4) / 1e3);
  $("#cj").textContent = j;
  $("#ch").textContent = String(h).padStart(2, "0");
  $("#cm").textContent = String(m).padStart(2, "0");
  $("#cs").textContent = String(s).padStart(2, "0");
}
tic();
setInterval(tic, 1000);

/* Apparition au défilement */
const io = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        e.target.querySelectorAll(".mot").forEach((m) => m.classList.add("in"));
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.18, rootMargin: "0px 0px -6% 0px" },
);
document.querySelectorAll(".apparait, .words").forEach((el) => io.observe(el));

/* Défilement : frise qui se dessine + profondeur de la galerie */
const frise = $("#frise"),
  imgs = [...document.querySelectorAll(".photo")];
let tick = false;
function maj() {
  tick = false;
  const vh = innerHeight;
  const r = frise.getBoundingClientRect();
  frise.style.setProperty(
    "--p",
    Math.min(1, Math.max(0, (vh * 0.75 - r.top) / r.height)).toFixed(3),
  );
  if (reduit) return;
  imgs.forEach((p) => {
    const b = p.getBoundingClientRect();
    const t = (b.top + b.height / 2 - vh / 2) / vh; // -1 → 1
    p.firstElementChild.style.transform = `translateY(${(t * -38).toFixed(1)}px) scale(1.04)`;
  });
}
addEventListener(
  "scroll",
  () => {
    if (!tick) {
      tick = true;
      requestAnimationFrame(maj);
    }
  },
  { passive: true },
);
addEventListener("resize", maj);
maj();

/* Ouverture de l'enveloppe */
$("#ouvrir").addEventListener("click", () => {
  const o = $("#ouverture"),
    env = $("#env");
  $("#ouvrir").disabled = true;
  const attente = reduit ? 0 : 1;
  env.classList.add("ouvert");
  o.classList.add("ouvert");
  setTimeout(() => $("#rabat").classList.add("derriere"), 600 * attente);
  setTimeout(() => env.classList.add("grand"), 1700 * attente);
  setTimeout(
    () => {
      o.classList.add("fin");
      document.body.classList.remove("verrouille");
      scrollTo(0, 0);
      maj();
    },
    3100 * attente + (reduit ? 0 : 0),
  );
  setTimeout(() => o.remove(), 3100 * attente + 1600);
});
