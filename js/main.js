'use strict';

// ============================================================
// Utilitaires
// ============================================================

async function chargerNumeros() {
  const rep = await fetch('data/numeros.json');
  if (!rep.ok) throw new Error('Impossible de charger data/numeros.json (HTTP ' + rep.status + ')');
  return rep.json();
}

function trierParDate(numeros) {
  return [...numeros].sort((a, b) => new Date(b.date) - new Date(a.date));
}

function getAnnee(dateStr) {
  return new Date(dateStr + 'T00:00:00').getFullYear();
}

function formaterDate(dateStr) {
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('fr-FR', {
    month: 'long',
    year: 'numeric'
  });
}

function escHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function rotationAleatoire() {
  return ((Math.random() * 8) - 4).toFixed(2) + 'deg';
}

// ============================================================
// Construction des cartes de couverture
// ============================================================

function creerCarteNumero(num) {
  const card = document.createElement('article');
  card.className = 'carte-numero';
  card.style.setProperty('--rotation', rotationAleatoire());

  const dateStr = formaterDate(num.date);
  const altText = `Couverture de L'Ensimien n°${num.numero}, ${dateStr}`;

  const img = document.createElement('img');
  img.className = 'carte-couverture';
  img.src = num.couverture;
  img.alt = altText;
  img.loading = 'lazy';
  img.onerror = () => {
    img.src = 'assets/couvertures/placeholder.svg';
    img.onerror = null;
  };

  const body = document.createElement('div');
  body.className = 'carte-body';
  body.innerHTML =
    `<span class="carte-edition">${escHtml('N°' + num.numero + (num.theme ? ' — ' + num.theme : ''))}</span>` +
    `<span class="carte-date">${escHtml(dateStr)}</span>`;

  const actions = document.createElement('div');
  actions.className = 'carte-actions';
  const dl = document.createElement('a');
  dl.className = 'btn btn-telechargement';
  dl.href = num.pdf;
  dl.download = '';
  dl.setAttribute('aria-label', `Télécharger L'Ensimien n°${num.numero} en PDF`);
  dl.textContent = '↓ Télécharger PDF';
  actions.appendChild(dl);

  card.appendChild(img);
  card.appendChild(body);
  card.appendChild(actions);
  return card;
}

// ============================================================
// Marquee
// ============================================================

function construireMarquee(numeros) {
  const items = numeros.map(n => {
    const theme = n.theme ? ` — ${n.theme}` : '';
    return `<span class="marquee-item">N°${n.numero}${theme}<span class="marquee-sep" aria-hidden="true"> ★ </span></span>`;
  }).join('');
  // Duplication pour boucle sans saut visible
  return items + items;
}

// ============================================================
// Page : Accueil
// ============================================================

async function initAccueil() {
  let numeros;
  try {
    numeros = trierParDate(await chargerNumeros());
  } catch (e) {
    console.error(e);
    return;
  }

  // Hero — dernier numéro à la une
  const alaune = numeros.find(n => n.a_la_une) || numeros[0];
  if (alaune) {
    const heroImg    = document.getElementById('hero-img');
    const heroTitre  = document.getElementById('hero-titre');
    const heroMeta   = document.getElementById('hero-meta');
    const heroResume = document.getElementById('hero-resume');
    const heroDl     = document.getElementById('hero-dl');

    if (heroImg) {
      heroImg.src = alaune.couverture;
      heroImg.alt = `Couverture de L'Ensimien n°${alaune.numero}, ${formaterDate(alaune.date)}`;
      heroImg.onerror = () => {
        heroImg.src = 'assets/couvertures/placeholder.svg';
        heroImg.onerror = null;
      };
    }
    if (heroTitre) heroTitre.textContent = alaune.titre;
    if (heroMeta)  heroMeta.textContent  = `N°${alaune.numero} · ${formaterDate(alaune.date)}${alaune.theme ? ' · ' + alaune.theme : ''}`;
    if (heroResume) {
      if (alaune.resume) {
        heroResume.textContent = alaune.resume;
      } else {
        heroResume.hidden = true;
      }
    }
    if (heroDl) heroDl.href = alaune.pdf;
  }

  // Marquee
  const marqueeInner = document.querySelector('.marquee-inner');
  if (marqueeInner) {
    marqueeInner.innerHTML = construireMarquee(numeros.slice(0, 6));
  }

  // Grille des numéros récents (hors à la une, max 4)
  const grilleRecents = document.getElementById('grille-recents');
  if (grilleRecents) {
    const recents = numeros.filter(n => !n.a_la_une).slice(0, 4);
    if (recents.length > 0) {
      recents.forEach(n => grilleRecents.appendChild(creerCarteNumero(n)));
    } else {
      grilleRecents.innerHTML = '<p>Aucun autre numéro disponible pour l\'instant.</p>';
    }
  }
}

// ============================================================
// Page : Archives
// ============================================================

