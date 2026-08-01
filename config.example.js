/**
 * Site Configuration
 * Zentrale Stelle für alle personenbezogenen / individuellen Daten.
 * Diese Datei NICHT ins öffentliche Repo/Deployment committen, wenn die
 * Seite anonym bleiben soll - stattdessen lokal ausfüllen oder per
 * Build-/Deploy-Prozess (z.B. .env, Secret) einspielen.
 */
const SITE_CONFIG = {
    // Vollständiger Name, wird in Titel, About-Text und Footer eingesetzt
    displayName: "",

    // Kürzel für das Logo oben links (z.B. Initialen)
    initials: "",

    // Kontakt-E-Mail-Adresse für Mailto-Links
    email: "",

    // Jahr für die Copyright-Zeile im Footer
    copyrightYear: new Date().getFullYear()
};
