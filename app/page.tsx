
"use client";

import { useState } from "react";
import type { Task } from "../types/task";
import TaskItem from "../components/TaskItem";

export default function Home() {

  // Store all tasks
  const [tasks, setTasks] = useState<Task[]>([]);
  const [taskInput, setTaskInput] = useState("");
  const [error, setError] = useState("");
  const [isDark, setIsDark] = useState(false);

  // Calculate task counts
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = totalTasks - completedTasks;


  // Add a new task
  const handleAddTask = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedTask = taskInput.trim();

    if (!trimmedTask) {
      setError("Please enter a task!");
      return;
    }

    const id =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

    const newTask: Task = {
      id,
      title: trimmedTask,
      completed: false,
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
    setTaskInput("");
    setError("");
  };


  // Toggle task completion
  const handleToggle = (id: string) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // Delete a task
  const handleDelete = (id: string) => {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id)
    );
  };

  return (
    <main
      className={`min-h-screen px-4 py-8 transition-colors sm:px-8 ${
        isDark
          ? "bg-slate-950 text-slate-100"
          : "bg-[#f4f7fb] text-[#0f2d52]"
      }`}
    >

      <div className="mx-auto max-w-4xl">

        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1
              className={`text-3xl font-bold tracking-tight ${
                isDark ? "text-white" : "text-[#0f2d52]"
              }`}
            >
              Employee Task Manager
            </h1>
            <p
              className={`mt-1 text-sm ${
                isDark ? "text-slate-400" : "text-slate-600"
              }`}
            >
              Add, track, and manage daily employee tasks.
            </p>
          </div>

          <button
            type="button"
            aria-pressed={isDark}
            onClick={() => setIsDark((prev) => !prev)}
            className={`self-start rounded-xl border px-4 py-2 text-sm font-medium shadow-sm transition sm:self-auto ${
              isDark
                ? "border-slate-700 bg-slate-900 text-slate-100 hover:bg-slate-800"
                : "border-[#c8daec] bg-white text-[#0f2d52] hover:bg-[#e8f0f8]"
            }`}
          >
            {isDark ? "Light Theme" : "Dark Theme"}
          </button>
        </div>

        {/* Task Summary */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

          <div
            className={`rounded-xl border p-5 shadow-sm transition-colors ${
              isDark
                ? "border-slate-800 bg-slate-900"
                : "border-[#c8daec] bg-[#e8f0f8]"
            }`}
          >
            <h2
              className={`text-sm font-medium ${
                isDark ? "text-slate-400" : "text-[#365578]"
              }`}
            >
              Total Tasks
            </h2>
            <p
              className={`mt-1 text-3xl font-bold ${
                isDark ? "text-white" : "text-[#0f2d52]"
              }`}
            >
              {totalTasks}
            </p>
          </div>

          <div
            className={`rounded-xl border p-5 shadow-sm transition-colors ${
              isDark
                ? "border-slate-800 bg-slate-900"
                : "border-[#c8daec] bg-[#e8f0f8]"
            }`}
          >
            <h2
              className={`text-sm font-medium ${
                isDark ? "text-slate-400" : "text-[#365578]"
              }`}
            >
              Completed
            </h2>
            <p
              className={`mt-1 text-3xl font-bold ${
                isDark ? "text-emerald-400" : "text-emerald-700"
              }`}
            >
              {completedTasks}
            </p>
          </div>

          <div
            className={`rounded-xl border p-5 shadow-sm transition-colors ${
              isDark
                ? "border-slate-800 bg-slate-900"
                : "border-[#c8daec] bg-[#e8f0f8]"
            }`}
          >
            <h2
              className={`text-sm font-medium ${
                isDark ? "text-slate-400" : "text-[#365578]"
              }`}
            >
              Pending
            </h2>
            <p
              className={`mt-1 text-3xl font-bold ${
                isDark ? "text-amber-400" : "text-amber-700"
              }`}
            >
              {pendingTasks}
            </p>
          </div>

        </div>

        {/* Add Task Section */}
        <form onSubmit={handleAddTask} className="mb-6">
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              aria-label="New task title"
              aria-invalid={Boolean(error)}
              placeholder="Enter your task..."
              value={taskInput}
              onChange={(e) => {
                setTaskInput(e.target.value);
                if (error) setError("");
              }}
              className={`flex-1 rounded-xl border px-4 py-3 shadow-sm outline-none transition focus:ring-2 ${
                isDark
                  ? "border-slate-700 bg-slate-900 text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:ring-blue-500/20"
                  : "border-[#c8daec] bg-white text-slate-800 placeholder:text-slate-400 focus:border-[#0f2d52] focus:ring-[#0f2d52]/15"
              }`}
            />

            <button
              type="submit"
              className={`rounded-xl px-6 py-3 font-medium text-white shadow-sm transition ${
                isDark
                  ? "bg-blue-600 hover:bg-blue-500 active:bg-blue-700"
                  : "bg-[#0f2d52] hover:bg-[#163d6e] active:bg-[#0b223f]"
              }`}
            >
              + Add Task
            </button>
          </div>

          {error && (
            <p
              role="alert"
              className={`mt-2 text-sm ${
                isDark ? "text-red-400" : "text-red-600"
              }`}
            >
              {error}
            </p>
          )}
        </form>


        {/* Task List */}
        <div
          className={`overflow-hidden rounded-xl border shadow-sm transition-colors ${
            isDark
              ? "border-slate-800 bg-slate-900"
              : "border-[#c8daec] bg-white"
          }`}
        >

          <div
            className={`px-5 py-3.5 text-sm font-semibold text-white ${
              isDark ? "border-b border-slate-800 bg-[#0f2d52]" : "bg-[#0f2d52]"
            }`}
          >
            <div className="hidden sm:grid sm:grid-cols-[1fr_140px_100px] sm:items-center sm:gap-4">
              <span>Task</span>
              <span>Status</span>
              <span className="text-right">Action</span>
            </div>
            <span className="sm:hidden">My Tasks</span>
          </div>

          {tasks.length === 0 ? (
            <p
              className={`p-10 text-center ${
                isDark ? "text-slate-400" : "text-slate-500"
              }`}
            >
              No tasks available
            </p>
          ) : (
            <div>
              {tasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  isDark={isDark}
                  onToggle={handleToggle}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}

        </div>

      </div>
    </main>
  );
}
