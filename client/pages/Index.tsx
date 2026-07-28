import { useMemo } from "react";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import TaskForm from "@/components/todos/TaskForm";
import TaskItem from "@/components/todos/TaskItem";
import Filters, { type Filter } from "@/components/todos/Filters";
import { Task } from "@/components/todos/types";
import { cn } from "@/lib/utils";

function uid() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export default function Index() {
  // Scope tasks to user session so each user has separate list (guest when signed out)
  const userId = (typeof window !== "undefined" && localStorage.getItem("taskflow.session"))
    ? (JSON.parse(localStorage.getItem("taskflow.session") as string)?.userId ?? "guest")
    : "guest";
  const storageKey = `taskflow.tasks.${userId}`;
  const [tasks, setTasks] = useLocalStorage<Task[]>(storageKey, []);
  const [filter, setFilter] = useLocalStorage<Filter>("taskflow.filter", "all");

  const stats = useMemo(() => {
    const completed = tasks.filter((t) => t.status === "completed").length;
    const pending = tasks.length - completed;
    return { total: tasks.length, completed, pending };
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    const list = [...tasks].sort((a, b) => b.createdAt - a.createdAt);
    if (filter === "completed") return list.filter((t) => t.status === "completed");
    if (filter === "pending") return list.filter((t) => t.status === "pending");
    return list;
  }, [tasks, filter]);

  const addTask = (title: string, description: string) => {
    const now = Date.now();
    const newTask: Task = {
      id: uid(),
      title,
      description,
      status: "pending",
      createdAt: now,
      updatedAt: now,
    };
    setTasks([newTask, ...tasks]);
  };

  const toggleTask = (id: string) => {
    setTasks(
      tasks.map((t) =>
        t.id === id
          ? { ...t, status: t.status === "completed" ? "pending" : "completed", updatedAt: Date.now() }
          : t,
      ),
    );
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const editTask = (id: string, title: string, description: string) => {
    setTasks(
      tasks.map((t) => (t.id === id ? { ...t, title, description, updatedAt: Date.now() } : t)),
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/40">
      <main className="container py-8 max-w-3xl">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60">
            TaskFlow
          </h1>
          <p className="text-muted-foreground mt-1">
            A fast, elegant task manager. Your data stays in your browser.
          </p>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Add a new task</CardTitle>
          </CardHeader>
          <CardContent>
            <TaskForm onAdd={addTask} />
          </CardContent>
        </Card>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
          <Filters value={filter} onChange={setFilter} />
          <div className="text-sm text-muted-foreground">
            <span className={cn("mr-3", stats.total ? "" : "opacity-70")}>Total {stats.total}</span>
            <span className="mr-3">Pending {stats.pending}</span>
            <span>Completed {stats.completed}</span>
          </div>
        </div>

        <div className="space-y-3">
          {filteredTasks.length === 0 ? (
            <EmptyState />
          ) : (
            filteredTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={toggleTask}
                onDelete={deleteTask}
                onEdit={editTask}
              />
            ))
          )}
        </div>
      </main>
    </div>
  );
}

function EmptyState() {
  return (
    <Card>
      <CardContent className="py-12 text-center">
        <div className="mx-auto mb-3 size-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
          <svg viewBox="0 0 24 24" fill="none" className="size-6">
            <path d="M7 8h10M7 12h10M7 16h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
        <p className="text-sm text-muted-foreground">No tasks yet. Add your first task above.</p>
      </CardContent>
    </Card>
  );
}
