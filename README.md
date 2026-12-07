
#  ProprietyHub

### Plateforme web de gestion et de découverte de biens immobiliers

##  Présentation

**ProprietyHub** est une application web immobilière développée avec la stack MERN (MongoDB, Express.js, React.js et Node.js).

Elle permet aux utilisateurs de consulter des annonces immobilières, publier leurs propres biens, gérer leurs annonces, ajouter des propriétés aux favoris et communiquer avec les propriétaires grâce à une messagerie intégrée.

La plateforme dispose également d'un espace administrateur permettant de gérer les utilisateurs et les annonces.

##  Objectifs du projet

- Faciliter la recherche de biens immobiliers.
- Simplifier la publication et la gestion des annonces.
- Permettre aux utilisateurs de sauvegarder leurs annonces favorites.
- Faciliter la communication entre acheteurs et propriétaires.
- Assurer une gestion centralisée grâce à un espace administrateur.


##  Fonctionnalités principales

###  Espace utilisateur
- Inscription et connexion sécurisées.
- Gestion du profil personnel.
- Modification du mot de passe.
- Consultation des annonces immobilières.
- Recherche par ville et filtrage par type de bien.
- Consultation des détails d'une annonce.

###  Gestion des annonces
- Publication d'une annonce immobilière.
- Modification de ses propres annonces.
- Suppression de ses propres annonces.
- Consultation de ses annonces personnelles.

###  Gestion des favoris
- Ajout d'annonces aux favoris.
- Suppression des annonces des favoris.
- Consultation de la liste des favoris.

###  Messagerie
- Envoi de messages aux propriétaires.
- Consultation des messages reçus.
- Gestion de l'état de lecture des messages.

###  Espace administrateur
- Consultation des utilisateurs.
- Gestion des utilisateurs.
- Consultation et gestion des annonces.

##  Technologies utilisées

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Axios
- React Router

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

### Outils de développement
- Visual Studio Code
- MongoDB
- Postman
- Git et GitHub


##  Structure du projet

ProprietyHub/
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
└── README.md

##  Installation et exécution

### 1. Prérequis

- Node.js et npm
- MongoDB
- Git

### 2. Cloner le projet

```bash
git clone https://github.com/rahmajoulak19-lang/ProprietyHub.git
cd ProprietyHub
```

### 3. Installer le backend

```bash
cd backend
npm install
```

Créer un fichier `.env` dans le dossier backend et configurer les variables suivantes :

```env
PORT=5000
MONGO_URI=l'adresse de connexion à la base de données MongoDB
JWT_SECRET=une clé secrète personnelle utilisée pour sécuriser les tokens JWT
```

Démarrer le backend :

```bash
npm run dev
```

### 4. Installer le frontend

Dans un deuxième terminal :

```bash
cd frontend
npm install
npm run dev
```

### 5. Accéder à l'application

Frontend : http://localhost:5173

Backend : http://localhost:5000

##  Auteur

Projet académique réalisé dans le cadre du développement d'une application web MERN.
