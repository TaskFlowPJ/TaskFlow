<<<<<<< HEAD

# TaskFlow – Frontend

## 1. Présentation du projet

TaskFlow est une application web de gestion des tâches développée dans le cadre d'un mini-projet DevOps.

Cette partie concerne le développement et le déploiement du frontend de l'application. Elle propose une interface simple et intuitive permettant de naviguer entre les différentes fonctionnalités de gestion des tâches.

Le frontend est développé avec **React** et **Vite**.

## 2. Technologies utilisées

- React 19
- React Router
- Vite
- CSS
- Docker
- Nginx
- Kubernetes
- Minikube
- Docker Hub

## 3. Fonctionnalités

Le frontend comprend les pages et composants suivants :

- **Login** : page de connexion.
- **Register** : page d'inscription.
- **Dashboard** : tableau de bord principal.
- **All Tasks** : affichage de toutes les tâches.
- **Completed Tasks** : affichage des tâches terminées.
- **Add Task** : ajout d'une tâche.
- **Edit Task** : modification d'une tâche.
- **Sidebar et Navbar** : navigation dans l'application.

> Remarque : les formulaires Login et Register sont actuellement des interfaces frontend. Leur fonctionnement réel nécessite l'intégration avec le backend.

## 4. Structure du projet

```text
frontend/
├── src/
│   ├── components/
│   │   ├── AddTask.jsx
│   │   ├── EditTask.jsx
│   │   ├── Navbar.jsx
│   │   └── Sidebar.jsx
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── AllTasks.jsx
│   │   ├── Completed.jsx
│   │   ├── Login.jsx
│   │   └── Register.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── Dockerfile
├── package.json
└── package-lock.json
```

## 5. Installation et exécution locale

### Prérequis

- Node.js
- npm

### Installer les dépendances

```bash
cd frontend
npm install
```

### Lancer l'application

```bash
npm run dev
```

L'application sera accessible sur :

http://localhost:5173

### Construire l'application

```bash
npm run build
```

Les fichiers de production seront générés dans le dossier `dist/`.

## 6. Conteneurisation avec Docker

Un Dockerfile multi-stage est utilisé pour construire l'application React avec Node.js, puis servir les fichiers générés avec Nginx.

### Construire l'image Docker

Depuis le dossier `frontend` :

```bash
docker build -t taskflow-frontend .
```

### Exécuter le conteneur

```bash
docker run -d -p 8081:80 --name taskflow-frontend-container taskflow-frontend
```

L'application sera accessible sur :

http://localhost:8081

### Publier l'image sur Docker Hub

```bash
docker tag taskflow-frontend ghanmimolka/taskflow-frontend:latest
docker push ghanmimolka/taskflow-frontend:latest
```

Une deuxième version de l'image a également été publiée avec le tag `v2`.

## 7. Déploiement avec Kubernetes et Minikube

Le frontend est déployé dans un cluster Kubernetes local exécuté avec Minikube.

Les fichiers de configuration se trouvent dans le dossier `kubernetes/` :

- `frontend-deployment.yaml` : définit le Deployment et les réplicas.
- `frontend-service.yaml` : expose le frontend avec un Service de type NodePort.

### Démarrer Minikube
=======
# TaskFlow – DevOps Project

## 1. Project Overview

**TaskFlow** is a task management application developed as part of a DevOps practical project.

The application allows users to register, log in, and manage their personal tasks through a REST API.

The project focuses on containerization with Docker and application deployment using Kubernetes.

## 2. Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | REST API |
| PostgreSQL 15 | Database |
| Docker | Application containerization |
| Kubernetes | Application orchestration |
| Minikube | Local Kubernetes cluster |
| Git & GitHub | Version control |
| Postman | API testing |

## 3. Project Features

- User registration
- User authentication using JWT
- Create tasks
- Display tasks
- Display a task by ID
- Update tasks
- Delete tasks
- Filter tasks by status
- Filter tasks by priority
- Update task status

### Task Status

- `TODO`
- `IN_PROGRESS`
- `DONE`

### Task Priority

- `LOW`
- `MEDIUM`
- `HIGH`

## 4. Project Structure

```text
Lab5-taskFlow/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   └── routes/
│   ├── .dockerignore
│   ├── .gitignore
│   ├── Dockerfile
│   ├── package.json
│   └── package-lock.json
│
├── database/
│   └── schema.sql
│
├── k8s/
│   ├── namespace.yaml
│   ├── backend-configmap.yaml
│   ├── backend-deployment.yaml
│   ├── backend-service.yaml
│   ├── postgres-deployment.yaml
│   ├── postgres-pvc.yaml
│   ├── postgres-secret.yaml
│   └── postgres-service.yaml
│
└── README.md
```

## 5. Backend Configuration

The backend uses environment variables to connect to PostgreSQL.

| Variable | Description |
|---|---|
| `PORT` | Backend port |
| `DB_HOST` | Database host |
| `DB_PORT` | Database port |
| `DB_NAME` | Database name |
| `DB_USER` | Database username |
| `DB_PASSWORD` | Database password |
| `JWT_SECRET` | JWT signing secret |

Sensitive values must be configured locally and must never be committed to GitHub.

## 6. Docker Setup

### Build the backend image

From the project root:

```bash
docker build -t taskflow-backend:v1 ./backend
```

### Verify the image

```bash
docker images
```

