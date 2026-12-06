
# Étape 1 : utiliser une image Node.js
FROM node:22-alpine AS build

# Étape 2 : définir le dossier de travail
WORKDIR /app

# Étape 3 : copier les fichiers de dépendances
COPY package*.json ./

# Étape 4 : installer les dépendances
RUN npm ci

# Étape 5 : copier le code source
COPY . .

# Étape 6 : construire l'application React
RUN npm run build

# Étape 7 : utiliser Nginx pour servir le frontend
FROM nginx:alpine

# Étape 8 : copier les fichiers compilés
COPY --from=build /app/dist /usr/share/nginx/html

# Étape 9 : configurer Nginx avec notre proxy API
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Étape 10 : exposer le port 80
EXPOSE 80

# Étape 11 : démarrer Nginx
CMD ["nginx", "-g", "daemon off;"]
