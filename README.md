# Optrade-IA

Application PWA (prête pour l'export APK Android via **PWABuilder**) dédiée aux signaux Forex et options binaires avec contrôle côté serveur sur Vercel.

## Contenu du dépôt
- `index.html` : interface mobile, authentification, timeframes (`5s` à `24h` incluant `1min`), bouton d'actualisation avec compte à rebours de 10s, abonnements VIP et paiements.
- `manifest.json`, `sw.js`, `icons/icon-192.png`, `icons/icon-512.png` : configuration PWA et icônes.
- `vercel.json` et `package.json` : configuration de déploiement Vercel.
- `api/verify-payment.js` : vérification côté serveur des IDs Mobile Money et hash USDT BEP20.
- `api/reset-code.js` : génération du code de récupération à 4 chiffres. 
