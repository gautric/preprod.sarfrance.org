/* Page de partage d'un événement (layouts/activites/evenement.html) :
   redirige le visiteur vers la carte de l'événement sur la page agenda.
   Les robots de LinkedIn et de X n'exécutent pas ce script : ils lisent les
   balises Open Graph de la page de partage, qui donnent l'aperçu du lien.
   location.replace() évite de laisser la page de partage dans l'historique,
   pour que le bouton « Précédent » ramène au réseau social. */
(function () {
    'use strict';
    var page = document.querySelector('.event-page[data-redirect]');
    if (!page) return;
    window.location.replace(new URL(page.dataset.redirect, window.location.href).href);
})();
