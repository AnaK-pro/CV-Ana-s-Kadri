// Galeries du portfolio : captures et vidéos d'écran de chaque programme, avec une explication par image.
// Les contenus sont dans galerie-donnees.js (objet GALERIES).
(function () {
    const modal = document.getElementById('gallery-modal');
    if (!modal || typeof GALERIES === 'undefined') return;

    const el = (id) => document.getElementById(id);
    const stageImg = el('gallery-img');
    let projet = null;
    let index = 0;
    let retour = null;

    function escapeHtml(text) {
        return String(text).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
    }

    function afficher(i) {
        const medias = projet.medias;
        index = (i + medias.length) % medias.length;
        const m = medias[index];
        stageImg.src = m.src;
        stageImg.alt = m.titre;
        el('gallery-badge').hidden = m.type !== 'video';
        el('gallery-counter').textContent = `${index + 1} / ${medias.length}${m.type === 'video' ? ' · vidéo' : ''}`;
        el('gallery-caption-title').textContent = m.titre;
        el('gallery-caption-text').textContent = m.texte;
        modal.querySelectorAll('.gallery-thumb').forEach((t, k) => {
            t.classList.toggle('active', k === index);
            if (k === index) t.scrollIntoView({ block: 'nearest', inline: 'center' });
        });
        // Image suivante préchargée : navigation fluide
        const suivante = medias[(index + 1) % medias.length];
        if (suivante) new Image().src = suivante.src;
    }

    function ouvrir(id, depart = 0) {
        projet = GALERIES[id];
        if (!projet) return;
        retour = document.activeElement;
        el('gallery-title').textContent = projet.titre;
        el('gallery-sub').textContent = projet.sousTitre;
        el('gallery-tech').innerHTML = projet.tech.map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join('');
        el('gallery-points').innerHTML = projet.points.map((p) => `<li>${escapeHtml(p)}</li>`).join('');
        el('gallery-thumbs').innerHTML = projet.medias.map((m, k) =>
            `<button class="gallery-thumb" data-index="${k}" aria-label="${escapeHtml(m.titre)}">` +
            `<img src="${m.mini}" alt="" loading="lazy">${m.type === 'video' ? '<span class="thumb-play">▶</span>' : ''}</button>`
        ).join('');
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        const sw = document.querySelector('.lang-switch');
        if (sw) sw.style.display = 'none';  // évite le conflit avec le bouton Fermer
        afficher(depart);
        el('gallery-close').focus();
    }

    function fermer() {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        stageImg.removeAttribute('src');
        const sw = document.querySelector('.lang-switch');
        if (sw) sw.style.display = '';
        if (retour) retour.focus();
    }

    document.addEventListener('click', (e) => {
        const bouton = e.target.closest('[data-gallery]');
        if (bouton) {
            e.preventDefault();
            ouvrir(bouton.getAttribute('data-gallery'));
            return;
        }
        const vignette = e.target.closest('.gallery-thumb');
        if (vignette) afficher(Number(vignette.dataset.index));
    });
    el('gallery-close').addEventListener('click', fermer);
    modal.querySelector('.gallery-nav.prev').addEventListener('click', () => afficher(index - 1));
    modal.querySelector('.gallery-nav.next').addEventListener('click', () => afficher(index + 1));
    modal.addEventListener('click', (e) => { if (e.target === modal) fermer(); });
    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('active')) return;
        if (e.key === 'Escape') fermer();
        if (e.key === 'ArrowRight') afficher(index + 1);
        if (e.key === 'ArrowLeft') afficher(index - 1);
    });

    // Glisser du doigt sur téléphone
    let x0 = null;
    el('gallery-stage').addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    el('gallery-stage').addEventListener('touchend', (e) => {
        if (x0 === null) return;
        const dx = e.changedTouches[0].clientX - x0;
        if (Math.abs(dx) > 40) afficher(index + (dx < 0 ? 1 : -1));
        x0 = null;
    });
})();

// Bouton « Description » des fiches : déroule ou replie le texte et les points forts.
document.addEventListener('click', (e) => {
    const toggle = e.target.closest('.desc-toggle');
    if (!toggle) return;
    const details = toggle.nextElementSibling;
    if (!details || !details.classList.contains('project-details')) return;
    const ouvert = details.hasAttribute('hidden');
    details.toggleAttribute('hidden', !ouvert);
    toggle.setAttribute('aria-expanded', String(ouvert));
    toggle.querySelector('.desc-toggle-label').textContent = ouvert ? 'Masquer la description' : 'Description';
});
