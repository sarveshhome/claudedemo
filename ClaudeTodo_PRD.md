# Product Requirements Document: ClaudeTodo

**Version:** 1.0
**Status:** Draft
**Owner:** Product

## 1. Overview

ClaudeTodo is a lightweight task-management web application that lets users create, complete, and delete todos. The goal is a fast, minimal, reliable single-user todo experience — no accounts, no collaboration, no complexity beyond the core loop.

## 2. Goals & Non-Goals

**Goals**
- Provide a fast, distraction-free way to capture and track tasks.
- Deliver a responsive UI that works on desktop and mobile browsers.
- Persist todos so they survive a page reload.

**Non-Goals (v1)**
- User accounts, authentication, and multi-user collaboration.
- Due dates, tags, priorities, or subtasks.
- Offline mode or sync across devices.

## 3. Users & Personas

A single end user (the person running the app locally) who needs a simple list to track personal tasks. No roles, no permissions.

## 4. User Stories

- As a user, I can create a new todo with a text title.
- As a user, I can view all my todos in a single list.
- As a user, I can mark a todo as complete and see its completed state.
- As a user, I can mark a completed todo as incomplete again.
- As a user, I can delete a todo.
- As a user, my todos persist after I reload the page.

## 5. Functional Requirements

| ID | Requirement |
|----|-------------|
| FR1 | Create a todo with a non-empty title (max 280 chars). Empty titles are rejected. |
| FR2 | List all todos, newest first, each showing title and completion status. |
| FR3 | Toggle a todo's completion state (complete ⇄ incomplete). |
| FR4 | Delete a todo by id; deletion is permanent with no undo in v1. |
| FR5 | Todos persist across page reloads via the backend data store. |

**Out of scope:** editing titles, ordering/sorting, filtering, search, bulk actions.

## 6. Data Model

**Todo**

| Field | Type | Notes |
|-------|------|-------|
| `id` | integer | Server-generated, unique. |
| `title` | string | 1–280 chars, required. |
| `completed` | boolean | Defaults to `false`. |
| `created_at` | datetime | Server-generated, ISO 8601. |

## 7. API Specification

Base URL: `/api` (JSON request/response bodies).

| Method | Path | Description | Body / Response |
|--------|------|-------------|-----------------|
| `POST` | `/todos` | Create a todo | Req: `{ "title": string }` → `201` Resp: `Todo` |
| `GET` | `/todos` | List all todos | `200` Resp: `Todo[]` |
| `PATCH` | `/todos/{id}` | Update a todo | Req: `{ "completed": boolean }` → `200` Resp: `Todo` |
| `DELETE` | `/todos/{id}` | Delete a todo | `204` no body |

**Errors:** `400` for invalid input, `404` when id not found.

## 8. Frontend (React + Vite)

- **Stack:** React (function components + hooks), Vite dev server, plain CSS or a minimal UI library.
- **Key components:** `TodoInput` (add), `TodoList` (`TodoItem` rows), `TodoItem` (title, checkbox toggle, delete button).
- **State:** list of todos held in component state, synced to the backend via `fetch`.
- **Behavior:** optimistic UI not required; update from server response. Show a loading state on initial fetch and an empty-state message when there are no todos.
- **Build:** `npm run build` produces static assets; dev server proxies `/api` to the backend.

## 9. Backend (Python FastAPI)

- **Stack:** FastAPI, Pydantic models for request/response validation, SQLAlchemy with SQLite for persistence.
- **Routes:** implement the four endpoints in §7.
- **CORS:** allow the Vite dev origin (`http://localhost:5173`) during development.
- **Validation:** enforce title length via Pydantic; return `400` on violation.
- **Run:** `uvicorn app.main:app --reload`.

## 10. Technical Constraints

- Single-user, single-server deployment; no horizontal scaling concerns.
- SQLite file database is sufficient.
- Browsers: latest evergreen Chrome, Firefox, Safari, Edge.

## 11. UX / Visual Requirements

- Single page: input box + add button at top, list below.
- Completed todos shown with strikethrough title and a checked checkbox.
- Delete button per row; no confirmation dialog in v1.
- Responsive layout usable down to ~360px width.

## 12. Acceptance Criteria

1. A user can add a todo and it appears in the list without a reload.
2. Toggling the checkbox flips the completed state and updates styling.
3. Deleting a row removes it from the list immediately.
4. Reloading the page shows all previously created todos with correct states.
5. Empty/over-length titles are rejected with a clear error.
6. API returns the documented status codes for happy paths and errors.

## 13. Milestones

| Milestone | Description |
|-----------|-------------|
| M1 | Backend API with SQLite persistence passing curl/manual checks. |
| M2 | Frontend wired to API covering all user stories. |
| M3 | End-to-end verification of acceptance criteria. |

## 14. Open Questions

- Should delete require a confirmation? (v1 decision: no.)
- Future support for editing titles or sorting? (Deferred beyond v1.)