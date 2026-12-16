
"use client";

import type { Task } from "../types/task";

type TaskItemProps = {
    task: Task;
    isDark?: boolean;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
};

export default function TaskItem({
    task,
    isDark = false,
    onToggle,
    onDelete,
}: TaskItemProps) {
    return (
        <div
            className={`flex flex-col gap-3 border-b px-5 py-4 transition-colors last:border-b-0 sm:grid sm:grid-cols-[1fr_140px_100px] sm:items-center sm:gap-4 ${
                isDark
                    ? "border-slate-800 bg-slate-900 even:bg-slate-800/50 hover:bg-slate-800/80"
                    : "border-[#dbe6f2] bg-white even:bg-[#eef4fa] hover:bg-[#e4eef8]"
            }`}
        >

            <label className="flex min-w-0 cursor-pointer items-center gap-3">
                <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => onToggle(task.id)}
                    className={`h-4 w-4 shrink-0 cursor-pointer rounded ${
                        isDark
                            ? "border-slate-600 accent-blue-500"
                            : "border-[#b5cbe2] accent-[#0f2d52]"
                    }`}
                />

                <span
                    className={`break-words font-medium ${
                        task.completed
                            ? isDark
                                ? "line-through text-slate-500"
                                : "line-through text-slate-400"
                            : isDark
                              ? "text-slate-100"
                              : "text-slate-800"
                    }`}
                >
                    {task.title}
                </span>
            </label>

            <div className="flex items-center justify-between gap-3 sm:contents">
                <div>
                    <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            task.completed
                                ? isDark
                                    ? "border border-emerald-800/60 bg-emerald-950 text-emerald-300"
                                    : "bg-emerald-100 text-emerald-800"
                                : isDark
                                  ? "border border-amber-800/60 bg-amber-950 text-amber-300"
                                  : "bg-amber-100 text-amber-800"
                        }`}
                    >
                        {task.completed ? "Completed" : "Pending"}
                    </span>
                </div>

                <div className="sm:text-right">
                    <button
                        type="button"
                        title="Delete task"
                        aria-label={`Delete ${task.title}`}
                        onClick={() => onDelete(task.id)}
                        className={`inline-flex items-center justify-center rounded-md p-1.5 transition-colors ${
                            isDark
                                ? "text-red-400 hover:bg-red-950/60 hover:text-red-300"
                                : "text-red-600 hover:bg-red-50 hover:text-red-700"
                        }`}
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-4 w-4"
                            aria-hidden="true"
                        >
                            <path d="M3 6h18" />
                            <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                            <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                            <line x1="10" x2="10" y1="11" y2="17" />
                            <line x1="14" x2="14" y1="11" y2="17" />
                        </svg>
                    </button>
                </div>
            </div>

        </div>
    );
}
