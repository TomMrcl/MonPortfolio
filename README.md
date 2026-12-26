# Portfolio — Tom Marchal

Portfolio professionnel construit avec Next.js, TypeScript, Tailwind CSS et Prisma.
Il comprend un site vitrine, un formulaire de contact envoyé avec Resend, des statistiques de visite respectueuses de la vie privée et un espace d'administration protégé par Google OAuth.

## Fonctionnalités

- Site responsive avec thème clair/sombre et navigation accessible
- Présentation des services, projets, avis et processus de collaboration
- Formulaire de contact validé, protégé contre les bots et limité contre les abus
- Espace admin : devis, factures PDF, projets, finances et statistiques
- Métadonnées SEO, sitemap, robots.txt et image Open Graph générée dynamiquement

## Prérequis

- Node.js 20 ou plus récent
- Une base PostgreSQL
- Des identifiants OAuth Google
- Une clé API Resend pour les emails

## Installation

```bash
npm install
cp .env.example .env.local
npx prisma migrate dev
npm run dev
```

Ouvrir ensuite `http://localhost:3000`.

## Variables d'environnement

Copier `.env.example` vers `.env.local` et renseigner toutes les valeurs. Les fichiers `.env*` sont ignorés par Git : ne jamais les versionner.

## Vérifications avant déploiement

```bash
npx tsc --noEmit
npm run build
```

Configurer les mêmes variables d'environnement sur la plateforme de déploiement, exécuter les migrations Prisma et définir `NEXT_PUBLIC_SITE_URL` avec l'URL de production.

## Limitation de débit

Les routes publiques de contact et de statistiques utilisent une protection en mémoire. Elle convient à une instance unique ; sur une plateforme serverless ou avec plusieurs instances, la remplacer par un stockage partagé (par exemple Redis/Upstash) afin qu'elle s'applique globalement.
