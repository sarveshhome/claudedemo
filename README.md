# ClaudeTodo

A lightweight task-management web app for creating, completing, and deleting todos. See [ClaudeTodo_PRD.md](./ClaudeTodo_PRD.md) for the full product requirements.

## Stack

- **Backend:** Python FastAPI (`backend/`) — exposes a health endpoint and will host the todo API.
- **Frontend:** React + Vite (`frontend/`) — single-page UI.

## Getting started

### Backend

Create and activate a virtual environment, then install dependencies and run the server:

```bash
cd backend
python -m venv .venv          # create the virtual environment
source .venv/bin/activate     # activate it (Windows: .venv\Scripts\activate)
pip install -r requirements.txt
uvicorn main:app --reload
```

> The `.venv/` directory lives under `backend/` and should not be committed. It is already covered by `frontend/.gitignore`; add a `.gitignore` for `backend/` if you init git at the repo root.

Health check: http://localhost:8000/health → `{"status": "ok"}`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

## Project status

Scaffolded. Backend currently provides `GET /health`; the full todo API (per PRD §7) and the todo UI (per PRD §8) are pending.