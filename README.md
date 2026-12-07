# TaskFlow – Frontend

## 1. Project Overview

TaskFlow is a web-based task management application developed as part of a DevOps project.

The frontend is developed using **React 19 and Vite**. It provides the user interface for authentication and task management, and communicates with the backend through REST API requests.

The frontend is containerized using Docker and deployed on a local Kubernetes cluster using Minikube.

## 2. Tech Stack

| Technology | Technical Role |
|---|---|
| React 19 | Component-based UI development |
| JavaScript | Application logic and interactions |
| Vite | Development server and production build |
| React Router | Client-side routing and navigation |
| CSS | User interface styling |
| Node.js | Frontend build environment |
| Nginx | Production web server |
| Docker | Frontend containerization |
| Docker Hub | Docker image registry |
| Kubernetes | Container orchestration |
| Minikube | Local Kubernetes environment |
| GitHub Actions | CI/CD automation |

## 3. Frontend Architecture

The frontend follows a component-based architecture. Pages are separated from reusable UI components and API services.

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
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── Dockerfile
├── package.json
└── package-lock.json
```

**Main responsibilities:**

- `pages/`: contains the application's main screens.
- `components/`: contains reusable interface components.
- `services/api.js`: handles communication with the backend API.
- `App.jsx`: manages application routing, authentication checks and task state.
- `main.jsx`: initializes the React application.

## 4. Authentication & Routing

The frontend implements token-based authentication using JWT.

- The Login page sends the user's credentials to the backend.
- After successful authentication, the received token is stored in `localStorage`.
- The application checks whether a token exists before displaying protected pages.
- Unauthenticated users are redirected to `/login`.
- React Router manages navigation between the application pages.

The main routes are:

| Route | Page | Access |
|---|---|---|
| `/login` | Login | Public |
| `/register` | Register | Public |
| `/` | Dashboard | Protected |
| `/tasks` | All Tasks | Protected |
| `/completed` | Completed Tasks | Protected |

The frontend route protection improves navigation security, while actual token validation and authorization must be enforced by the backend.

## 5. API Integration

The frontend communicates with the backend through HTTP requests using a REST API.

The API service centralizes operations such as:

- User login and registration.
- Retrieving tasks.
- Creating new tasks.
- Updating existing tasks.
- Deleting tasks.
- Updating task status.

For protected requests, the JWT is sent in the Authorization header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

This separation between UI components and API services makes the application easier to maintain.

## 6. Dockerization

The frontend uses a **multi-stage Docker build**.

1. **Build stage:** Node.js installs dependencies and generates optimized production files using Vite.
2. **Production stage:** Nginx serves the generated static files.

This approach separates the development/build environment from the production runtime.

Build the image:

```bash
docker build -t taskflow-frontend .
```

Run the container:

```bash
docker run -d -p 8081:80 --name taskflow-frontend-container taskflow-frontend
```

The application is then accessible at:

`http://localhost:8081`

Docker Hub repository:

https://hub.docker.com/r/ghanmimolka/taskflow-frontend

## 7. Kubernetes Deployment

The frontend is deployed on Minikube using Kubernetes Deployment and Service resources.

- **Deployment:** manages the frontend Pods and desired replica count.
- **Pods:** run the frontend containers.
- **Service:** exposes the frontend inside or outside the cluster.
- **Replicas:** maintain multiple instances of the application.
- **Rolling Update:** replaces old application versions with new ones progressively.

Apply the Kubernetes configuration:

```bash
kubectl apply -f kubernetes/frontend-deployment.yaml
kubectl apply -f kubernetes/frontend-service.yaml
```

Check the deployment:

```bash
kubectl get pods -n taskflow
kubectl get deployments -n taskflow
kubectl get services -n taskflow
```

Scale the frontend:

```bash
kubectl scale deployment frontend-deployment --replicas=3 -n taskflow
```

Check the rollout:

```bash
kubectl rollout status deployment/frontend-deployment -n taskflow
```

Access the application:

```bash
minikube service frontend-service -n taskflow --url
```

## 8. CI/CD Pipeline

A GitHub Actions workflow automates the frontend delivery process.

The pipeline includes the following stages:

1. **Source:** detects changes pushed to configured GitHub branches.
2. **Build and Test:** installs dependencies and executes the configured build and test steps.
3. **Docker Build:** creates the frontend Docker image.
4. **Docker Push:** publishes the image to Docker Hub.
5. **Deployment:** updates the Kubernetes deployment using a self-hosted GitHub Actions runner.

The self-hosted runner connects GitHub Actions to the local Minikube cluster.

This automation reduces manual deployment operations and makes application updates more consistent.

## 9. Installation & Execution

### Prerequisites

- Node.js and npm
- Docker Desktop
- kubectl
- Minikube

### Run locally

```bash
cd frontend
npm install
npm run dev
```

The development server is available at:

`http://localhost:5173`

### Generate production build

```bash
npm run build
```

### Deploy with Minikube

```bash
minikube start
kubectl apply -f kubernetes/frontend-deployment.yaml
kubectl apply -f kubernetes/frontend-service.yaml
kubectl get pods -n taskflow
minikube service frontend-service -n taskflow --url
```

