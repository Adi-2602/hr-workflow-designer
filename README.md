# HR Workflow Designer (React + React Flow) — Prototype

A mini **HR Workflow Designer** where an HR admin can visually create and test internal workflows such as onboarding, leave approval, or document verification.

## Features

- Drag-and-drop workflow canvas (React Flow)
- Custom node types: **Start**, **Task**, **Approval**, **Automated Step**, **End**
- Right-side **Inspector** with dynamic configuration forms per node type
- Mock API layer via **local dev mocks** (no backend required):
  - `GET /automations` returns available automation actions
  - `POST /simulate` returns a mock execution log
- Sandbox panel:
  - Validates workflow structure (start/end rules, missing connections, cycles)
  - Serializes workflow JSON
  - Runs simulation and displays step-by-step log

## Tech Stack

- React 18 + TypeScript
- Vite
- React Flow
- Zustand (state store)
- Local in-app mocks in development

## Getting Started

```bash
npm install
npm run dev
```

Open: http://localhost:5173

## How to Use

1. Drag nodes from the left palette onto the canvas.
2. Connect nodes by dragging handles.
3. Click a node to edit its configuration in the right Inspector.
4. Delete nodes with **Delete/Backspace**.
5. Click an edge to delete it.
6. Use **Sandbox → Run Simulation** to validate & simulate.

## Architecture Notes

- `src/workflow/*` contains the domain model and graph logic:
  - `types.ts` — strong types for workflow node data
  - `store.ts` — Zustand store, source of truth for React Flow nodes/edges
  - `validate.ts` — structural validation rules
  - `serialize.ts` — converts graph to JSON and produces a simple traversal order
- `src/ui/*` contains UI modules:
  - `ui/canvas` — canvas and palette
  - `ui/nodes` — custom node renderers (card-style)
  - `ui/forms` — node configuration forms
  - `ui/panels` — inspector and sandbox
- `src/api/*` wraps fetch calls and keeps the data layer separate.
- Local mocks live in `src/api/client.ts` and emulate `/automations` and `/simulate` during development.

## Assumptions / Tradeoffs

- Simulation traversal is **linear**: from Start, follow the **first outgoing edge**.
  - This keeps the prototype small; branching execution can be added later.
- Validation is basic but demonstrates graph reasoning:
  - exactly one Start
  - at least one End (warning)
  - start has no incoming, end has no outgoing
  - warns on missing in/out connections
  - cycles not allowed

## If I had more time

- Branching simulation + decision outcomes (approve/reject paths)
- Import/Export JSON
- Visual error badges on nodes
- Undo/Redo
- Auto-layout (DAG)
