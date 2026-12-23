# Outils LTOA pour ModulR 2027.1

Versions du 23 décembre 2026.

## Mettre à jour un poste

1. Dans Tampermonkey, ouvrez le tableau de bord puis lancez la recherche de mises à jour des scripts installés. Conservez les installations existantes et leurs réglages.
2. Enregistrez tout travail en cours dans ModulR puis rechargez vos onglets. Le bouton **Rapport** se trouve à droite dans le bandeau bleu. Son infobulle doit indiquer **5.10.2**.
3. En cas de version manquante, ouvrez le lien **Installer** du script correspondant. Si Chrome affiche son code, copiez son adresse dans **Tableau de bord → Utilitaires → Importer depuis une URL**. Vérifiez le nom du script et confirmez la mise à jour.
4. Si deux versions d’un même automatisme sont actives, demandez une vérification avant de changer l’état d’un devis. Une seconde copie peut créer des doublons.

Pour un nouveau poste, [installer le pack LTOA 1.1.7](https://raw.githubusercontent.com/BiggerThanTheMall/tampermonkey-ltoa/main/LTOA-Pack-Install.user.js). Dans ModulR, ouvrez le bouton **Pack LTOA** en bas à droite. Choisissez les outils nécessaires. Le bouton d’ouverture groupée ouvre 21 onglets. Chaque validation se fait dans Tampermonkey.

## Liens individuels

| Outil | Version | Installation |
|---|---|---|
| Rapport d’activité | 5.10.2 | [Installer](https://raw.githubusercontent.com/BiggerThanTheMall/G-n-re-un-rapport-d-activit-quotidien-complet-emails-t-ches-journalisation-vulgaris-e-/main/LTOA-Modulr-Rapport-Quotidien.user.js) |
| Tâche au changement d’état du devis | 11.3.7 | [Installer](https://raw.githubusercontent.com/BiggerThanTheMall/tache_automatique/main/creation_tache_automatique_changement_etat_devis.user.js) |
| Préparer une copie de tâche | 2.4 | [Installer](https://raw.githubusercontent.com/BiggerThanTheMall/terminer-et-dupliquer-tache/main/terminer-et-dupliquer-tache.user.js) |
| Dupliquer et associer client | 1.9.3 | [Installer](https://raw.githubusercontent.com/BiggerThanTheMall/Duplique-une-fiche-client-et-l-associe-automatiquement-au-client-d-origine/main/Modulr-Dupliquer-Associer-Client.user.js) |
| Association rapide fiches récentes | 1.1.5 | [Installer](https://raw.githubusercontent.com/BiggerThanTheMall/classer_mail_fiche_recentes/main/Modulr-Association-Rapide.user.js) |
| Aperçu email centré | 1.0.3 | [Installer](https://raw.githubusercontent.com/BiggerThanTheMall/Modulr-Apercu-Email-Centre.user.js/main/Modulr-Apercu-Email-Centre.user.js) |
| Boutons copie rapide | 2.1.0 | [Installer](https://raw.githubusercontent.com/BiggerThanTheMall/ModulR-Boutons-Copie/main/Modulr-Boutons-Copie-Rapide.user.js) |
| Affichage âge client | 1.1.3 | [Installer](https://raw.githubusercontent.com/BiggerThanTheMall/ModulR-Affichage-Age/main/Modulr-Affichage-Age.user.js) |
| Âge dirigeants entreprise | 2.3.1 | [Installer](https://raw.githubusercontent.com/BiggerThanTheMall/-l-ge-et-la-date-de-naissance-de-TOUS-les-dirigeants/main/Modulr-Age-Dirigeants-Entreprise.user.js) |
| Création devis en masse | 2.0.4 | [Installer](https://raw.githubusercontent.com/BiggerThanTheMall/cr-er-plusieurs-devis-simultan-ment/main/modulr-creation-devis-en-masse-iframes.user.js) |
| Export client vers AXA | 4.11.0 | [Installer](https://raw.githubusercontent.com/BiggerThanTheMall/Exporte-automatiquement-un-client-de-Modulr-vers-OGGO-Data-ou-AXA-Particulier-Entreprise-/main/Modulr-Export-Client-OGGO-AXA.user.js) |
| OCR documents vers ModulR | 10.2.5 | [Installer](https://raw.githubusercontent.com/BiggerThanTheMall/Auto-remplissage-CRM-Modulr---OCR-CNI-Permis-Passeport-KBIS-via-Gemini/main/Modulr-Remplissage-Auto-OCR-V9.user.js) |
| Correcteur email Gemini | 3.4.4 | [Installer](https://raw.githubusercontent.com/BiggerThanTheMall/modulr-gemini-email-corrector/main/Modulr_-_Correcteur_Email_Gemini.user.js) |
| Dictée email | 3.2.0 | [Installer](https://raw.githubusercontent.com/BiggerThanTheMall/ecriture_mail_reconnaissance_vocale/main/micro_mail_vocal.user.js) |
| Assistant vocal notes et tâches | 9.9.1 | [Installer](https://raw.githubusercontent.com/BiggerThanTheMall/ajout_notes_et_taches_par_prise__2_note_vocale/main/ajout_note_et_tache_vocale.user.js) |
| Liaison DER mail | 8.5 | [Installer](https://raw.githubusercontent.com/BiggerThanTheMall/ajouter-der-mail/main/bouton-DER-mail.user.js) |
| Import Aircall | 1.2.4 | [Installer](https://raw.githubusercontent.com/BiggerThanTheMall/modulr-aircall-import/main/modulr-aircall-import.user.js) |
| Déclaration AGIS | 1.1.6 | [Installer](https://raw.githubusercontent.com/BiggerThanTheMall/declaration-agis/main/declaration-agis-automatique.user.js) |
| Déclaration CIEL | 1.0.18 | [Installer](https://raw.githubusercontent.com/BiggerThanTheMall/declaration-ciel/main/declaration-ciel-automatique.user.js) |
| REPAM rappel adhésion | 3.3.1 | [Installer](https://raw.githubusercontent.com/BiggerThanTheMall/tampermonkey-ltoa/main/REPAM-Rappel-Adhesion.user.js) |
| Export ModulR vers KOALAH | 0.4.14 | [Installer](https://raw.githubusercontent.com/BiggerThanTheMall/export_modulr_koalah/main/export_modulr_koalah.user.js) |

## Points de contrôle

- **Rapport** distingue le stock actuel et les opérations à la date choisie. Une tâche attribuée peut avoir été clôturée par quelqu’un d’autre. Si une source est incomplète, vérifiez l’alerte et les écarts avant de partager le rapport. Le fichier exporté contient des informations de dossiers. Gardez-le dans les espaces autorisés.
- **Tâche sur devis** demande une confirmation du dossier, du destinataire et de l’heure. En cas de réponse ambiguë, vérifiez les tâches du devis avant de réessayer.
- **Préparer une copie** conserve le titre et la note pendant trois minutes sur la même fiche dans le même onglet. Ouvrez la nouvelle tâche et choisissez de reprendre la copie. Vérifiez la date et le destinataire avant de terminer l’ancienne tâche.
- **AXA** est accessible dans Coordonnées, à droite d’Archiver le client. Le script historique conserve le nom OGGO et AXA pour la mise à jour. Projet chaud est retiré du pack. Si le script autonome existe déjà sur votre poste, vous pouvez le désactiver dans Tampermonkey.
- **AGIS et CIEL** conservent leurs versions précédentes. Contrôlez les données de vos déclarations avant toute transmission.
- **KOALAH** conserve ses adresses de mise à jour habituelles. Pour l’ancienne version 0.4.10, ouvrez une fois le lien individuel du tableau.
- **Dictée et OCR** nécessitent une vérification des données avant enregistrement. Accordez l’accès au microphone uniquement lors de l’utilisation de la dictée.

Consulter les guides Tampermonkey sur l’[import depuis une URL](https://www.tampermonkey.net/faq.php?q=Q106), la [version du script](https://www.tampermonkey.net/documentation.php?q=version) et les [adresses de mise à jour](https://www.tampermonkey.net/documentation.php?q=update_url).
