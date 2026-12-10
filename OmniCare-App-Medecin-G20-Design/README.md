# OmniCare — App médecin (Flutter) G-20

Export of the Claude Design canvas « OmniCare — App médecin (Flutter) G-20 » (version 1796929399-c788, exported 2026-12-10).

## What is in this zip

- `project/canvas.json`: the canvas index (pages, artboard positions, titles, notes).
- `project/*.dc.html`: one file per artboard (screen or state), as designed on the canvas.

## How to view it

These `.dc.html` files are the canvas's **source**. They need the Claude Design editor to render, so they are not standalone web pages:
- to **see** the screens: open the canvas in Claude (link below);
- to **export images / PDF**: in the canvas, use **Share › Export**;
- to **build the Flutter screens**: give this folder to Claude Code / Cursor as the visual reference (with `docs/engineering/OmniCare_Flutter_Rules.md`).

Canvas: https://claude.ai/artifact/8byBk84z2fnYarLJQTWhGe

Not included: the uploaded logo picture (it lives in the canvas's own storage) and the editor's runtime files.

## Screens by page (348 artboards)

### Accueil ✅ verrouillé (18)

- `Main.dc.html` — Accueil — patient arrivé (principal)
- `Accueil-EnCours.dc.html` — Consultation en cours
- `Accueil-AJour.dc.html` — Fin de journée · tout est à jour
- `Accueil-Calme.dc.html` — Rien aujourd'hui · profil pas visible
- `Accueil-Discret.dc.html` — Mode discret
- `Accueil-Chargement.dc.html` — Chargement (première ouverture)
- `Accueil-Actualisation.dc.html` — Mise à jour (tirer pour actualiser)
- `Accueil-Lent.dc.html` — Chargement lent
- `Accueil-HorsLigne.dc.html` — Hors connexion (données déjà chargées)
- `Accueil-Erreur.dc.html` — Pas de connexion internet
- `Accueil-ErreurServeur.dc.html` — Erreur inattendue
- `Accueil-ErreurPartielle.dc.html` — Une partie n'a pas chargé
- `Accueil-ErreurAction.dc.html` — Action impossible (Faire entrer)
- `Accueil-Maintenance.dc.html` — Maintenance
- `Accueil-SessionExpiree.dc.html` — Session expirée
- `Accueil-AutreAppareil.dc.html` — Déconnecté par un autre appareil
- `Accueil-CompteSuspendu.dc.html` — Compte suspendu
- `Urgence.dc.html`

### Agenda ✅ (27)

- `Agenda-Jour.dc.html` — Jour — aujourd'hui (principal)
- `Agenda-Mois.dc.html` — Mois — jour choisi
- `Agenda-Discret.dc.html` — Mode discret
- `Agenda-JourVide.dc.html` — Jour sans rendez-vous
- `Agenda-JourFerme.dc.html` — Jour fermé (repos)
- `Agenda-CreneauxErreur.dc.html` — Créneaux libres non chargés
- `Agenda-Chargement.dc.html` — Chargement
- `Agenda-HorsLigne.dc.html` — Hors connexion
- `Agenda-Erreur.dc.html` — Pas de connexion internet
- `Agenda-ErreurServeur.dc.html` — Erreur inattendue
- `Agenda.dc.html` — Composant Agenda (source des états)
- `Fermer-Plage.dc.html` — Fermer une plage
- `Fermer-Plage-Fait.dc.html` — Fermer une plage — terminé (patients à prévenir)
- `Absence.dc.html` — Ajouter une absence
- `Absence-Fait.dc.html` — Absence — terminé (patients à prévenir)
- `Fermer-Plage-Chargement.dc.html` — Fermer une plage — Chargement
- `Fermer-Plage-Envoi.dc.html` — Fermer une plage — Envoi en cours
- `Fermer-Plage-Erreur.dc.html` — Fermer une plage — Erreur à l’enregistrement
- `Fermer-Plage-HorsLigne.dc.html` — Fermer une plage — Hors connexion
- `Fermer-Plage-Conflit.dc.html` — Fermer une plage — Réservé pendant la saisie
- `Fermer-Plage-Chevauche.dc.html` — Fermer une plage — Déjà fermé en partie
- `Absence-Chargement.dc.html` — Ajouter une absence — Chargement
- `Absence-Envoi.dc.html` — Ajouter une absence — Envoi en cours
- `Absence-Erreur.dc.html` — Ajouter une absence — Erreur à l’enregistrement
- `Absence-HorsLigne.dc.html` — Ajouter une absence — Hors connexion
- `Absence-Conflit.dc.html` — Ajouter une absence — Réservé pendant la saisie
- `Absence-Chevauche.dc.html` — Ajouter une absence — Absence déjà présente

### Imprévus du jour ✅ (19)

- `Accueil-Imprevu.dc.html` — Accueil — lien « Retard ou imprévu ? »
- `Imprevu.dc.html` — Imprévu — que se passe-t-il ? (source)
- `Imprevu-Retard.dc.html` — Je suis en retard
- `Imprevu-RetardFait.dc.html` — Retard annoncé · patients à prévenir
- `Accueil-Retard.dc.html` — Accueil pendant le retard
- `Patient-Imprevu.dc.html` — Côté patient — retard (aperçu)
- `Imprevu-Partir.dc.html` — Je dois partir (urgence)
- `Imprevu-PartirFait.dc.html` — Absent · dès que vous savez
- `Accueil-Parti.dc.html` — Accueil pendant l’absence
- `Patient-Urgence.dc.html` — Côté patient — urgence (aperçu)
- `Patient-Reprise.dc.html` — Côté patient — reprise annoncée (aperçu)
- `Fermer-Plage-Journee.dc.html` — Je ne peux pas venir aujourd’hui → toute la journée
- `Fermer-Plage-Reste.dc.html` — Je ne reviens pas → reste de la journée
- `Imprevu-Chargement.dc.html` — Imprévu — Chargement
- `Imprevu-Envoi.dc.html` — Imprévu — Annonce en cours
- `Imprevu-Erreur.dc.html` — Imprévu — Le retard n’a pas été annoncé
- `Imprevu-HorsLigne.dc.html` — Imprévu — Hors connexion
- `Imprevu-PlusDeRdv.dc.html` — Imprévu — Info : plus de rendez-vous
- `Imprevu-DejaAnnonce.dc.html` — Imprévu — Info : retard déjà annoncé

### Rendez-vous ✅ (34)

- `RDV-Fiche.dc.html` — Fiche — patient arrivé (s’ouvre à mi-hauteur)
- `Nouveau-RDV.dc.html` — Nouveau RDV — 1 · patient (recherche)
- `RDV-Fiche-Plein.dc.html` — Fiche — tirée vers le haut (préparer + actions)
- `RDV-Fiche-Annuler.dc.html` — Fiche — annuler (motif)
- `RDV-Fiche-Nouveau.dc.html` — Fiche — nouveau patient externe
- `RDV-Fiche-Confirme.dc.html` — Statut — confirmé
- `RDV-Fiche-VenueConfirmee.dc.html` — Statut — venue confirmée (« Je viens »)
- `RDV-Fiche-Previent.dc.html` — Statut — a prévenu : ne viendra pas
- `RDV-Fiche-Retard.dc.html` — Statut — en retard
- `RDV-Fiche-EnCours.dc.html` — Statut — en consultation
- `RDV-Fiche-Termine.dc.html` — Statut — terminé
- `RDV-Fiche-Absent.dc.html` — Statut — absent (annulable 3 jours)
- `RDV-Fiche-Appele.dc.html` — Statut — appelé (il arrive)
- `RDV-Fiche-AbsentConfirm.dc.html` — Marquer absente — confirmation
- `RDV-Fiche-Discret.dc.html` — Mode discret
- `RDV-Fiche-Chargement.dc.html` — Chargement
- `RDV-Fiche-Erreur.dc.html` — Erreur inattendue
- `RDV-Fiche-HorsLigne.dc.html` — Hors connexion
- `RDV-Fiche-AnnuleEntretemps.dc.html` — Annulé pendant que la fiche était ouverte
- `Nouveau-RDV-Externe.dc.html` — 1 · nouveau patient externe
- `Nouveau-RDV-Doublon.dc.html` — 1 · doublon trouvé
- `Nouveau-RDV-Type.dc.html` — 2 · type de rendez-vous
- `Nouveau-RDV-Creneau.dc.html` — 3 · jour et heure
- `Nouveau-RDV-Confirmer.dc.html` — 4 · vérifier
- `Nouveau-RDV-Fait.dc.html` — C’est fait
- `Nouveau-RDV-Suivi.dc.html` — Depuis la fiche : « Planifier le prochain »
- `Nouveau-RDV-ChargementCreneaux.dc.html` — Créneaux en chargement
- `Nouveau-RDV-AucunCreneau.dc.html` — Aucun créneau ce jour-là
- `Nouveau-RDV-CreneauPris.dc.html` — Créneau pris entre-temps
- `Nouveau-RDV-Erreur.dc.html` — Erreur à l’enregistrement (appuyez sur Confirmer)
- `Nouveau-RDV-HorsLigne.dc.html` — Hors connexion
- `Nouveau-RDV-ExterneErreurs.dc.html` — 1 · formulaire envoyé avec erreurs
- `RDV-Fiche-Acces.dc.html` — Demander l’accès au dossier (avant la visite)
- `RDV-Fiche-AccesAttente.dc.html` — Demande envoyée, en attente

### Demandes ✅ (50)

- `Demandes.dc.html` — Demandes — à traiter (vue calme)
- `Demande-Detail.dc.html` — Détail d’une demande (feuille)
- `Demande-Acceptee.dc.html` — Acceptée → demande suivante
- `Demande-Proposer.dc.html` — Proposer un autre horaire — choisir le jour (bande de jours) puis l’heure
- `Demande-Proposee.dc.html` — Proposition envoyée
- `Demande-Refuser.dc.html` — Refuser (raison obligatoire)
- `Demande-Refusee.dc.html` — Demande refusée
- `Demandes-Historique.dc.html` — Historique — recherche, type, filtres
- `Demandes-Vide.dc.html` — Aucune demande à traiter
- `Demandes-Nouvelle.dc.html` — Une nouvelle demande arrive (en direct)
- `Demandes-Discret.dc.html` — Mode discret
- `Demandes-Chargement.dc.html` — Chargement
- `Demandes-Erreur.dc.html` — Erreur inattendue
- `Demandes-HorsLigne.dc.html` — Hors connexion
- `Demande-CreneauPris.dc.html` — Le créneau n’est plus libre
- `Demande-AnnuleeParPatient.dc.html` — Annulée par le patient entre-temps
- `Demande-Expiree.dc.html` — Délai dépassé : demande expirée
- `Demande-DejaTraitee.dc.html` — Déjà acceptée par le secrétariat
- `Demande-Chargement.dc.html` — Chargement de la demande
- `Demande-Erreur.dc.html` — Erreur à l’acceptation (appuyez sur Accepter)
- `Demande-HorsLigne.dc.html` — Hors connexion : réponse impossible
- `Demande-AucuneHeure.dc.html` — Aucune heure libre ce jour-là
- `Demande-HeurePrise.dc.html` — Heure prise pendant l’envoi (appuyez sur Proposer)
- `Demandes-Urgences.dc.html` — Demandes — zone Urgences + rendez-vous
- `Urgence-Entrante.dc.html` — Urgence au cabinet — arrive
- `Urgence-Deux.dc.html` — Deux urgences en même temps
- `Urgence-Acceptee.dc.html` — Acceptée · le patient choisit
- `Urgence-Choisi.dc.html` — Choisi · le patient arrive (QR ou code)
- `Urgence-PasChoisi.dc.html` — Un autre médecin a été choisi
- `Urgence-AnnuleeParPatient.dc.html` — Le patient a annulé
- `Urgence-Expiree.dc.html` — Recherche terminée
- `Urgence-HorsLigne.dc.html` — Hors connexion : réponse impossible
- `Urgence-Domicile.dc.html` — Urgence à domicile — arrive
- `Urgence-ChoisiDomicile.dc.html` — Choisi · visite à domicile
- `Demandes-ProfilComplet.dc.html` — Cabinet + urgences cabinet et domicile
- `Demandes-ProfilCabinet.dc.html` — Cabinet seulement
- `Demandes-ProfilDomicile.dc.html` — Urgences à domicile seulement
- `Demandes-ProfilAucun.dc.html` — Rien d’activé
- `Demandes-UrgencesDesactivees.dc.html` — Urgences au cabinet éteintes
- `Demandes-UrgencesAutoOff.dc.html` — Éteintes automatiquement
- `Demandes-UrgencesPause.dc.html` — Pause : 3 patients en route
- `Consultation-BanniereUrgence.dc.html` — Consultation — bandeau urgence silencieux
- `Notif-EcranVerrouille.dc.html` — Notifications sur l’écran verrouillé
- `Accueil-UrgencesOn.dc.html` — Accueil — urgences disponibles
- `Disponibilite.dc.html` — Urgences — réglage (ouvertes / fermées)
- `Disponibilite-AutoOff.dc.html` — Urgences — arrêtées automatiquement
- `Demandes-HistoriqueFiltres.dc.html` — Historique — filtres
- `Demandes-HistoriqueRecherche.dc.html` — Historique — recherche
- `Urgence-Delai.dc.html` — Accepter, mais plus tard (15 / 30 / 60 min)
- `Urgence-ArriveDomicile.dc.html` — Domicile — arrivé, patient prévenu, QR

### Consultation ✅ (66)

- `Consultation.dc.html` — Consultation — vide, dossier partagé
- `Consultation-Medicament.dc.html` — Ajouter un médicament — recherche (catalogue)
- `Consultation-Posologie.dc.html` — Ajouter un médicament — posologie en 3 touches
- `Consultation-Analyse.dc.html` — Ajouter un examen — analyses (codes officiels)
- `Consultation-Remplie.dc.html` — Consultation — remplie, prête à terminer
- `Consultation-Erreurs.dc.html` — « Terminer » avec des éléments manquants
- `Consultation-Terminer.dc.html` — Vérifier et terminer
- `Consultation-Terminee.dc.html` — Consultation terminée — documents en préparation
- `Consultation-SansAcces.dc.html` — Accès nécessaire avant de commencer — QR, code, demande
- `Consultation-Scanner.dc.html` — Scanner le QR
- `Consultation-ScanOk.dc.html` — QR scanné — dossier partagé
- `Consultation-ScanExpire.dc.html` — QR expiré
- `Consultation-CameraRefusee.dc.html` — Appareil photo bloqué
- `Consultation-Code.dc.html` — Saisir le code du patient
- `Consultation-CodeErreur.dc.html` — Code incorrect
- `Consultation-Demander.dc.html` — Demander l'accès par notification
- `Consultation-AccesAttente.dc.html` — En attente de la réponse du patient
- `Consultation-AccesRefuse.dc.html` — Demande refusée — redemander une dernière fois
- `Consultation-AccesEpuise.dc.html` — Plus de demande possible — QR ou code
- `Consultation-Externe.dc.html` — Patient externe — pas de bandeau d'accès
- `Dossier-Patient.dc.html` — Dossier — Résumé
- `Dossier-Historique.dc.html` — Dossier — Historique
- `Dossier-Documents.dc.html` — Dossier — Documents
- `Dossier-Partiel.dc.html` — Dossier — section non partagée
- `Dossier-DocumentsPartiel.dc.html` — Dossier — documents non partagés
- `Dossier-Chargement.dc.html` — Dossier — chargement
- `Dossier-Erreur.dc.html` — Dossier — erreur
- `Consultation-Chargement.dc.html` — Consultation — chargement
- `Consultation-Erreur.dc.html` — Consultation — erreur à l'ouverture
- `Consultation-HorsLigne.dc.html` — Consultation — hors connexion
- `Consultation-NonEnregistre.dc.html` — Consultation — enregistrement échoué
- `Consultation-Menu.dc.html` — Plus d'actions
- `Consultation-Annuler.dc.html` — Annuler la consultation (raison)
- `Consultation-TermineeErreur.dc.html` — Terminer a échoué
- `Consultation-MedicamentAucun.dc.html` — Recherche — aucun résultat
- `Consultation-MedicamentErreur.dc.html` — Recherche — erreur
- `Consultation-MedicamentHorsLigne.dc.html` — Recherche — hors connexion
- `Consultation-PasDAcces.dc.html` — Le patient ne peut pas donner l'accès
- `Consultation-AccesRetire.dc.html` — Accès retiré pendant la consultation (proposition)
- `Dossier-Apercu.dc.html` — Voir un document — lecture seule, filigrane
- `Dossier-CaptureIOS.dc.html` — iPhone : capture d'écran détectée (proposition)
- `Dossier-EnregistrementIOS.dc.html` — iPhone : écran enregistré ou partagé — dossier masqué
- `Consultation-SuiviDate.dc.html` — Suivi — choisir la date et l'heure du contrôle
- `Consultation-SuiviComplet.dc.html` — Suivi — jour complet, jour suivant proposé
- `Consultation-Conflit.dc.html` — Modifiée sur l'ordinateur en même temps
- `Consultation-DejaTerminee.dc.html` — Déjà terminée sur un autre appareil
- `Consultation-SansModele.dc.html` — Arrêt de travail sans modèle
- `Consultation-SuiviPris.dc.html` — Heure du contrôle prise entre-temps
- `Consultation-CalendrierChargement.dc.html` — Calendrier — chargement
- `Consultation-CalendrierErreur.dc.html` — Calendrier — erreur
- `Consultation-TermineeLente.dc.html` — Terminer — plus long que prévu
- `Consultation-AnnulerErreur.dc.html` — Annuler — échec
- `Consultation-CodeBloque.dc.html` — Code — trop d'essais
- `Consultation-DemandeErreur.dc.html` — Demande d'accès — pas partie
- `Consultation-PosologieErreurs.dc.html` — Posologie — champs manquants
- `Consultation-Doublon.dc.html` — Médicament déjà dans l'ordonnance
- `Consultation-MedicamentVide.dc.html` — Recherche — moins de 2 lettres
- `Consultation-ScanInvalide.dc.html` — QR non OmniCare
- `Consultation-ScanAutrePatient.dc.html` — QR d'un autre patient
- `Consultation-ScanErreur.dc.html` — QR lu, serveur injoignable
- `Dossier-HistoriqueVide.dc.html` — Historique vide
- `Dossier-RechercheVide.dc.html` — Historique — aucun résultat
- `Dossier-DocumentsVide.dc.html` — Documents vides
- `Dossier-ApercuChargement.dc.html` — Document — ouverture
- `Dossier-ApercuErreur.dc.html` — Document — erreur
- `Dossier-AccesTermine.dc.html` — Accès terminé pendant la lecture

### Patients (en revue) (49)

- `Patients.dc.html` — Patients — récents
- `Patient-Fiche.dc.html` — Fiche — patient OmniCare
- `Patients-Recherche.dc.html` — Recherche « trab »
- `Patients-Homonymes.dc.html` — Même nom — vérifier la date de naissance
- `Patients-AucunResultat.dc.html` — Aucun résultat
- `Patients-Vide.dc.html` — Pas encore de patients
- `Patients-Chargement.dc.html` — Chargement
- `Patients-Erreur.dc.html` — Erreur
- `Patients-HorsLigne.dc.html` — Hors connexion
- `Patients-Lent.dc.html` — Recherche lente
- `Patient-Fiche-Famille.dc.html` — Fiche — enfant (compte de la mère)
- `Patient-Fiche-SansRdv.dc.html` — Fiche — aucun rendez-vous prévu
- `Patient-Fiche-DocsExpires.dc.html` — Fiche — documents après 24 h
- `Patient-Fiche-Externe.dc.html` — Fiche — patient externe : résumé du dossier + « Voir tout »
- `Patient-Fiche-Chargement.dc.html` — Fiche — chargement
- `Patient-Fiche-Erreur.dc.html` — Fiche — erreur
- `Patient-Fiche-Introuvable.dc.html` — Fiche — patient plus dans la liste
- `Patient-Fiche-HorsLigne.dc.html` — Fiche — hors connexion
- `Patient-Fiche-Modifier.dc.html` — Modifier les coordonnées
- `Patient-Fiche-ModifierErreurs.dc.html` — Champs à corriger
- `Patient-Fiche-NumeroPris.dc.html` — Numéro déjà utilisé par un autre patient
- `Patient-Fiche-EnregistrementErreur.dc.html` — Pas enregistré — saisies gardées
- `Patient-Ajout.dc.html` — Ajouter — patient externe
- `Patient-Ajout-Erreurs.dc.html` — Champs à corriger
- `Patient-Ajout-Doublon.dc.html` — Patient similaire trouvé
- `Patient-Ajout-Creation.dc.html` — Vérification / création
- `Patient-Ajout-Cree.dc.html` — Patient ajouté
- `Patient-Ajout-Erreur.dc.html` — Pas créé — saisies gardées
- `Patient-Ajout-OmniCare.dc.html` — OmniCare — chercher par téléphone
- `Patient-Ajout-OmniCareTrouve.dc.html` — OmniCare — patient trouvé
- `Patient-Ajout-OmniCareIntrouvable.dc.html` — OmniCare — aucun compte
- `Patient-Ajout-OmniCareAjoute.dc.html` — OmniCare — ajouté, dossier privé
- `Dossier-Externe.dc.html` — Dossier complet — Résumé (médicaments, examens, mesures)
- `Dossier-Externe-Historique.dc.html` — Dossier complet — 6 consultations (3 + « Afficher plus »)
- `Dossier-Externe-Documents.dc.html` — Dossier complet — documents par type
- `Dossier-Externe-Ordonnances.dc.html` — Documents — Ordonnances
- `Dossier-Externe-Analyses.dc.html` — Documents — Analyses
- `Dossier-Externe-Arrets.dc.html` — Documents — Arrêts de travail
- `Dossier-Externe-Certificats.dc.html` — Documents — Certificats
- `Patient-Fiche-Verrou.dc.html` — Dossier verrouillé — aperçu flouté
- `Patient-Fiche-Raison.dc.html` — Demande — choisir la raison
- `Patient-Fiche-RdvProche.dc.html` — Rendez-vous dans les 24 h — demande liée à la visite
- `Patient-Fiche-SansLien.dc.html` — Jamais vu, sans rendez-vous — demande impossible
- `Patient-Fiche-DemandeErreur.dc.html` — Demande pas partie
- `Patient-Fiche-Attente.dc.html` — Demande envoyée — en attente
- `Patient-Fiche-Refuse.dc.html` — Refusé — nouvelle demande dans 7 jours
- `Patient-Fiche-Accorde.dc.html` — Accès accordé — lecture seule 24 h
- `Dossier-Fiche-Ouvert.dc.html` — Dossier ouvert depuis la fiche (lecture seule)
- `Patient-Fiche-FamilleRaison.dc.html` — Enfant — la demande va à la mère

### Profil (en revue) (77)

- `Profil.dc.html` — Profil
- `Profil-PasVisible.dc.html` — Profil — pas encore visible
- `Profil-Fiche-Patient.dc.html` — Ma fiche patient
- `Profil-Fiche-Patient-PasVisible.dc.html` — Ma fiche patient — pas encore visible
- `Profil-Langue.dc.html` — Langue de l’application
- `Profil-Chargement.dc.html` — Profil — chargement
- `Profil-Erreur.dc.html` — Profil — erreur de chargement
- `Profil-ErreurPartielle.dc.html` — Profil — statut indisponible
- `Profil-HorsLigne.dc.html` — Profil — hors connexion
- `Profil-Deconnexion.dc.html` — Profil — se déconnecter
- `Profil-Deconnecte.dc.html` — Profil — déconnecté
- `Profil-Fermer.dc.html` — Fermer mon compte professionnel
- `Profil-FermerEnvoye.dc.html` — Fermer le compte — demande envoyée
- `Profil-FermerErreur.dc.html` — Fermer le compte — erreur
- `Profil-Public.dc.html` — Profil public
- `Profil-Public-Modifie.dc.html` — Profil public — modifié, à enregistrer
- `Profil-Public-Erreurs.dc.html` — Profil public — champs à corriger
- `Profil-Public-Formation.dc.html` — Profil public — ajouter une formation
- `Profil-Public-Quitter.dc.html` — Profil public — quitter sans enregistrer
- `Profil-Cabinet.dc.html` — Cabinet
- `Profil-Cabinet-Erreurs.dc.html` — Cabinet — champs à corriger
- `Profil-Tarif.dc.html` — Tarif
- `Profil-Tarif-Vide.dc.html` — Tarif — pas encore indiqué
- `Profil-Tarif-Erreurs.dc.html` — Tarif — montant invalide
- `Profil-Tarif-Enregistre.dc.html` — Tarif — enregistré
- `Profil-Horaires.dc.html` — Horaires de la semaine
- `Profil-Horaires-Vide.dc.html` — Horaires — pas encore remplis
- `Profil-Horaires-Erreurs.dc.html` — Horaires — plages incorrectes
- `Profil-Horaires-HorsHoraires.dc.html` — Horaires — rendez-vous hors horaires
- `Profil-Horaires-Conflit.dc.html` — Horaires — modifiés sur l’ordinateur
- `Profil-Edition-ErreurEnregistrement.dc.html` — Enregistrement impossible
- `Profil-Edition-HorsLigne.dc.html` — Modifier — hors connexion
- `Profil-Edition-Chargement.dc.html` — Modifier — chargement
- `Profil-Edition-Erreur.dc.html` — Modifier — erreur de chargement
- `Profil-Bilan.dc.html` — Bilan de sécurité
- `Profil-Verrouillage.dc.html` — Verrouillage de l’app (obligatoire)
- `Profil-Verrouillage-Code.dc.html` — Changer le code de l’app
- `Profil-Appareils.dc.html` — Mes appareils (2 sur 2)
- `Profil-Appareils-Deconnecter.dc.html` — Déconnecter un appareil
- `Profil-Appareils-Erreur.dc.html` — Déconnexion de l’appareil impossible
- `Profil-Historique.dc.html` — Historique de connexion
- `Profil-Autorisations.dc.html` — Autorisations de l’appareil
- `Profil-Autorisations-Refusees.dc.html` — Notifications refusées sur le téléphone
- `Profil-Securite-HorsLigne.dc.html` — Sécurité — hors connexion
- `Profil-Securite-Erreur.dc.html` — Sécurité — erreur de chargement
- `Profil-MotDePasse.dc.html` — Mot de passe
- `Profil-MotDePasse-Erreurs.dc.html` — Mot de passe — champs à corriger
- `Profil-MotDePasse-Mauvais.dc.html` — Mot de passe actuel incorrect
- `Profil-MotDePasse-Bloque.dc.html` — Mot de passe — trop d’essais
- `Profil-MotDePasse-Change.dc.html` — Mot de passe changé
- `Profil-Notifications.dc.html` — Notifications
- `Profil-Notifications-PushOff.dc.html` — Notifications — désactivées sur le téléphone
- `Profil-Notifications-SansUrgences.dc.html` — Notifications — médecin sans urgences
- `Profil-Notifications-Erreur.dc.html` — Notifications — changement non enregistré
- `Profil-Infos.dc.html` — Informations personnelles
- `Profil-Contact.dc.html` — Nous contacter
- `Profil-Contact-Profil.dc.html` — Nous contacter — modifier mes informations
- `Profil-Contact-Erreurs.dc.html` — Nous contacter — champs à corriger
- `Profil-Contact-Envoye.dc.html` — Nous contacter — message envoyé
- `Profil-Contact-Erreur.dc.html` — Nous contacter — envoi impossible
- `Profil-APropos.dc.html` — À propos et conditions
- `Profil-Edition.dc.html` — Modifier le profil
- `Profil-Securite.dc.html` — Sécurité
- `Profil-Aide.dc.html` — Aide
- `Profil-Incomplet.dc.html` — Profil — profil public complété à 63 %
- `Profil-Complet.dc.html` — Profil — profil public complet
- `Profil-Public-Incomplet.dc.html` — Profil public — présentation et langues manquantes
- `Profil-Modes.dc.html` — Modes de consultation
- `Profil-Modes-Desactiver.dc.html` — Modes — arrêter les consultations au cabinet
- `Profil-Modes-Desactive.dc.html` — Modes — consultations au cabinet arrêtées
- `Profil-Modes-SansCabinet.dc.html` — Modes — aucun cabinet actif
- `Profil-Modes-Erreur.dc.html` — Modes — changement non enregistré
- `Profil-Photo.dc.html` — Photo de profil — choisir
- `Profil-Photo-Acces.dc.html` — Photo — accès aux photos refusé
- `Profil-Photo-Recadrer.dc.html` — Photo — recadrer
- `Profil-Photo-Ok.dc.html` — Photo — enregistrée
- `Profil-Photo-Erreur.dc.html` — Photo — envoi refusé

### Barre de navigation ✅ (B choisie) (4)

- `Nav-Actuelle.dc.html` — A · Barre actuelle
- `Nav-Flottante.dc.html` — B · Flottante Liquid Glass (iOS 26) — ✅ choisie
- `Nav-Flexible.dc.html` — C · Courte avec pastille (Android, Material 3 Expressive)
- `Nav-Patient.dc.html` — Patient · Liquid Glass — bouton au centre ✅ choisie

### Autres écrans (plus tard) (4)

- `Notifications.dc.html` — Notifications
- `Salle-Attente.dc.html` — Salle d'attente
- `TabBar.dc.html` — Composant — barre d'onglets
- `TopBar.dc.html` — Composant — barre du haut (logo + notifications)
