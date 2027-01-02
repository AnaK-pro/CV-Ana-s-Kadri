// Fenêtre de choix de la langue (français / anglais) avant de télécharger le CV.
(function () {
    const modal = document.getElementById('cv-modal');
    if (!modal) return;
    const closeBtn = document.getElementById('cv-modal-close');
    let retour = null;

    function ouvrir() {
        retour = document.activeElement;
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        const premier = modal.querySelector('.cv-modal-btn');
        if (premier) premier.focus();
    }

    function fermer() {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (retour && retour.focus) retour.focus();
    }

    // Ouvre la fenêtre au clic sur un bouton de téléchargement.
    document.addEventListener('click', (e) => {
        const trigger = e.target.closest('.cv-download-trigger');
        if (trigger) {
            e.preventDefault();
            ouvrir();
        }
    });

    // Un clic sur « Français » ou « English » lance le téléchargement puis ferme la fenêtre.
    modal.querySelectorAll('.cv-modal-btn').forEach((b) =>
        b.addEventListener('click', () => setTimeout(fermer, 150)));

    closeBtn.addEventListener('click', fermer);
    modal.addEventListener('click', (e) => { if (e.target === modal) fermer(); });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) fermer();
    });
})();