## 7. Kubernetes Deployment

The application is deployed using Minikube.

### Step 1: Start Minikube
>>>>>>> backend-branche

```bash
minikube start --driver=docker
```

<<<<<<< HEAD
### Déployer le frontend

Depuis la racine du projet :

```bash
kubectl apply -f kubernetes/frontend-deployment.yaml
kubectl apply -f kubernetes/frontend-service.yaml
```

### Vérifier le déploiement

```bash
kubectl get pods
kubectl get deployments
kubectl get services
```

### Accéder à l'application

```bash
minikube service frontend-service
```

## 8. Tests Kubernetes réalisés

### Auto-healing

Suppression volontaire d'un Pod :

```bash
kubectl delete pod -l app=frontend
```

Kubernetes a automatiquement créé un nouveau Pod afin de maintenir le nombre de réplicas souhaité.

### Scalabilité

Augmentation du nombre de réplicas à trois :

```bash
kubectl scale deployment frontend-deployment --replicas=3
```

Vérification :

```bash
kubectl get pods
kubectl get deployments
```

Trois Pods ont été créés et sont passés à l'état Running.

### Rolling Update

Création et publication d'une nouvelle version de l'image Docker :

```bash
docker build -t ghanmimolka/taskflow-frontend:v2 .
docker push ghanmimolka/taskflow-frontend:v2
```

Mise à jour du Deployment Kubernetes :

```bash
kubectl set image deployment/frontend-deployment frontend=ghanmimolka/taskflow-frontend:v2
```

Vérification :

```bash
kubectl rollout status deployment/frontend-deployment
kubectl get pods
kubectl get deployment frontend-deployment -o wide
```

La mise à jour s'est terminée avec succès.

## 9. Docker Hub

Image Docker du frontend :

https://hub.docker.com/r/ghanmimolka/taskflow-frontend

## 10. GitHub

Dépôt du projet :

https://github.com/BenWhidaAchwek/TaskFlow

Branche frontend :

`frontend-branch`

## 11. Conclusion

La partie frontend de TaskFlow a été développée avec React et conteneurisée avec Docker.

Son déploiement a été réalisé avec Kubernetes sur Minikube. Les tests d'auto-healing, de scalabilité et de rolling update ont permis de vérifier le fonctionnement de l'orchestration et la disponibilité de l'application.
=======
### Step 2: Create the namespace

```bash
kubectl apply -f k8s/namespace.yaml
```

### Step 3: Configure application settings

```bash
kubectl apply -f k8s/backend-configmap.yaml
```

Configure the Kubernetes Secret locally with the required database credentials and JWT secret. Do not apply the placeholder Secret template as real credentials.

### Step 4: Deploy PostgreSQL

```bash
kubectl apply -f k8s/postgres-pvc.yaml
kubectl apply -f k8s/postgres-deployment.yaml
kubectl apply -f k8s/postgres-service.yaml
```

### Step 5: Deploy the backend

```bash
kubectl apply -f k8s/backend-deployment.yaml
kubectl apply -f k8s/backend-service.yaml
```

### Step 6: Verify the deployment

```bash
kubectl get all -n taskflow
```

### Step 7: Access the backend

```bash
minikube service backend-service -n taskflow --url
```

Keep the terminal open while using the generated URL.

## 8. Kubernetes Architecture

The project uses the following components:

- **Namespace:** Isolates TaskFlow resources.
- **Backend Deployment:** Runs two backend replicas.
- **Backend Service:** Exposes the backend through NodePort.
- **PostgreSQL Deployment:** Runs the database.
- **PostgreSQL Service:** Provides internal database communication.
- **ConfigMap:** Stores non-sensitive configuration.
- **Secret:** Stores sensitive configuration.
- **PersistentVolumeClaim:** Provides persistent database storage.

## 9. API Endpoints

All task endpoints require JWT authentication.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |

### Tasks

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks/add` | Create a task |
| GET | `/api/tasks/all` | Get all user tasks |
| GET | `/api/tasks/:id` | Get a task by ID |
| PUT | `/api/tasks/update/:id` | Update a task |
| PATCH | `/api/tasks/update-status/:id` | Update task status |
| DELETE | `/api/tasks/delete/:id` | Delete a task |
| GET | `/api/tasks/filter/status?status=TODO` | Filter by status |
| GET | `/api/tasks/filter/priority?priority=HIGH` | Filter by priority |

### Authentication Header

For protected endpoints, use:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

## 10. Testing

The API was tested using Postman.

Tests include:

- User registration
- User login and JWT generation
- Task creation
- Task retrieval
- Task update
- Task status update
- Task deletion
- Task filtering
- PostgreSQL connectivity
- Data persistence after PostgreSQL Pod restart

## 11. Data Persistence

PostgreSQL uses a PersistentVolumeClaim named `postgres-pvc`.

The database data is stored in persistent storage, allowing it to remain available when the PostgreSQL Pod is recreated.

## 12. Project Repository

GitHub: https://github.com/BenWhidaAchwek/TaskFlow

## 13. Conclusion

TaskFlow demonstrates the use of DevOps practices to containerize and deploy a backend application.

Docker is used to package the backend application, while Kubernetes manages deployments, services, configuration, replicas, and persistent database storage.

The application was successfully deployed and tested in a local Minikube cluster.
>>>>>>> backend-branche
