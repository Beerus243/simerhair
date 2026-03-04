# Prompt prêt à copier — Designer / IA / Dev

Contexte : Application de facturation pour salon de coiffure (mobile-first), affichée aussi sur PC comme une app mobile (conteneur central, max-width 375–420, hauteur ~95vh, coins arrondis, ombre légère). Cible : salons à Kinshasa. UX simple, boutons larges, offline-friendly, partage WhatsApp.

Objectif du livrable :
- Maquettes Figma jour/nuit (mobile + desktop-as-mobile)
- Design system complet (CSS variables + Tailwind snippet)
- Assets SVG: logo placeholder, icônes, animation wave login, animation coiffure intérieure
- Snippets prêts à intégrer: container app, wave login, animation coiffure, Google Fonts

Contraintes :
- Desktop doit garder la logique mobile (conteneur unique)
- Login: wave fluide en arrière-plan, lisible, performant (SVG + transform)
- Intérieur app: animation douce "mèches" + gradient animé, désactivable via setting
- Polices: Inter (UI) + Poppins (titres) + fallback system-ui
- Performance: GPU-friendly, éviter reflow, SVG minifiés
- Accessibilité: contrastes WCAG AA, touch targets >= 44px, prefers-reduced-motion

Livrables attendus :
- Figma: pages mobile/desktop-as-mobile en jour + nuit
- Exports SVG des animations (full/lite)
- theme.css (tokens)
- ui-animations.html démonstrateur
- PNG de chaque écran en jour/nuit pour dev

Priorités UX :
- Facturer en <30s
- Boutons larges et visibles
- Confirmation claire de paiement
- Bouton partage WhatsApp visible sur écran facture