async function initArchives() {
  let numeros;
  try {
    numeros = trierParDate(await chargerNumeros());
  } catch (e) {
    console.error(e);
    const grille = document.getElementById('grille-archives');
    if (grille) grille.innerHTML = '<p>Impossible de charger les numéros. Vérifiez votre connexion.</p>';
    return;
  }

  // Compteur
  const compteur = document.getElementById('compteur-numeros');
  if (compteur) compteur.textContent = numeros.length;

  const grille = document.getElementById('grille-archives');
  const filtresConteneur = document.getElementById('filtres-annee');

  // Filtres par année
  if (filtresConteneur && grille) {
    const annees = [...new Set(numeros.map(n => getAnnee(n.date)))].sort((a, b) => b - a);

    const btnTous = creerBtnFiltre('Tous', true);
    btnTous.addEventListener('click', () => {
      setFiltreActif(filtresConteneur, btnTous);
      afficherGrille(numeros, grille);
    });
    filtresConteneur.appendChild(btnTous);

    annees.forEach(annee => {
      const btn = creerBtnFiltre(String(annee), false);
      btn.addEventListener('click', () => {
        setFiltreActif(filtresConteneur, btn);
        afficherGrille(numeros.filter(n => getAnnee(n.date) === annee), grille);
      });
      filtresConteneur.appendChild(btn);
    });

    afficherGrille(numeros, grille);
  }
}

function creerBtnFiltre(label, actif) {
  const btn = document.createElement('button');
  btn.className = 'filtre-btn' + (actif ? ' actif' : '');
  btn.textContent = label;
  btn.setAttribute('aria-pressed', actif ? 'true' : 'false');
  return btn;
}

function setFiltreActif(conteneur, btnActif) {
  conteneur.querySelectorAll('.filtre-btn').forEach(b => {
    const estActif = b === btnActif;
    b.classList.toggle('actif', estActif);
    b.setAttribute('aria-pressed', estActif ? 'true' : 'false');
  });
}

function afficherGrille(numeros, grille) {
  grille.innerHTML = '';
  if (numeros.length === 0) {
    grille.innerHTML = '<p style="grid-column: 1/-1;">Aucun numéro pour cette période.</p>';
    return;
  }
  numeros.forEach(n => grille.appendChild(creerCarteNumero(n)));
}

// ============================================================
// Page : Dernier numéro
// ============================================================

async function initNumeroActuel() {
  let numeros;
  try {
    numeros = trierParDate(await chargerNumeros());
  } catch (e) {
    console.error(e);
    return;
  }

  const alaune = numeros.find(n => n.a_la_une) || numeros[0];
  if (!alaune) return;

  const img     = document.getElementById('na-couverture');
  const meta    = document.getElementById('na-meta');
  const titre   = document.getElementById('na-titre');
  const resume  = document.getElementById('na-resume');
  const dlBtn   = document.getElementById('na-dl');
  const dlFb    = document.getElementById('na-dl-fallback');
  const iframe  = document.getElementById('na-iframe');

  const dateStr = formaterDate(alaune.date);

  if (img) {
    img.src = alaune.couverture;
    img.alt = `Couverture de L'Ensimien n°${alaune.numero}, ${dateStr}`;
    img.onerror = () => { img.src = 'assets/couvertures/placeholder.svg'; img.onerror = null; };
  }
  if (titre)  titre.textContent  = alaune.titre;
  if (meta)   meta.textContent   = `N°${alaune.numero} · ${dateStr}${alaune.theme ? ' — ' + alaune.theme : ''}`;
  if (resume) {
    if (alaune.resume) {
      resume.textContent = alaune.resume;
    } else {
      resume.hidden = true;
    }
  }
  if (dlBtn) dlBtn.href  = alaune.pdf;
  if (dlFb)  dlFb.href   = alaune.pdf;
  if (iframe) {
    iframe.src   = alaune.pdf;
    iframe.title = `Lecture de ${alaune.titre}`;
  }
}

// ============================================================
// Menu burger (mobile)
// ============================================================

function initMenu() {
  const btn = document.querySelector('.burger-btn');
  const nav = document.querySelector('.site-nav');
  if (!btn || !nav) return;

  btn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  document.addEventListener('click', e => {
    if (!btn.contains(e.target) && !nav.contains(e.target)) {
      nav.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
    }
  });

  // Fermer le menu lors d'un clic sur un lien
  nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      nav.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
}

// ============================================================
// Lien actif dans la navigation
// ============================================================

function marquerNavActive() {
  const chemin = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.site-nav a').forEach(a => {
    if (a.getAttribute('href') === chemin) {
      a.setAttribute('aria-current', 'page');
    }
  });
}

// ============================================================
// Point d'entrée — détection de la page via data-page
// ============================================================

(function () {
  initMenu();
  marquerNavActive();

  const page = document.body.dataset.page;
  if (page === 'accueil')        initAccueil();
  else if (page === 'archives')  initArchives();
  else if (page === 'numero-actuel') initNumeroActuel();
})();
