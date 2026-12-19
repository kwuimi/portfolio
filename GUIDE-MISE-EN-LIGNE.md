# Mettre le portfolio en ligne : GitHub, Vercel et nom de domaine

Durée totale : environ 30 minutes. Coût : **0 $**, sauf le nom de domaine (environ 15 $ par an).

---

## Étape 0 — Personnaliser avant de publier (5 min)

Ouvre `js/config.js` et remplis :
```js
email: "ton-adresse@exemple.com",
linkedin: "https://www.linkedin.com/in/ton-profil",
github: "https://github.com/ton-pseudo",
```
Un champ laissé vide masque le bouton correspondant sur le site.

**Ta photo** : place-la dans `assets/photo.jpg` (format portrait, environ 800 × 1000 px). Ensuite, dans `index.html`, remplace :
```html
<span class="portrait__initials">YK</span>
```
par :
```html
<img src="assets/photo.jpg" alt="Yann Kwuimi">
```

**Les textes** se trouvent dans `js/i18n.js`, une section par langue.
**Les projets et les compétences** se trouvent dans `js/config.js`.

---

## Étape 1 — Mettre le code sur GitHub (10 min)

1. Crée un compte sur **github.com** si tu n'en as pas encore. Choisis un pseudo pro, par exemple `yannkwuimi`.
2. Clique sur **+ → New repository**.
   - Nom : `portfolio`
   - Visibilité : **Public** (les recruteurs pourront voir ton code)
   - Ne coche **aucune** case (pas de README, de .gitignore ni de licence).
   - Clique sur **Create repository**.
3. Ouvre PowerShell et tape ces commandes une par une. Remplace `TON-PSEUDO` par ton pseudo GitHub :

```powershell
cd C:\Users\yannk\portfolio
```
```powershell
git init
```
```powershell
git add .
```
```powershell
git commit -m "Première version du portfolio"
```
```powershell
git branch -M main
```
```powershell
git remote add origin https://github.com/TON-PSEUDO/portfolio.git
```
```powershell
git push -u origin main
```

Au premier `push`, une fenêtre de connexion GitHub s'ouvre : connecte-toi dedans.

**Pour chaque modification future**, il suffit de :
```powershell
git add .
```
```powershell
git commit -m "Description de la modif"
```
```powershell
git push
```

---

## Étape 2 — Mettre le site en ligne avec Vercel (5 min)

1. Va sur **vercel.com** et connecte-toi **avec ton compte GitHub** : c'est plus simple pour la suite.
2. Clique sur **Add New… → Project**.
3. Trouve le dépôt `portfolio` dans la liste et clique sur **Import**. S'il n'apparaît pas, clique sur *Adjust GitHub App Permissions* et donne l'accès au dépôt.
4. Réglages :
   - **Framework Preset** : `Other`
   - **Root Directory** : laisse `./`
   - Ne touche pas au reste (aucune commande de build n'est nécessaire).
5. Clique sur **Deploy**. Une minute plus tard, ton site est en ligne, à une adresse du type `portfolio-xxxx.vercel.app`.

✨ **Le gros avantage** : à chaque `git push`, Vercel remet ton site à jour automatiquement.

> 💡 **Le plan Pro (environ 20 $ US par mois) n'est pas nécessaire pour ton portfolio.** Le plan Hobby, gratuit, suffit largement. Tu passeras au Pro le jour où tu hébergeras des **sites de clients payants**, car le plan Hobby est réservé à un usage non commercial.

---

## Étape 3 — Acheter et brancher ton nom de domaine (10 min)

### Quel nom choisir ?
Par ordre de préférence : `yannkwuimi.com`, `yannkwuimi.dev` ou `yannkwuimi.ca`.
- `.com` : le plus reconnu partout (environ 11 à 15 $ par an).
- `.ca` : très bien pour le Canada. Comme tu vis au Canada, tu y as droit (environ 15 à 20 $ CA par an).
- `.dev` : moderne et apprécié des développeurs (environ 15 $ par an).

### Option A — Directement dans Vercel (la plus simple, je la recommande)
1. Dans ton projet Vercel : **Settings → Domains**.
2. Tape le nom voulu. S'il est libre, Vercel te propose de l'**acheter**.
3. Le paiement se fait par carte dans Vercel : **c'est toi qui saisis ta carte**, je ne peux pas le faire à ta place.
4. Tout se configure automatiquement. Le site est accessible sur ton domaine en quelques minutes.

### Option B — Chez Cloudflare (la moins chère : prix coûtant, sans majoration au renouvellement)
1. Crée un compte sur **cloudflare.com**, puis va dans **Domain Registration → Register Domains**, et achète le domaine.
2. Dans Vercel : **Settings → Domains → Add**, puis tape ton domaine.
3. Vercel t'affiche des enregistrements DNS à créer (un enregistrement **A** et/ou **CNAME**). Copie-les dans Cloudflare, sous **DNS → Records**.
   - ⚠️ Dans Cloudflare, mets ces enregistrements en **« DNS only »** (nuage gris), pas en « Proxied ».
4. Attends de quelques minutes à quelques heures : Vercel affiche « Valid Configuration » et active le HTTPS tout seul.

⚠️ **À surveiller** : beaucoup de registraires (GoDaddy, par exemple) affichent un prix d'appel la première année, puis augmentent fortement le renouvellement. Vérifie toujours le **prix de renouvellement** avant de payer.

---

## Étape 4 — Ensuite

- Ajoute le lien du site dans ton **LinkedIn** (section « Coordonnées », puis « Site web ») et dans ton **CV**.
- Pour chaque projet mis sur GitHub, ajoute son lien dans `js/config.js`, au champ `link`. Un bouton « Voir le projet » apparaît alors sur la carte.
- Quand tu obtiens une certification IBM ou Cisco, change le badge dans `js/i18n.js` (`certs.progress`). Je peux le faire pour toi.
