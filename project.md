Here’s a project.md draft plus a sample nginx.conf you can commit to your repo. This will give you both the architectural documentation and a deployment practice file.


INITIAL NAME "AI KNOWLEDGE VAULT" NOW "SYNC-AGENT"
  ---->WE WILL ADD SOME MORE FEATURES FOR PRACTICE PUROSE LIKE SIMPLE AGENTS IN BACKENED ETC.

Project.md – AI Knowledge Vault
📖 Overview
AI Knowledge Vault is a full‑stack warm‑up project built in 3–5 days to demonstrate integration of React, Express.js, FastAPI, LangChain, DeepAgents, and MySQL.
Users can register/login, upload files, and query them through an AI assistant.

🏗️ Architecture
Code
frontend (React) → backend-node (Express.js) → backend-python (FastAPI AI) → MySQL
Frontend (React): UI for login, file upload, and chat.

Backend Node (Express): Handles authentication (JWT), rate limiting, file uploads, and proxies AI queries.

Backend Python (FastAPI): Hosts AI pipelines (LangChain + DeepAgents).

Database (MySQL): Stores users, files, chat history, and logs.

Nginx: Reverse proxy, SSL termination, static file serving.

Docker Compose: Orchestrates all services.

📂 Project Structure
Code
frontend/        # React UI
backend-node/    # Express API Gateway
backend-python/  # FastAPI AI service
db/              # MySQL schema & migrations
nginx/           # Nginx config
docker-compose.yml
🔗 API Endpoints
Auth (/auth)
POST /auth/register → Register new user

POST /auth/login → Login, returns JWT

Upload (/upload)
POST /upload → Upload file (JWT protected)

Query (/query)
POST /query → Send question + fileId, returns AI answer (JWT protected)

🗄️ Database Schema
users
id (PK)

username

email

password_hash

created_at

files
id (PK)

user_id (FK → users.id)

filename

filepath

mimetype

uploaded_at

chats
id (PK)

user_id (FK → users.id)

file_id (FK → files.id, nullable)

question

answer

created_at

api_logs (optional)
id (PK)

user_id (FK → users.id)

endpoint

timestamp

status

🐳 Deployment Notes
Each service runs in its own container.

Nginx acts as a reverse proxy:

https://yourdomain.com/ → React frontend

https://yourdomain.com/api/ → Express backend

Express proxies /query → FastAPI service

MySQL runs as a separate container with persistent volume.

nginx.conf (sample)
nginx
server {
    listen 80;
    server_name yourdomain.com;

    # Redirect HTTP → HTTPS
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl;
    server_name yourdomain.com;

    ssl_certificate     /etc/nginx/certs/fullchain.pem;
    ssl_certificate_key /etc/nginx/certs/privkey.pem;

    # React frontend
    location / {
        root /usr/share/nginx/html;
        index index.html;
        try_files $uri /index.html;
    }

    # Express backend
    location /api/ {
        proxy_pass http://backend-node:4000/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    # FastAPI (optional direct route)
    location /ai/ {
        proxy_pass http://backend-python:5000/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}