## 10. Conclusion

The TaskFlow frontend demonstrates the integration of modern frontend development with DevOps practices.

React and Vite are used to develop the interface, Docker and Nginx provide production containerization, and Kubernetes with Minikube manages deployment and scaling.
Finally, GitHub Actions automates the build, image publication and deployment process through a self-hosted runner.
 

# TaskFlow — Backend 
## 1. Project Overview
TaskFlow is a web-based task management application developed as part of a DevOps project.

The backend is developed using **Node.js 22 and Express**. It provides a REST API for user authentication and task management (CRUD). It communicates with a **PostgreSQL** database and enforces security using **JWT (JSON Web Tokens)** and **bcrypt** for password hashing.

The backend is containerized using Docker and deployed on a local Kubernetes cluster using Minikube.
.
## 2. Tech Stack
| Technology | Technical Role |
|---|---|
| Node.js 22 | JavaScript runtime environment |
| Express | Web framework for REST API |
| JavaScript | Application logic |
| PostgreSQL | Relational database |
| `pg` | PostgreSQL driver for Node.js |
| bcrypt | Password hashing |
| jsonwebtoken | JWT generation and verification |
| dotenv | Environment variables management |
| Node.js Test Runner | Unit testing framework |
| Docker | Backend containerization |
| Docker Hub | Docker image registry |
| Kubernetes | Container orchestration |
| Minikube | Local Kubernetes environment |
| GitHub Actions | CI/CD automation |
## 3. Architecture

backend/
├── src/
│ ├── config/
│ │ └── db.js # Configuration du pool PostgreSQL
│ ├── controllers/
│ │ ├── authController.js # Logique Inscription / Connexion
│ │ └── taskController.js # Logique CRUD des tâches
│ ├── middleware/
│ │ └── authMiddleware.js # Vérification des tokens JWT
│ └── routes/
│ ├── authRoutes.js # Routes /auth
│ └── taskRoutes.js # Routes /tasks
├── tests/
│ └── health.test.js # Tests unitaires (Node Test Runner)
├── app.js # Configuration Express (middlewares, routes)
├── server.js # Point d'entrée (démarrage du serveur)
├── Dockerfile # Image Docker du backend
└── package.json
## 4.Prérequis
- **Node.js** >= 22
- **npm** >= 10
- **PostgreSQL** >= 15 (ou via Docker)
- **Docker** (optionnel, pour le déploiement)

---

##  5.Installation

Se placer dans le dossier backend
cd backend
 Installer les dépendances
npm install
---

## 6.Variables d'environnement
Créer un fichier .env à la racine du dossier backend :

PORT=3000
NODE_ENV=development

Base de données
DB_HOST=127.0.0.1
DB_PORT=5432
DB_NAME=taskflow_db
DB_USER=postgres
DB_PASSWORD=your_password

JWT
JWT_SECRET=votre_secret_jwt_tres_long_et_securise
remarque : Ne jamais commiter le fichier .env sur Git. Il est déjà ignoré via .gitignore.
---
## 7.Base de données
Le schéma SQL se trouve dans database/schema.sql. Pour l'initialiser :
Option 1 : Localement avec psql
psql -U postgres -d taskflow_db -f ../database/schema.sql
Option 2 : Via Docker
docker run -d --name postgres-taskflow \
  -e POSTGRES_DB=taskflow_db \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=your_password \
  -p 5432:5432 \
  postgres:15
 Puis appliquer le schéma
docker exec -i postgres-taskflow psql -U postgres -d taskflow_db < ../database/schema.sql
---
## 8.Lancement
cd backend 
npm run dev
---
## 9.Tests
Le projet utilise le Node.js Test Runner natif (node:test)
npm test
---
## 10.Docker
### Construire l'image
docker build -t taskflow-backend:v1 .
### Lancer le conteneur
docker run -d --name taskflow-backend \
  -p 3000:3000 \
  --env-file .env \
  taskflow-backend:v1
### Via Docker Hub (image publiée)
docker pull achwekabo/taskflow-backend:v1
docker run -d -p 3000:3000 --env-file .env achwekabo/taskflow-backend:v1

## 11.Kubernetes
Le déploiement K8s est automatisé via GitHub Actions. Les manifestes se trouvent dans k8s/ à la racine du projet :

namespace.yaml ===================> Namespace taskflow
postgres-secret.yaml=============> 	Credentials PostgreSQL
postgres-pvc.yaml=================>	Volume persistant pour PostgreSQL
postgres-deployment.yaml==========>	Déploiement PostgreSQL
postgres-service.yaml============>	Service PostgreSQL (ClusterIP)
backend-configmap.yaml===========>	Variables de config (DB host, port, etc.)
backend-deployment.yaml==========>	Déploiement du backend (2 replicas)
backend-service.yaml==============>	Service backend (NodePort 30081)

### 12.Commandes utiles
Appliquer tous les manifestes
kubectl apply -f k8s/

Vérifier les pods
kubectl get pods -n taskflow

Voir les logs du backend
kubectl logs -l app=backend -n taskflow

Accéder au backend via NodePort
minikube service backend-service -n taskflow