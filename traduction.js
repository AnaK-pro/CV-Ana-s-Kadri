// Traduction FR / ENG du site. Chaque élément traduisible porte son texte anglais dans data-en ;
// le texte français reste dans la page. Le bouton FR/ENG échange les deux. Choix mémorisé.
(function () {
    'use strict';
    const KEY = 'cv-lang';

    // Au premier passage, on mémorise le texte français d'origine de chaque élément marqué.
    function snapshotFr() {
        document.querySelectorAll('[data-en]').forEach((el) => {
            if (el.dataset.fr === undefined) el.dataset.fr = el.innerHTML;
        });
    }

    function apply(lang) {
        document.querySelectorAll('[data-en]').forEach((el) => {
            const fr = el.dataset.fr ?? el.innerHTML;
            el.innerHTML = lang === 'en' ? el.dataset.en : fr;
        });
        document.documentElement.lang = lang === 'en' ? 'en' : 'fr';
        document.querySelectorAll('.lang-btn').forEach((b) =>
            b.classList.toggle('active', b.dataset.lang === lang));
        // La galerie relit ses données traduites à la prochaine ouverture.
        if (window.setGalerieLang) window.setGalerieLang(lang);
        try { localStorage.setItem(KEY, lang); } catch (e) { /* navigation privée */ }
    }

    document.addEventListener('DOMContentLoaded', () => {
        snapshotFr();
        document.querySelectorAll('.lang-btn').forEach((b) =>
            b.addEventListener('click', () => apply(b.dataset.lang)));
        let saved = 'fr';
        try { saved = localStorage.getItem(KEY) || 'fr'; } catch (e) { /* ignore */ }
        if (saved === 'en') apply('en');
    });
})();
