AI Knowledge Vault
A full‑stack warm‑up project that integrates React, Express.js, FastAPI, LangChain, DeepAgents, and MySQL.
Users can register/login, upload files, and query them through an AI assistant.

🚀 Features
User authentication with JWT

Rate limiting middleware

File upload & metadata storage

AI query pipeline using LangChain + DeepAgents

Chat history stored in MySQL

Modular services containerized with Docker

📂 Project Structure
Code
frontend/        # React UI
backend-node/    # Express.js API Gateway (auth, uploads, proxy)
backend-python/  # FastAPI AI service (LangChain + DeepAgents)
db/              # MySQL schema & migrations
docker-compose.yml
🗄️ Database Schema
users: id, username, email, password_hash, created_at

files: id, user_id, filename, filepath, mimetype, uploaded_at

chats: id, user_id, file_id, question, answer, created_at

api_logs (optional): id, user_id, endpoint, timestamp, status

⚙️ Setup
Clone the repo:

bash
git clone https://github.com/sairiamu/sys-agent.git
cd sys-agent
Start services with Docker:

bash
docker-compose up --build
Access:

Frontend: http://localhost:3000

Express API: http://localhost:4000

FastAPI AI: http://localhost:5000

MySQL: localhost:3306

📅 Suggested Sprint Plan
Day 1: Auth + DB setup

Day 2: File upload + storage

Day 3: AI pipeline integration

Day 4: Connect frontend to backend

Day 5: Dockerize & polish

📝 Notes
This is a warm‑up project: keep features minimal but functional.

Expand README later with screenshots, API docs, and deployment notes.