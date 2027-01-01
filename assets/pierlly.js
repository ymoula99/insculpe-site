/* Pierlly — interactions de la page d'accueil. Aucune dépendance. */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NS = 'http://www.w3.org/2000/svg';
  const insec = '\u00a0';
  const fine = '\u202f';
  const entier = (n) => Math.round(n).toLocaleString('fr-FR').replace(/\s/g, fine);

  /* ---------- Navigation et ouverture ---------- */
  const nav = $('nav');
  const surDefilement = () => nav.classList.toggle('est-detachee', scrollY > 8);
  addEventListener('scroll', surDefilement, { passive: true });
  surDefilement();
  requestAnimationFrame(() => requestAnimationFrame(() => $('heros').classList.add('est-pret')));
  $('an').textContent = new Date().getFullYear();

  /* ---------- Journée type (données fictives, partagées par le héros et le poste) ---------- */
  const JOURNEE = [
    { h: '06:12', type: 'Loyer encaissé', chiffre: '1 240 €', court: 'Appartement rue Oberkampf. Quittance envoyée au locataire.',
      origine: 'Banque, virement reçu', message: 'Virement de 1 240 €, « loyer décembre Oberkampf ».',
      action: 'Rapproché de l\'appel de loyer, quittance envoyée, relevé du propriétaire mis à jour.',
      regle: 'Montant et référence identiques à l\'appel : quittance automatique.', humain: false, qui: 'Traité par l\'IA, sans intervention' },
    { h: '07:48', type: 'Panne signalée', chiffre: '12 min', court: 'Chaudière, rue des Martyrs. Artisan réservé pour demain matin.',
      origine: 'Locataire, message écrit', message: '« Il n\'y a plus d\'eau chaude depuis hier soir. »',
      action: 'Trois questions et une photo, puis créneau réservé demain entre 8 h et 10 h. Propriétaire informé.',
      regle: 'Équipement sous contrat d\'entretien, aucun coût pour le bailleur : pas d\'accord à demander.', humain: false, qui: 'Traité par l\'IA, sans intervention' },
    { h: '09:05', type: 'Relance envoyée', chiffre: '6 jours', court: 'Retard de loyer, avenue de Saxe. Le locataire répond dans l\'heure.',
      origine: 'Échéancier, loyer non reçu', message: 'Loyer de décembre en retard de 6 jours, avenue de Saxe.',
      action: 'Relance courtoise envoyée. Le locataire annonce un virement pour le 12.',
      regle: 'Retard de moins de 10 jours : relance amiable. Au-delà, le dossier passe au gestionnaire.', humain: false, qui: 'Traité par l\'IA, sans intervention' },
    { h: '10:30', type: 'Conseil préparé', chiffre: '+ 1,4 %', court: 'Révision de loyer demandée. Calcul prêt, relu par la gestionnaire.',
      origine: 'Propriétaire, courriel', message: '« Puis-je augmenter le loyer au renouvellement du bail ? »',
      action: 'Calcul de la révision selon l\'indice et vérification du plafond applicable à l\'adresse. Réponse rédigée.',
      regle: 'Un conseil qui engage le bailleur est toujours relu avant envoi.', humain: true, qui: 'Relu et envoyé par la gestionnaire' },
    { h: '11:15', type: 'Devis reçu', chiffre: '640 €', court: 'Chauffe-eau à remplacer. Accord du propriétaire demandé.',
      origine: 'Artisan, devis', message: 'Devis de 640 € pour le remplacement d\'un chauffe-eau.',
      action: 'Devis comparé aux prix habituels, résumé envoyé au propriétaire avec une demande d\'accord.',
      regle: 'Dépense supérieure au seuil du mandat : accord du propriétaire et validation du gestionnaire.', humain: true, qui: 'Validé par le gestionnaire' },
    { h: '13:40', type: 'Dossier vérifié', chiffre: '4 dossiers', court: 'Candidats à la location, rue Oberkampf. Classement proposé.',
      origine: 'Candidat, dossier déposé', message: 'Quatrième dossier complet pour le deux-pièces à relouer.',
      action: 'Pièces contrôlées, revenus recoupés, dossiers classés avec les points à vérifier.',
      regle: 'Le choix d\'un locataire revient toujours à une personne.', humain: true, qui: 'Décision prise par la gestionnaire' },
    { h: '15:20', type: 'Pièce demandée', chiffre: '30 jours', court: 'Attestation d\'assurance bientôt expirée. Demande envoyée.',
      origine: 'Échéancier, document', message: 'L\'attestation d\'assurance habitation d\'un locataire expire dans 30 jours.',
      action: 'Demande envoyée au locataire, rappel programmé à quinze jours.',
      regle: 'Pièce obligatoire, échéance connue : demande automatique.', humain: false, qui: 'Traité par l\'IA, sans intervention' },
    { h: '17:05', type: 'Congé reçu', chiffre: '1 mois', court: 'Préavis enregistré. État des lieux proposé, annonce prête.',
      origine: 'Locataire, lettre de congé', message: '« Je quitte l\'appartement, je vous donne mon préavis. »',
      action: 'Date de fin calculée, deux créneaux d\'état des lieux proposés, annonce de relocation préparée.',
      regle: 'Durée du préavis tirée du bail et de la zone. La mise en ligne de l\'annonce attend un accord.', humain: false, qui: 'Traité par l\'IA, sans intervention' },
    { h: '21:30', type: 'Urgence', chiffre: '9 min', court: 'Fuite au plafond. Plombier d\'astreinte en route, gestionnaire prévenu.',
      origine: 'Locataire, message et photo', message: '« De l\'eau coule du plafond de la salle de bain. »',
      action: 'Consigne de couper l\'eau, plombier d\'astreinte envoyé, voisin du dessus et propriétaire prévenus.',
      regle: 'Dégât des eaux actif : intervention immédiate, et une personne est prévenue sans attendre.', humain: true, qui: 'Gestionnaire d\'astreinte prévenu' },
    { h: '23:50', type: 'Journal clos', chiffre: '10 actes', court: 'Journée inscrite au journal. Rien ne se modifie après coup.',
      origine: 'Système, clôture', message: 'Dix événements traités aujourd\'hui sur ce portefeuille.',
      action: 'Chaque acte est inscrit avec son auteur, sa règle et son heure, puis chaîné au précédent.',
      regle: 'Le journal ne s\'efface pas et ne se réécrit pas.', humain: false, qui: 'Traité par l\'IA, sans intervention' },
  ];
  const propre = (t) => t.replace(/ ([€%:;?!»])/g, insec + '$1').replace(/« /g, '«' + insec).replace(/(\d) (\d{3})/g, '$1' + fine + '$2').replace(/(\d) (h|min|jours|mois|dossiers|actes)\b/g, '$1' + insec + '$2');

  /* ---------- Héros : le registre défile ---------- */
  (() => {
  if (!($('registre'))) return;
  const registre = $('registre');
  let iReg = 0;
  const montrerRegistre = (e) => {
    $('regType').textContent = e.type;
    $('regHeure').textContent = e.h;
    $('regChiffre').textContent = propre(e.chiffre);
    $('regDetail').textContent = propre(e.court);
    const qui = $('regQui');
    qui.classList.toggle('humain', e.humain);
    qui.lastElementChild.textContent = e.qui;
  };
  if (!calme) {
    setInterval(() => {
      if (document.hidden) return;
      registre.classList.add('change');
      setTimeout(() => {
        iReg = (iReg + 1) % JOURNEE.length;
        montrerRegistre(JOURNEE[iReg]);
        registre.classList.remove('change');
      }, 380);
    }, 4200);
  }

  })();

  /* ---------- Le mur : économie d'une reprise ---------- */
  (() => {
  if (!($('rLots'))) return;
  const COUT_PERSONNE = 52000;
  const COMPLEMENT = 90;
  const AUTRES = 0.35;
  const TECH = 25;
  const COLS = 16;
  const RANGS = 15;
  const LB = 20, HB = 12, JOINT = 1.5;

  const construire = (svg) => {
    const pierres = [];
    for (let r = 0; r < RANGS; r++) {
      const decale = r % 2 === 1;
      for (let c = 0; c < COLS; c++) {
        const rect = document.createElementNS(NS, 'rect');
        let x = c * LB + (decale ? LB / 2 : 0);
        let w = LB - JOINT;
        if (decale && c === COLS - 1) w = LB / 2 - JOINT;
        rect.setAttribute('x', x);
        rect.setAttribute('y', (RANGS - 1 - r) * (HB + 1) );
        rect.setAttribute('width', w);
        rect.setAttribute('height', HB - JOINT + 1);
        rect.style.transition = 'fill .35s, opacity .35s';
        svg.appendChild(rect);
        pierres.push(rect);
      }
      if (decale) {
        const demi = document.createElementNS(NS, 'rect');
        demi.setAttribute('x', 0);
        demi.setAttribute('y', (RANGS - 1 - r) * (HB + 1));
        demi.setAttribute('width', LB / 2 - JOINT);
        demi.setAttribute('height', HB - JOINT + 1);
        demi.dataset.demi = r;
        demi.style.transition = 'fill .35s, opacity .35s';
        svg.appendChild(demi);
        pierres[pierres.length - COLS].demi = demi;
      }
    }
    return pierres;
  };
  const murAvant = construire($('murAvant'));
  const murApres = construire($('murApres'));

  const peindre = (pierres, nb, unite, parPersonne, accent) => {
    const tons = ['#E6E2DA', '#CFCAC0'];
    pierres.forEach((rect, i) => {
      const visible = i < nb;
      const groupe = Math.floor((i * unite) / parPersonne);
      const fill = !visible ? 'transparent' : groupe === 0 ? accent : tons[groupe % 2];
      rect.style.fill = fill;
      if (rect.demi) rect.demi.style.fill = fill;
    });
  };

  const champs = { lots: $('rLots'), hono: $('rHono'), avant: $('rAvant'), apres: $('rApres'), mult: $('rMult') };
  const euros = (n) => (n >= 1e6 ? (n / 1e6).toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + insec + 'M€' : entier(n / 1000) + insec + 'k€');
  const pct = (n) => Math.round(n * 100) + insec + '%';

  const calculer = () => {
    const lots = +champs.lots.value, hono = +champs.hono.value, avant = +champs.avant.value, mult = +champs.mult.value;
    const apres = +champs.apres.value;
    Object.values(champs).forEach((c) => c.style.setProperty('--p', ((c.value - c.min) / (c.max - c.min)) * 100 + '%'));

    $('oLots').textContent = entier(lots);
    $('oHono').textContent = entier(hono) + insec + '€';
    $('oAvant').textContent = entier(avant);
    $('oApres').textContent = entier(apres);
    $('oMult').textContent = mult.toLocaleString('fr-FR', { minimumFractionDigits: 1 }) + insec + 'fois';

    const revenu = lots * (hono + COMPLEMENT);
    const persAvant = lots / avant, persApres = lots / apres;
    const resAvant = revenu * (1 - AUTRES) - persAvant * COUT_PERSONNE;
    const resApres = revenu * (1 - AUTRES) - persApres * COUT_PERSONNE - lots * TECH;
    const prix = lots * hono * mult;

    const unite = [5, 10, 25, 50, 100].find((u) => lots / u <= COLS * RANGS);
    const nb = Math.round(lots / unite);
    peindre(murAvant, nb, unite, avant, '#1B1B1F');
    peindre(murApres, nb, unite, apres, '#6B1E2E');
    $('uAvant').textContent = $('uApres').textContent = '1 pierre = ' + unite + ' lots';
    $('pAvant').textContent = entier(Math.max(1, persAvant));
    $('pApres').textContent = entier(Math.max(1, persApres));

    $('bHono').textContent = euros(revenu);
    $('bPrix').textContent = euros(prix);
    $('bMarge').textContent = pct(resAvant / revenu) + ' puis ' + pct(resApres / revenu);
    $('bRetour').textContent = resApres > 0 ? (prix / resApres).toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + insec + 'fois' : 'non rentable';
  };
  Object.values(champs).forEach((c) => c.addEventListener('input', calculer));
  calculer();

  })();

  /* ---------- Le poste : une journée, heure par heure ---------- */
  (() => {
  if (!($('frise'))) return;
  const frise = $('frise'), bloc = $('evenement');
  let iJour = 0, auto = null, touche = false;
  const minutes = (h) => +h.slice(0, 2) * 60 + +h.slice(3);
  const reperes = JOURNEE.map((e, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.style.left = (minutes(e.h) / 1440) * 100 + '%';
    b.className = e.humain ? 'humain' : '';
    b.setAttribute('aria-label', e.h + ', ' + e.type);
    b.addEventListener('click', () => { arreter(); aller(i); });
    frise.appendChild(b);
    return b;
  });

  const remplir = (i) => {
    const e = JOURNEE[i];
    $('jHeure').textContent = e.h;
    $('jOrigine').textContent = e.origine;
    $('jMessage').textContent = propre(e.message);
    $('jAction').textContent = propre(e.action);
    $('jRegle').textContent = propre(e.regle);
    const qui = $('jQui');
    qui.textContent = e.qui;
    qui.className = e.humain ? 'humain' : '';
    const vus = JOURNEE.slice(0, i + 1);
    $('jHumain').textContent = vus.filter((x) => x.humain).length;
    $('jIA').textContent = vus.filter((x) => !x.humain).length;
    reperes.forEach((b, k) => {
      b.classList.toggle('passe', k < i);
      if (k === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
  };
  const aller = (i) => {
    iJour = (i + JOURNEE.length) % JOURNEE.length;
    if (calme) return remplir(iJour);
    bloc.classList.add('change');
    setTimeout(() => { remplir(iJour); bloc.classList.remove('change'); }, 240);
  };
  const arreter = () => { touche = true; clearInterval(auto); auto = null; };
  $('jPrec').addEventListener('click', () => { arreter(); aller(iJour - 1); });
  $('jSuiv').addEventListener('click', () => { arreter(); aller(iJour + 1); });
  remplir(0);

  if (!calme && 'IntersectionObserver' in window) {
    new IntersectionObserver((vues) => {
      const visible = vues[0].isIntersecting;
      if (visible && !auto && !touche) auto = setInterval(() => aller(iJour + 1), 3600);
      if (!visible && auto) { clearInterval(auto); auto = null; }
    }, { threshold: 0.4 }).observe($('poste'));
  }

  })();

  /* ---------- Propriétaires : ce qui ne vous arrive pas ---------- */
  (() => {
    const c = { loyer: $('fLoyer'), vac: $('fVac'), rot: $('fRot'), rev: $('fRev'), hono: $('fHono') };
    if (!c.loyer) return;
    const INDICE = 0.0157;
    const eur = (n) => entier(n) + insec + '€';
    const barre = $('fBarre');
    const maj = () => {
      Object.values(c).forEach((x) => x.style.setProperty('--p', ((x.value - x.min) / (x.max - x.min)) * 100 + '%'));
      const loyer = +c.loyer.value, sem = +c.vac.value, rot = +c.rot.value, ans = +c.rev.value, taux = +c.hono.value / 100;
      const annuel = loyer * 12;
      const vacance = (annuel / 52) * sem / rot;
      const revision = annuel * (Math.pow(1 + INDICE, ans) - 1);
      const honoraires = (annuel - vacance) * taux;
      const cache = vacance + revision;
      const total = annuel + revision;
      $('foLoyer').textContent = eur(loyer);
      $('foVac').textContent = sem;
      $('foRot').textContent = rot + insec + (rot > 1 ? 'ans' : 'an');
      $('foRev').textContent = ans;
      $('foHono').textContent = (taux * 100).toLocaleString('fr-FR') + insec + '%';
      $('fTheo').textContent = eur(total);
      $('fMVac').textContent = eur(vacance);
      $('fMRev').textContent = eur(revision);
      $('fMHono').textContent = eur(honoraires);
      $('fCache').textContent = eur(cache);
      const r = honoraires ? cache / honoraires : 0;
      $('fRapport').textContent = cache < 1 ? 'Rien à signaler sur ces deux lignes.'
        : r >= 1.15 ? 'Plus que vos honoraires de gestion.'
        : r >= 0.85 ? 'Autant que vos honoraires de gestion.'
        : 'Soit ' + Math.round(r * 100) + insec + '% de vos honoraires de gestion.';
      const part = (n) => (n / total) * 100 + '%';
      barre.querySelector('.hono').style.flexBasis = part(honoraires);
      barre.querySelector('.rev').style.flexBasis = part(revision);
      barre.querySelector('.vac').style.flexBasis = part(vacance);
    };
    Object.values(c).forEach((x) => x.addEventListener('input', maj));
    maj();
  })();

  /* ---------- Le duel : la même panne, des deux côtés ---------- */
  (() => {
    const curseur = $('dTemps');
    if (!curseur) return;
    const QUAND = ['vendredi, 19 h 40', 'vendredi, 20 h', 'samedi, 9 h', 'samedi, 11 h', 'lundi, 9 h', 'lundi, 15 h', 'mercredi, 10 h', 'jeudi, 14 h', 'le vendredi suivant'];
    const A = [
      [0, 'Ven. 19 h 40', 'Le locataire appelle. Répondeur : l\'agence rouvre lundi à 9 h.'],
      [4, 'Lun. 9 h', 'Le message est écouté. Le gestionnaire rappelle le locataire.'],
      [5, 'Lun. 15 h', 'Une demande de devis part chez un chauffagiste.'],
      [6, 'Mer. 10 h', 'Le devis arrive. Il vous est transmis par courriel.'],
      [7, 'Jeu. 14 h', 'Vous donnez votre accord. L\'intervention est planifiée.'],
      [8, 'Ven. suivant', 'La chaudière est réparée.', true],
    ];
    const B = [
      [0, 'Ven. 19 h 42', 'Réponse au locataire. Trois questions, une photo de la chaudière.'],
      [1, 'Ven. 19 h 50', 'Panne identifiée. Chaudière sous contrat d\'entretien : aucun accord à vous demander.'],
      [1, 'Ven. 19 h 55', 'Chauffagiste réservé pour samedi, 9 h. Vous recevez un message.'],
      [2, 'Sam. 9 h', 'Intervention. Photo avant, photo après.'],
      [3, 'Sam. 11 h', 'La chaudière est réparée. L\'acte figure sur votre relevé.', true],
    ];
    const monter = (liste, pas) => pas.map(([t, quand, texte]) => {
      const li = document.createElement('li');
      li.innerHTML = '<time></time><span></span>';
      li.firstChild.textContent = propre(quand);
      li.lastChild.textContent = propre(texte);
      liste.appendChild(li);
      return li;
    });
    const lisA = monter($('dPasA'), A), lisB = monter($('dPasB'), B);
    const peindreVoie = (pas, lis, etat, t) => {
      let dernier = -1;
      pas.forEach(([quand], i) => { if (quand <= t) dernier = i; });
      lis.forEach((li, i) => { li.classList.toggle('avenir', i > dernier); li.classList.toggle('actuel', i === dernier); });
      const resolu = !!pas[dernier][3];
      etat.textContent = resolu ? 'Réparé' : 'Sans eau chaude';
      etat.classList.toggle('resolu', resolu);
    };
    const maj = () => {
      const t = +curseur.value;
      curseur.style.setProperty('--p', (t / 8) * 100 + '%');
      $('dQuand').textContent = propre(QUAND[t]);
      peindreVoie(A, lisA, $('dEtatA'), t);
      peindreVoie(B, lisB, $('dEtatB'), t);
    };
    let auto = null;
    const stop = () => { clearInterval(auto); auto = 'fini'; };
    ['pointerdown', 'keydown'].forEach((e) => curseur.addEventListener(e, stop));
    curseur.addEventListener('input', maj);
    maj();
    if (!calme && 'IntersectionObserver' in window) {
      new IntersectionObserver((vues, obs) => {
        if (!vues[0].isIntersecting || auto) return;
        obs.disconnect();
        auto = setInterval(() => {
          if (+curseur.value >= 8) return stop();
          curseur.value = +curseur.value + 1; maj();
        }, 1500);
      }, { threshold: 0.5 }).observe($('duel'));
    }
  })();

  /* ---------- Agences : fourchette de marché ---------- */
  (() => {
    const lots = $('eLots'), hono = $('eHono');
    if (!lots) return;
    const k = (n) => (n >= 1e6 ? (n / 1e6).toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + insec + 'M€' : entier(n / 1000) + insec + 'k€');
    const maj = () => {
      [lots, hono].forEach((c) => c.style.setProperty('--p', ((c.value - c.min) / (c.max - c.min)) * 100 + '%'));
      const base = lots.value * hono.value;
      $('eoLots').textContent = entier(+lots.value);
      $('eoHono').textContent = entier(+hono.value) + insec + '€';
      $('eBase').textContent = k(base);
      $('eFourchette').textContent = k(base * 2.3) + ' à ' + k(base * 3);
    };
    [lots, hono].forEach((c) => c.addEventListener('input', maj));
    maj();
  })();

  /* ---------- Le joint : le P répété comme un appareil de pierre ---------- */
  const joint = $('joint');
  const pas = 100, haut = 140, echelle = 0.36;
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 6; c++) {
      const x = c * pas + (r % 2 ? pas / 2 : 0), y = r * haut + 8;
      const vif = r === 1 && c === 3;
      const g = document.createElementNS(NS, 'g');
      g.setAttribute('transform', `translate(${x} ${y}) scale(${echelle})`);
      g.innerHTML = `<rect width="40" height="234" fill="${vif ? '#E6E2DA' : '#2A2A2F'}"/><path d="M58 0h44.5a83.5 83.5 0 0 1 0 167H58z" fill="${vif ? '#E6E2DA' : '#2A2A2F'}"/>` +
        `<path d="M58 27h23.5a56.5 56.5 0 0 1 0 113H58z" fill="${vif ? '#6B1E2E' : '#1B1B1F'}"/>`;
      joint.appendChild(g);
    }
  }
})();
