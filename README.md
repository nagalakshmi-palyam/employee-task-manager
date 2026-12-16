# Interactive Employee Task Manager

A frontend-only task manager built with **Next.js (App Router)**, **React**, **TypeScript**, and **Tailwind CSS**. Users can add daily tasks, mark them as completed or pending, filter by title and status, switch between light and dark themes, and delete tasks without a page refresh.

> **Scope:** Frontend-only in-memory state (`useState`). Tasks reset on page refresh; no database or external API is used.

---

## Features

- **Add Tasks with Validation:** Enter a task title and submit via **+ Add Task** or the `Enter` key. Empty and whitespace-only inputs are rejected with an inline error (`Please enter a task!`).
- **Live Summary Counts:** Displays derived **Total Tasks**, **Completed**, and **Pending** counts in real time.
- **Toggle Completion:** Check or click any task row to toggle between **Pending** and **Completed** (with strike-through text and status pill updates). Pending tasks stay at the top while completed tasks automatically move below.
- **Delete Tasks:** Remove individual tasks with an accessible trash-icon button, including cleanly resetting back to `"No tasks available"` when the last task is deleted.
- **Title & Status Filtering:** Search tasks by title (with a clear button) and filter by **All**, **Pending**, or **Completed**, showing `"No tasks match your filters"` with a **Clear filters** reset when no items match.
- **Light & Dark Themes:** Toggle between the document-inspired navy/ice-blue light theme and a high-contrast dark theme.

---

## Project Structure

```text
employee-task-manager/
├── app/
│   ├── globals.css       # Tailwind CSS setup and base styles
│   ├── layout.tsx        # Root layout, Geist fonts, and page metadata
│   └── page.tsx          # Main Client Component with state, filters, and summary cards
├── assets/
│   ├── app-demo.mp4             # End-to-end application walkthrough video
│   ├── Desktop_layout.png       # Desktop task list & summary layout
│   ├── mobile_layout.png        # Responsive mobile layout
│   ├── empty_tasks_message.png  # Empty state ("No tasks available")
│   └── valid_input_message.png  # Inline validation alert for empty input
├── components/
│   └── TaskItem.tsx      # Reusable task row component with typed props
├── types/
│   └── task.ts           # Task TypeScript type definition
└── package.json
```

---

## How `useState` and Core React Concepts Work Here

- **`"use client"`:** Marks `app/page.tsx` and `components/TaskItem.tsx` as Client Components so React hooks and browser event handlers (`onSubmit`, `onChange`, `onClick`) can run.
- **`useState`:** `Home` stores `tasks`, `taskInput`, `error`, `isDark`, `searchQuery`, and `statusFilter` in React state. Calling a state setter (`setTasks`, `setTaskInput`, etc.) triggers a React re-render so the UI updates immediately without a page reload.
- **Immutable Updates (`map()` & `filter()`):**
  - Adding a task creates a new array (`[...prevTasks, newTask]`).
  - Toggling completion maps over `prevTasks` and returns a new object for the matching `id`.
  - Deleting a task uses `filter()` to exclude the matching `id`.
- **Stable Keys:** Each `<TaskItem />` uses `key={task.id}` (not the array index) so React tracks each row accurately when tasks are filtered or deleted.
- **Conditional Rendering:** Renders `"No tasks available"` when `tasks.length === 0`, `"No tasks match your filters"` when `filteredTasks.length === 0`, inline validation alerts when `error` is set, and `"Completed"` / `"Pending"` badges from `task.completed`.

---

## Getting Started

1. **Install dependencies** (if not already installed):
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Demo Video

- [Watch Application Walkthrough Video (`app-demo.mp4`)](./assets/app-demo.mp4)

Covers empty state, inline input validation, adding tasks, toggling completion (with completed tasks moving below pending tasks), title and status filtering, Light/Dark theme switching, and task deletion.

---

## Screenshots

### Desktop Layout
![Employee Task Manager Desktop Layout](./assets/Desktop_layout.png)

### Mobile Layout
![Employee Task Manager Mobile Layout](./assets/mobile_layout.png)

### Empty State
![Employee Task Manager Empty State](./assets/empty_tasks_message.png)

### Input Validation
![Employee Task Manager Input Validation](./assets/valid_input_message.png)

---

## QA Verification & Checks

### Static Checks
- `npx tsc --noEmit` — **Passed** (0 errors)
- `npm run lint` — **Passed** (0 errors)

### Functional QA Test Results (`http://localhost:3000`)

**Result:** **7 / 7 Passed** (0 console or page errors)

| # | Test Case | Expected Behavior | Status |
|---|---|---|---|
| 1 | Initial empty state | Heading is `"Employee Task Manager"`, counts are `0 / 0 / 0`, and `"No tasks available"` is shown | Pass |
| 2 | Empty & whitespace validation | Submitting `""` or `"   "` shows `"Please enter a task!"` and keeps counts at `0 / 0 / 0` | Pass |
| 3 | Add 3 tasks | Adding `"Employee onboarding"`, `"Prepare weekly report"` (via `Enter`), and `"Attend team meeting"` clears the input each time and updates counts to `3 / 0 / 3` | Pass |
| 4 | Toggle completion | Checking `"Employee onboarding"` changes status to `"Completed"`, applies `line-through`, and updates counts to `3 / 1 / 2` | Pass |
| 5 | Title & status filtering | Title search (`"report"`), status buttons (`Completed`, `Pending`, `All`), and no-match state (`"No tasks match your filters"` + `"Clear filters"`) work as expected | Pass |
| 6 | Theme toggle | Switching between `"Dark Theme"` and `"Light Theme"` updates page/card colors and button label cleanly | Pass |
| 7 | Delete tasks (incl. last task) | Deleting tasks updates counts step-by-step; deleting the last task restores `0 / 0 / 0` and `"No tasks available"` | Pass |
