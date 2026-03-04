# UX Notes & Design System — SimHair (Kinshasa)

## 1) Notes UX écran par écran

### Login (PIN employé)
- Objectif: accès en moins de 10s.
- Mobile: 2 blocs verticaux (propriétaire, employé PIN), champs 48-56px, bouton principal 56px.
- Tablette: split 2 colonnes, PIN à droite.
- Micro-interactions: vibration légère au PIN invalide, message inline rouge, loader bouton.
- Réseau faible: formulaire sans assets lourds, fallback texte si logo absent.

### Dashboard
- Objectif: lisibilité KPI immédiate (CA jour/semaine/mois + clients jour).
- Mobile: cards pleine largeur, action principale "Nouvelle facture" sticky.
- Tablette: grille 2x2 + action rapide latérale.
- Micro-interactions: skeleton cards au chargement, refresh pull-to-refresh.

### Nouvelle facture (<30s)
- Étape 1: sélectionner employé/client, création client rapide inline.
- Étape 2: boutons service larges (chips), quantité editable rapide.
- Résumé bas écran: total + commission + mode paiement.
- Micro-interactions: toast "Paiement validé", modal confirmation "Envoyer WhatsApp ?", animation check.

### Clients
- Liste simple: avatar, nom, téléphone, dernière visite, chevron.
- Détail: visites, total dépensé, dernière visite, historique factures.
- Micro-interactions: recherche debounce 300ms, tap row -> détail.

### Services
- CRUD compact: nom, prix, commission, durée.
- Actions primaires visibles: enregistrer, désactiver.
- Micro-interactions: toast succès, validation inline des nombres.

### Employés
- Liste + commission rate.
- Détail: ventes mois, commission totale, nombre clients.
- Micro-interactions: badge actif/inactif, confirmation désactivation.

### Historique factures
- Liste chronologique, filtre date simple, statut paiement coloré.
- Actions: partager WhatsApp, imprimer PDF.
- Micro-interactions: swipe léger pour actions secondaires (optionnel tablette).

### Paramètres
- Branding salon: logo, téléphone, adresse, devise, préfixe facture.
- Micro-interactions: aperçu logo instantané, reset valeurs.

## 2) Variantes Jour / Nuit

- Restent constants: success/danger sémantiques, accent warning.
- Inversés: bg, surface, text, border, shadow.
- Règle: surface toujours contrastée par rapport au fond et bordure subtile.
- Vérifier contraste WCAG AA >= 4.5:1 sur texte normal.

## 3) Composants (specs résumées)

### Buttons
- Primary: bg primary, text blanc, h 48, radius md.
- Secondary: transparent + border, h 48.
- Ghost: transparent sans bordure, texte primary.
- Etats: default, hover, active, disabled (opacity 0.5), focus ring 2px primary.

### Inputs / Select
- Hauteur 48 (mobile), padding 12-16, radius md.
- Focus: border primary + ring doux.
- Disabled: texte muted, fond surface atténuée.

### Cards / List Item
- Card: surface + border + shadow, padding 16.
- List item: min-height 64, avatar 40, méta secondaire muted.

### FAB
- 64x64, cercle, primary, icône plus 28.
- Position: bas-droite au-dessus de la nav.

### Modal / Drawer / Toast
- Modal confirm paiement: CTA principal + secondaire.
- Drawer mobile: actions facture (partage PDF/WhatsApp).
- Toast: bas-centre, max 360, auto-dismiss 4s.

### Table simple (tablette/admin)
- 5 colonnes max, ligne 44+, header sticky.

## 4) Logos & images

- Header app: logo 36x36 SVG, lockup max largeur 140.
- Splash: zone sûre 280x280.
- Invoice PDF: logo 120x40 (coin) + option centre 200x80.
- Favicon: 32x32.
- Avatar employé/client: 64x64 crop center.
- Tous assets optimisés, idéalement < 50KB.

## 5) Accessibilité & local constraints

- Touch targets >= 44px.
- Français par défaut, labels explicites.
- Prévoir usage une main, thumbs zones basses.
- Faible bande passante: lazy-load images, SVG optimisé, cache local des factures brouillon.
- Performance cible Lighthouse > 80 (Perf + Accessibilité).

## 6) Acceptation livrable

- Fichier design system (ce dossier) + tokens CSS/JSON.
- Maquettes jour/nuit exportées par designer en PNG depuis Figma.
- QA flows: création facture, paiement, partage WhatsApp, PIN login.
