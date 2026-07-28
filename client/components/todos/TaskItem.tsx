import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Trash2, PencilLine, Save, X } from "lucide-react";
import { Task } from "./types";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, title: string, description: string) => void;
}

export default function TaskItem({ task, onToggle, onDelete, onEdit }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);

  const handleSave = () => {
    if (!title.trim()) return;
    onEdit(task.id, title.trim(), description.trim());
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTitle(task.title);
    setDescription(task.description);
    setIsEditing(false);
  };

  return (
    <div className="group rounded-lg border p-4 bg-card/60 backdrop-blur-sm transition hover:shadow-sm">
      <div className="flex items-start gap-3">
        <Checkbox
          checked={task.status === "completed"}
          onCheckedChange={() => onToggle(task.id)}
          aria-label={task.status === "completed" ? "Mark as pending" : "Mark as completed"}
          className="mt-1"
        />
        <div className="flex-1 min-w-0">
          {isEditing ? (
            <div className="space-y-2">
              <Input value={title} onChange={(e) => setTitle(e.target.value)} />
              <Textarea value={description} onChange={(e) => setDescription(e.target.value)} className="min-h-20 resize-y" />
            </div>
          ) : (
            <div>
              <h3 className={`font-medium text-base ${task.status === "completed" ? "line-through text-muted-foreground" : ""}`}>{task.title}</h3>
              {task.description && (
                <p className={`mt-1 text-sm ${task.status === "completed" ? "line-through text-muted-foreground" : "text-foreground/80"}`}>
                  {task.description}
                </p>
              )}
              <p className="mt-2 text-xs text-muted-foreground">
                {new Date(task.createdAt).toLocaleString()}
              </p>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2 ml-2">
          {isEditing ? (
            <>
              <Button size="icon" variant="secondary" aria-label="Save" onClick={handleSave}>
                <Save className="size-4" />
              </Button>
              <Button size="icon" variant="ghost" aria-label="Cancel" onClick={handleCancel}>
                <X className="size-4" />
              </Button>
            </>
          ) : (
            <>
              <Button size="icon" variant="ghost" aria-label="Edit" onClick={() => setIsEditing(true)}>
                <PencilLine className="size-4" />
              </Button>
              <Button size="icon" variant="ghost" aria-label="Delete" onClick={() => onDelete(task.id)}>
                <Trash2 className="size-4 text-destructive" />
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
