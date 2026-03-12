FROM node:16

WORKDIR /app

# Copier package.json et package-lock.json
COPY package*.json ./

# Installer les dépendances
RUN npm install

# Copier tout le backend (y compris db.js)
COPY . .

EXPOSE 5000

CMD ["node", "app.js"]
