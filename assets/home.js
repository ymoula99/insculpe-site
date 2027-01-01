// INSCULPE — homepage : la demande qui traverse les couches, puis le rail des cartes.

const calme = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const pause = (ms) => new Promise((r) => setTimeout(r, calme ? 0 : ms));

// ── 1. Le bien, couche par couche ─────────────────────────────
(function () {
  const stage = document.getElementById('stage');
  const demo = document.getElementById('demo');
  if (!stage || !demo) return;

  const ORDRE = ['lieux', 'inventaire', 'personnes', 'regles', 'demandes', 'carnet'];
  const SCENARIOS = {
    maison: {
      message: 'La moquette de la chambre est à nettoyer.',
      reponse: 'Nettoyage de la moquette : 480 €, prix ferme, jeudi à 9 h. Je confirme ?',
      cible: { room: 'chambre', eq: 'moquette', who: 'proprio' },
      detail: {
        lieux: 'Chambre, 2ᵉ étage',
        inventaire: 'Moquette en laine, 28 m², posée en 2021',
        personnes: 'Vous décidez, votre assistante suit',
        regles: 'Votre accord au-delà de 300 €',
        demandes: 'Nettoyage à 480 €, jeudi à 9 h',
        carnet: 'Noté au carnet de la maison',
      },
    },
    studio: {
      message: 'Plus de chauffage depuis hier soir.',
      reponse: 'Bien reçu. Un chauffagiste passe demain entre 8 h et 10 h. C\'est à la charge du propriétaire, il est prévenu.',
      cible: { room: 'cuisine', eq: 'chaudiere', who: 'occupant' },
      detail: {
        lieux: 'Cuisine, studio Paris 9ᵉ',
        inventaire: 'Chaudière gaz de 2009, hors garantie',
        personnes: 'Signalé par la locataire',
        regles: 'Équipement usé : à la charge du propriétaire',
        demandes: 'Chauffagiste prévenu, demain 8 h',
        carnet: 'Gravé au carnet du studio',
      },
    },
    immeuble: {
      message: 'L\'interphone du hall ne marche plus.',
      reponse: 'Merci du signalement. C\'est couvert par le contrat d\'entretien de l\'immeuble : un technicien passe aujourd\'hui.',
      cible: { room: 'entree', eq: 'interphone', who: 'pro' },
      detail: {
        lieux: 'Hall, parties communes',
        inventaire: 'Interphone, sous contrat d\'entretien',
        personnes: 'Signalé par un copropriétaire',
        regles: 'Couvert par le contrat : rien à valider',
        demandes: 'Technicien attendu aujourd\'hui',
        carnet: 'Gravé au carnet de l\'immeuble',
      },
    },
  };

  const plates = Object.fromEntries([...stage.querySelectorAll('.plate')].map((p) => [p.dataset.layer, p]));
  const labels = Object.fromEntries([...stage.querySelectorAll('.labels li')].map((l) => [l.dataset.layer, l]));
  const readout = document.getElementById('readout');
  const msgIn = document.getElementById('msgIn');
  const msgOut = document.getElementById('msgOut');
  const tabs = [...demo.querySelectorAll('.tab')];

  let tour = 0;          // jeton : toute séquence plus ancienne s'arrête
  let auto = true;       // l'enchaînement automatique cesse au premier clic
  let visible = true;

  function eteindre() {
    stage.querySelectorAll('.is-on, .is-seen, .is-lit').forEach((e) => e.classList.remove('is-on', 'is-seen', 'is-lit'));
    Object.values(labels).forEach((l) => { l.querySelector('span').textContent = ''; });
    readout.querySelector('b').textContent = '';
    readout.querySelector('span').textContent = '';
  }

  function allumer(couche, sc) {
    const plate = plates[couche];
    const label = labels[couche];
    stage.querySelectorAll('.is-on').forEach((e) => { e.classList.remove('is-on'); e.classList.add('is-seen'); });
    plate.classList.add('is-on');
    label.classList.add('is-on');
    const detail = sc.detail[couche].replace(/ (€|h\b|m²|:)/g, '\u00a0$1');   // pas d'unité orpheline en fin de ligne
    label.querySelector('span').textContent = detail;
    readout.querySelector('b').textContent = label.querySelector('b').textContent;
    readout.querySelector('span').textContent = detail;

    const sel = {
      lieux: `[data-room="${sc.cible.room}"]`,
      inventaire: `[data-eq="${sc.cible.eq}"]`,
      personnes: `[data-who="${sc.cible.who}"]`,
      demandes: '.ticket--new, .ticket-lines',
      carnet: '.engrave',
    }[couche];
    if (sel) plate.querySelectorAll(sel).forEach((e) => e.classList.add('is-lit'));
  }

  async function jouer(cle) {
    const moi = ++tour;
    const sc = SCENARIOS[cle];
    const vivant = () => moi === tour;

    tabs.forEach((t) => {
      const on = t.dataset.sc === cle;
      t.classList.toggle('is-on', on);
      t.setAttribute('aria-pressed', on);
    });
    eteindre();
    msgOut.classList.add('is-off');
    msgOut.textContent = sc.reponse;

    // le message s'écrit
    demo.classList.add('is-typing');
    if (calme) {
      msgIn.textContent = sc.message;
    } else {
      msgIn.textContent = '';
      for (const lettre of sc.message) {
        if (!vivant()) return;
        msgIn.textContent += lettre;
        await pause(26);
      }
    }
    await pause(350);
    if (!vivant()) return;
    demo.classList.remove('is-typing');

    // il traverse les six couches, de bas en haut
    for (const couche of ORDRE) {
      if (!vivant()) return;
      allumer(couche, sc);
      await pause(couche === 'carnet' ? 1100 : 820);
    }
    if (!vivant()) return;
    msgOut.classList.remove('is-off');

    // puis l'exemple suivant, tant que personne n'a pris la main
    await pause(5200);
    if (!vivant() || !auto || calme || !visible) return;
    const cles = Object.keys(SCENARIOS);
    jouer(cles[(cles.indexOf(cle) + 1) % cles.length]);
  }

  tabs.forEach((t) => t.addEventListener('click', () => { auto = false; jouer(t.dataset.sc); }));

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: .2 }).observe(stage);
  }

  // assemblage de la pile, puis première démonstration
  if (calme) {
    stage.classList.add('is-ready');
    jouer('maison');
  } else {
    stage.classList.add('is-pre');
    requestAnimationFrame(() => requestAnimationFrame(async () => {
      stage.classList.remove('is-pre');
      await pause(1150);
      stage.classList.add('is-ready');
      if (tour === 0) jouer('maison');   // un clic pendant l'assemblage garde la main
    }));
  }
})();

// ── 2. Le rail des six couches ────────────────────────────────
(function () {
  const rail = document.getElementById('rail');
  const prev = document.getElementById('railPrev');
  const next = document.getElementById('railNext');
  if (!rail || !prev || !next) return;
  const pas = () => rail.querySelector('.carte').getBoundingClientRect().width + 18;
  const etat = () => {
    prev.disabled = rail.scrollLeft <= 4;
    next.disabled = rail.scrollLeft >= rail.scrollWidth - rail.clientWidth - 4;
  };
  prev.addEventListener('click', () => rail.scrollBy({ left: -pas(), behavior: calme ? 'auto' : 'smooth' }));
  next.addEventListener('click', () => rail.scrollBy({ left: pas(), behavior: calme ? 'auto' : 'smooth' }));
  rail.addEventListener('scroll', etat, { passive: true });
  window.addEventListener('resize', etat);
  etat();
})();

document.getElementById('year').textContent = new Date().getFullYear();
