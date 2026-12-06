
# Image officielle de Node.js
FROM node:22-alpine

# Dossier de travail dans le conteneur
WORKDIR /app

# Copier les fichiers de dépendances
COPY package*.json ./

# Installer les dépendances de production
RUN npm ci --omit=dev

# Copier le code Backend
COPY . .

# Indiquer le port utilisé par l'API
EXPOSE 3000

# Démarrer le serveur
CMD ["npm", "start"]
