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



### Mac system installation


`curl -fsSL https://claude.ai/install.sh | bash`

then set path

`echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc && source ~/.zshrc`


check version 

`claude --version`

next step :

.zshrc file set variable


# Claude

```
export ANTHROPIC_BASE_URL="https://ollama.com" 
export ANTHROPIC_AUTH_TOKEN="" 
export ANTHROPIC_API_KEY="" 
export ANTHROPIC_MODEL="glm-5.2:cloud"
```


Next step: 

new terminal -> create one folder then run command 

`claude`

then give prompt 

```
Write a Product Requirements Document for a Todo app called ClaudeTodo.
The app should let users create todos, mark them as complete, and delete them.
The frontend should be React (Vite). The backend should be Python FastAPI.
Keep the PRD clear and concise — one to two pages.
```


```
Read PRD.md and scaffold the ClaudeTodo project from it.
Create:
- backend/ with a FastAPI app (main.py) that has a single GET /health endpoint returning {"status": "ok"}
- backend/requirements.txt with fastapi and uvicorn
- frontend/ using Vite + React (run npm create vite@latest)
- frontend/src/App.jsx showing a "Hello ClaudeTodo" placeholder
- README.md with a brief project description
 
After creating the files, confirm the structure is correct.
```


<img width="1514" height="860" alt="image" src="https://github.com/user-attachments/assets/09796f55-1f34-4484-8674-15c7fbf5cf70" />
