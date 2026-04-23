# Image de base légère Node.js
FROM node:18-alpine

# Dossier de travail dans le conteneur
WORKDIR /app

# Copier les fichiers de dépendances EN PREMIER (optimisation cache Docker)
COPY package.json .

# Installer les dépendances
RUN npm install --production

# Copier le code de l'application
COPY app.js .

# Exposer le port 3000
EXPOSE 3000

# Healthcheck : Docker vérifie que l'app répond bien
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3000/metrics || exit 1

# Lancer l'application au démarrage
CMD ["node", "app.js"]
