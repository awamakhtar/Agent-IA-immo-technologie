# Agents Marketing IA — Africa Invest Immo & Africa Invest Technologies

Une seule application, deux agents (sélecteur en haut de la page).

## Modifier un agent
- Prompt : `agent-data/<agent>/system-prompt.md`
- Connaissances : `agent-data/<agent>/knowledge/*.md` (les sections « À compléter » sont à remplir)
- Historique des campagnes : `knowledge/campagnes-passees.md` (utilisé pour l'analyse de campagnes)
- Après modification, relancer le build ou redéployer : les fichiers sont compilés automatiquement.

## Lancer en local
1. `npm install`
2. Créer `.env.local` avec `GEMINI_API_KEY=votre_clé`
3. `npm run dev`

## Déployer sur Vercel
Importer le projet, ajouter la variable d'environnement `GEMINI_API_KEY`, déployer.
Ne jamais envoyer `.env.local` ni `node_modules` dans le dépôt.
