import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import {
  Check, Pencil, Trash2, Search, Plus, X, Minimize2, Maximize2, GripVertical, ListTodo,
} from "lucide-react";

/** Task model */
export type Priority = "low" | "medium" | "high";
export interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: Priority;
  dueDate?: string;
  createdAt: number;
}

type Filter = "all" | "active" | "completed";
const STORAGE_KEY = "todo.tasks.v1";

const priorityStyles: Record<Priority, string> = {
  low: "bg-white/5 text-yellow-200 border-yellow-200/30",
  medium: "bg-yellow-400/10 text-yellow-300 border-yellow-300/50",
  high: "bg-yellow-400/20 text-yellow-200 border-yellow-400",
};

/** ============================================================
 *  Main TodoApp – glassmorphism black + yellow theme
 *  ============================================================ */
export default function TodoApp() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Task[]) : seed();
    } catch {
      return seed();
    }
  });
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [pipOpen, setPipOpen] = useState(false);

  // Persist
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  // Esc closes PiP
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPipOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const addTask = (t: Omit<Task, "id" | "createdAt" | "completed">) => {
    const task: Task = { ...t, id: crypto.randomUUID(), createdAt: Date.now(), completed: false };
    setTasks((p) => [task, ...p]);
    toast.success("Task added");
  };
  const toggleTask = (id: string) =>
    setTasks((p) => p.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  const editTask = (id: string, patch: Partial<Task>) => {
    setTasks((p) => p.map((t) => (t.id === id ? { ...t, ...patch } : t)));
    toast.success("Task updated");
  };
  const deleteTask = (id: string) => {
    setTasks((p) => p.filter((t) => t.id !== id));
    toast.success("Task deleted");
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tasks.filter((t) => {
      if (filter === "active" && t.completed) return false;
      if (filter === "completed" && !t.completed) return false;
      if (q && !t.title.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [tasks, filter, query]);

  const completed = tasks.filter((t) => t.completed).length;
  const pending = tasks.length - completed;
  const progress = tasks.length === 0 ? 0 : Math.round((completed / tasks.length) * 100);

  return (
    <div className="min-h-screen bg-black text-yellow-50 relative overflow-x-hidden">
      {/* Ambient yellow glow background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-yellow-400/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full bg-yellow-500/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0,#000_70%)]" />
      </div>

      <header className="max-w-3xl mx-auto px-5 pt-10 pb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-yellow-400 text-black grid place-items-center shadow-[0_0_30px_rgba(250,204,21,0.55)]">
            <ListTodo className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-yellow-300">TaskFlow</h1>
            <p className="text-xs text-yellow-100/60">Black & Gold productivity</p>
          </div>
        </div>
        <span className="text-xs text-yellow-100/60 hidden sm:block">Press <kbd className="kbd">Esc</kbd> to close PiP</span>
      </header>

      <main className="max-w-3xl mx-auto px-5 pb-32 space-y-6">
        <StatsBar completed={completed} pending={pending} progress={progress} total={tasks.length} />
        <TaskForm onAdd={addTask} />
        <Toolbar query={query} setQuery={setQuery} filter={filter} setFilter={setFilter} />
        <TaskList tasks={filtered} onToggle={toggleTask} onEdit={editTask} onDelete={deleteTask} />
      </main>

      {/* Floating PiP toggle */}
      {!pipOpen && (
        <button
          onClick={() => setPipOpen(true)}
          className="fixed bottom-6 right-6 z-40 h-14 w-14 rounded-full bg-yellow-400 text-black grid place-items-center shadow-[0_0_30px_rgba(250,204,21,0.55)] hover:scale-110 active:scale-95 transition"
          aria-label="Open mini Todo window"
        >
          <Maximize2 className="h-6 w-6" />
        </button>
      )}

      {pipOpen && (
        <PipWindow
          tasks={tasks}
          onToggle={toggleTask}
          onClose={() => setPipOpen(false)}
          onQuickAdd={(title) => addTask({ title, priority: "medium" })}
        />
      )}
    </div>
  );
}

/* ----------------------------- Stats ----------------------------- */
function StatsBar({ completed, pending, total, progress }: { completed: number; pending: number; total: number; progress: number }) {
  return (
    <div className="glass-card p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div className="flex gap-3 text-sm">
          <Stat label="Total" value={total} />
          <Stat label="Done" value={completed} accent />
          <Stat label="Pending" value={pending} />
        </div>
        <div className="text-yellow-300 font-semibold text-sm">{progress}% complete</div>
      </div>
      <div className="h-2 rounded-full bg-white/5 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-yellow-300 to-yellow-500 transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
function Stat({ label, value, accent }: { label: string; value: number; accent?: boolean }) {
  return (
    <div className={`px-3 py-1.5 rounded-lg border ${accent ? "border-yellow-400/60 text-yellow-300" : "border-white/10 text-yellow-100/80"}`}>
      <span className="font-semibold mr-1">{value}</span>{label}
    </div>
  );
}

/* ----------------------------- Form ----------------------------- */
function TaskForm({ onAdd }: { onAdd: (t: Omit<Task, "id" | "createdAt" | "completed">) => void }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [dueDate, setDueDate] = useState("");

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const t = title.trim();
    if (!t) return toast.error("Task can't be empty");
    onAdd({ title: t, priority, dueDate: dueDate || undefined });
    setTitle("");
    setDueDate("");
    setPriority("medium");
  };

  return (
    <form onSubmit={submit} className="glass-card p-4 flex flex-col sm:flex-row gap-3">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a new task and press Enter…"
        className="flex-1 bg-transparent border border-white/10 focus:border-yellow-400/70 outline-none rounded-lg px-4 py-2.5 placeholder:text-yellow-100/40"
      />
      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        className="bg-transparent border border-white/10 focus:border-yellow-400/70 outline-none rounded-lg px-3 py-2.5 text-yellow-100/80 [color-scheme:dark]"
      />
      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value as Priority)}
        className="bg-black border border-white/10 focus:border-yellow-400/70 outline-none rounded-lg px-3 py-2.5"
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <button
        type="submit"
        className="bg-yellow-400 text-black font-semibold rounded-lg px-5 py-2.5 hover:bg-yellow-300 active:scale-95 transition flex items-center gap-2 justify-center"
      >
        <Plus className="h-4 w-4" /> Add
      </button>
    </form>
  );
}

/* ----------------------------- Toolbar ----------------------------- */
function Toolbar({
  query, setQuery, filter, setFilter,
}: { query: string; setQuery: (s: string) => void; filter: Filter; setFilter: (f: Filter) => void }) {
  const filters: Filter[] = ["all", "active", "completed"];
  return (
    <div className="glass-card p-3 flex flex-col sm:flex-row gap-3 sm:items-center">
      <div className="flex items-center gap-2 flex-1 border border-white/10 rounded-lg px-3 py-2 focus-within:border-yellow-400/70">
        <Search className="h-4 w-4 text-yellow-100/60" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search tasks…"
          className="bg-transparent outline-none flex-1 placeholder:text-yellow-100/40"
        />
      </div>
      <div className="flex gap-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-sm capitalize border transition ${
              filter === f
                ? "bg-yellow-400 text-black border-yellow-400"
                : "border-white/10 text-yellow-100/70 hover:border-yellow-400/50"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ----------------------------- List ----------------------------- */
function TaskList({
  tasks, onToggle, onEdit, onDelete,
}: { tasks: Task[]; onToggle: (id: string) => void; onEdit: (id: string, p: Partial<Task>) => void; onDelete: (id: string) => void }) {
  if (tasks.length === 0) {
    return (
      <div className="glass-card p-10 text-center text-yellow-100/60">
        <ListTodo className="h-10 w-10 mx-auto mb-3 text-yellow-300/70" />
        No tasks here yet. Add one above to get started.
      </div>
    );
  }
  return (
    <ul className="space-y-3">
      {tasks.map((t) => (
        <TaskItem key={t.id} task={t} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </ul>
  );
}

function TaskItem({
  task, onToggle, onEdit, onDelete,
}: { task: Task; onToggle: (id: string) => void; onEdit: (id: string, p: Partial<Task>) => void; onDelete: (id: string) => void }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);

  const save = () => {
    const v = draft.trim();
    if (!v) return toast.error("Task can't be empty");
    onEdit(task.id, { title: v });
    setEditing(false);
  };

  return (
    <li className="glass-card p-4 flex items-center gap-3 group animate-fade-in">
      <button
        onClick={() => onToggle(task.id)}
        className={`h-6 w-6 rounded-md border-2 grid place-items-center shrink-0 transition ${
          task.completed ? "bg-yellow-400 border-yellow-400 text-black" : "border-yellow-300/40 hover:border-yellow-400"
        }`}
        aria-label="Toggle complete"
      >
        {task.completed && <Check className="h-4 w-4" />}
      </button>

      <div className="flex-1 min-w-0">
        {editing ? (
          <input
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") save();
              if (e.key === "Escape") setEditing(false);
            }}
            className="w-full bg-transparent border border-yellow-400/60 rounded-md px-2 py-1 outline-none"
          />
        ) : (
          <p className={`truncate font-medium ${task.completed ? "line-through text-yellow-100/40" : "text-yellow-50"}`}>
            {task.title}
          </p>
        )}
        <div className="flex items-center gap-2 mt-1 text-xs">
          <span className={`px-2 py-0.5 rounded border capitalize ${priorityStyles[task.priority]}`}>{task.priority}</span>
          {task.dueDate && <span className="text-yellow-100/60">Due {task.dueDate}</span>}
        </div>
      </div>

      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition">
        {editing ? (
          <button onClick={save} className="p-2 rounded-md hover:bg-yellow-400/10 text-yellow-300" aria-label="Save">
            <Check className="h-4 w-4" />
          </button>
        ) : (
          <button onClick={() => { setEditing(true); setDraft(task.title); }} className="p-2 rounded-md hover:bg-yellow-400/10 text-yellow-100/80" aria-label="Edit">
            <Pencil className="h-4 w-4" />
          </button>
        )}
        <button onClick={() => onDelete(task.id)} className="p-2 rounded-md hover:bg-red-500/15 text-red-300" aria-label="Delete">
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </li>
  );
}

/* ----------------------------- PiP Window ----------------------------- */
function PipWindow({
  tasks, onToggle, onClose, onQuickAdd,
}: { tasks: Task[]; onToggle: (id: string) => void; onClose: () => void; onQuickAdd: (title: string) => void }) {
  const [pos, setPos] = useState(() => ({
    x: Math.max(16, window.innerWidth - 360),
    y: Math.max(16, window.innerHeight - 460),
  }));
  const dragRef = useRef<{ dx: number; dy: number } | null>(null);
  const [quick, setQuick] = useState("");

  const onPointerDown = (e: React.PointerEvent) => {
    dragRef.current = { dx: e.clientX - pos.x, dy: e.clientY - pos.y };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current) return;
    const w = 340, h = 440;
    const nx = Math.min(Math.max(0, e.clientX - dragRef.current.dx), window.innerWidth - w);
    const ny = Math.min(Math.max(0, e.clientY - dragRef.current.dy), window.innerHeight - h);
    setPos({ x: nx, y: ny });
  };
  const onPointerUp = () => (dragRef.current = null);

  const top = tasks.filter((t) => !t.completed).slice(0, 6);

  return (
    <div
      style={{ left: pos.x, top: pos.y }}
      className="fixed z-50 w-[340px] h-[440px] glass-card border-yellow-400/40 shadow-[0_20px_60px_-10px_rgba(250,204,21,0.5)] flex flex-col animate-scale-in"
    >
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        className="flex items-center gap-2 px-3 py-2 border-b border-white/10 cursor-grab active:cursor-grabbing select-none"
      >
        <GripVertical className="h-4 w-4 text-yellow-300/70" />
        <span className="text-sm font-semibold text-yellow-300 flex-1">Mini Todo</span>
        <button onClick={onClose} className="p-1.5 rounded hover:bg-white/10 text-yellow-100/80" aria-label="Close PiP">
          <Minimize2 className="h-4 w-4" />
        </button>
        <button onClick={onClose} className="p-1.5 rounded hover:bg-red-500/15 text-red-300" aria-label="Close">
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="p-3 border-b border-white/10">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const v = quick.trim();
            if (!v) return;
            onQuickAdd(v);
            setQuick("");
          }}
          className="flex gap-2"
        >
          <input
            value={quick}
            onChange={(e) => setQuick(e.target.value)}
            placeholder="Quick add…"
            className="flex-1 bg-transparent border border-white/10 focus:border-yellow-400/70 rounded-md px-2 py-1.5 text-sm outline-none"
          />
          <button className="bg-yellow-400 text-black rounded-md px-2 py-1.5 text-sm font-semibold hover:bg-yellow-300">
            <Plus className="h-4 w-4" />
          </button>
        </form>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-1.5">
        {top.length === 0 ? (
          <div className="h-full grid place-items-center text-yellow-100/50 text-sm">All caught up 🎉</div>
        ) : (
          top.map((t) => (
            <button
              key={t.id}
              onClick={() => onToggle(t.id)}
              className="w-full text-left flex items-center gap-2 px-2 py-2 rounded-md hover:bg-yellow-400/10 transition"
            >
              <span className="h-4 w-4 rounded border-2 border-yellow-300/50 shrink-0" />
              <span className="text-sm truncate flex-1">{t.title}</span>
              <span className={`text-[10px] uppercase px-1.5 py-0.5 rounded border ${priorityStyles[t.priority]}`}>{t.priority[0]}</span>
            </button>
          ))
        )}
      </div>
      <div className="px-3 py-2 text-[11px] text-yellow-100/50 border-t border-white/10">
        Drag header • <kbd className="kbd">Esc</kbd> to close
      </div>
    </div>
  );
}

/* ----------------------------- Seed ----------------------------- */
function seed(): Task[] {
  return [
    { id: crypto.randomUUID(), title: "Welcome to TaskFlow ✨", completed: false, priority: "high", createdAt: Date.now() },
    { id: crypto.randomUUID(), title: "Click the floating button for PiP mode", completed: false, priority: "medium", createdAt: Date.now() },
    { id: crypto.randomUUID(), title: "Try editing or deleting a task", completed: true, priority: "low", createdAt: Date.now() },
  ];
}
