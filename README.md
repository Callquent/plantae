<p align="center"><img src="public/logo.svg" width="96" alt="Logo Plantae"></p>

# Plantae

**Vos plantes d’intérieur et vos semis.**

## Fonctionnalités

- Arrosages à faire et calendrier.
- Fiche de plante avec journal photo.
- Suivi des semis en attente de levée.

## Aperçu

*Captures réalisées avec des données de démonstration.*

### Tableau de bord

![Tableau de bord](docs/captures/accueil.png)

### Mes plantes

![Mes plantes](docs/captures/plantes.png)

### Fiche d’une plante

![Fiche d’une plante](docs/captures/fiche.png)

### Mes semis

![Mes semis](docs/captures/semis.png)

### Sur téléphone

<p align="center"><img src="docs/captures/mobile.png" width="300" alt="Plantae sur téléphone"></p>

## Démarrage

```bash
npm install
npx prisma db push
npm run dev
```

| Commande | Action |
| --- | --- |
| `npm run dev` | `next dev` |
| `npm run postinstall` | `prisma generate` |
| `npm run build` | `prisma generate && next build` |
| `npm run start` | `next start` |
| `npm run start:lan` | `next start -H 0.0.0.0` |
| `npm run db:studio` | `prisma studio` |
