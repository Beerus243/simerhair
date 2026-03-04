# Prompt prêt à copier (FR) — Designer / IA / Dev

Contexte : Application de facturation pour salon de coiffure (mobile-first) — affichage PC en mode app mobile. Cible Kinshasa : UX simple, gros boutons, offline-friendly, partage WhatsApp.

Objectif :
- Fond d’accueil violet dégradé
- Accents orange style Nickelodeon
- Logo top-left remplaçable
- CTA principal orange
- Tokens CSS + exemple HTML/CSS immédiatement testable

## Couleurs recommandées
- Violet principal: #6D28D9
- Violet clair: #7C3AED
- Orange accent: #F57C14 (option #FF6700)
- Texte clair: #FFFFFF
- Texte sombre: #0F172A

## Tokens CSS à coller
```css
:root{
  --violet-900: #4C1D95;
  --violet-700: #6D28D9;
  --violet-600: #7C3AED;
  --nick-orange: #F57C14;
  --nick-orange-2: #FF6700;
  --white: #FFFFFF;
  --text-dark: #0F172A;
  --app-width: 420px;
  --app-radius: 16px;
  --app-shadow: 0 12px 30px rgba(10,15,30,0.12);
}
```

## Exemple HTML/CSS minimal
```html
<div class="app-shell">
  <header class="app-header">
    <img src="/assets/logo-placeholder.svg" alt="Logo Salon" class="logo" />
    <div class="header-actions">
      <button class="btn-ghost">Aide</button>
    </div>
  </header>
  <main class="home">
    <section class="hero">
      <h1>Bienvenue — SalonPro</h1>
      <p>Facturez vite, suivez vos ventes.</p>
      <div class="cta-row">
        <button class="btn-primary">Nouvelle facture</button>
        <button class="btn-secondary">Clients</button>
      </div>
    </section>
  </main>
</div>
```

```css
.app-shell{
  width: min(var(--app-width), 96%);
  height: 95vh;
  margin: 1.5vh auto;
  border-radius: var(--app-radius);
  overflow: hidden;
  background: linear-gradient(180deg, var(--violet-700) 0%, var(--violet-600) 100%);
  box-shadow: var(--app-shadow);
  color: var(--white);
  display:flex;
  flex-direction:column;
  font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
}
.app-header{ display:flex; align-items:center; justify-content:space-between; padding:12px 16px; }
.logo{ height:36px; width:auto; }
.home{ padding:20px; flex:1; display:flex; align-items:center; justify-content:center; }
.hero{ text-align:center; max-width:360px; }
.hero h1{ font-family:"Poppins", Inter, sans-serif; font-size:24px; margin:0 0 8px; font-weight:600; }
.hero p{ margin:0 0 18px; color: rgba(255,255,255,0.9); }
.btn-primary{ background: linear-gradient(90deg, var(--nick-orange), var(--nick-orange-2)); color:#fff; border:none; padding:12px 18px; border-radius:10px; font-weight:600; min-width:140px; }
.btn-secondary{ background: rgba(255,255,255,0.12); color:#fff; border:1px solid rgba(255,255,255,0.08); padding:12px 16px; border-radius:10px; margin-left:10px; }
```

## Placement logo
- Header top-left
- Taille recommandée: 36px en app, 120x40 dans PDF
- Fichier prêt: /public/assets/logo-placeholder.svg
