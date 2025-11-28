"use client"

import { useState } from "react"
import type { Todo } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Trash2, Edit2, Check, X } from "lucide-react"

interface TodoItemProps {
  todo: Todo
  onUpdate: (id: string, title: string, description: string) => void
  onDelete: (id: string) => void
  onToggle: (id: string) => void
}

export function TodoItem({ todo, onUpdate, onDelete, onToggle }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(todo.title)
  const [editDescription, setEditDescription] = useState(todo.description)

  const handleSave = () => {
    if (editTitle.trim()) {
      onUpdate(todo.id, editTitle, editDescription)
      setIsEditing(false)
    }
  }

  const handleCancel = () => {
    setEditTitle(todo.title)
    setEditDescription(todo.description)
    setIsEditing(false)
  }

  return (
    <div className="flex gap-4 p-4 border border-border rounded-lg bg-card hover:shadow-sm transition-shadow">
      <Checkbox
        checked={todo.completed}
        onCheckedChange={() => onToggle(todo.id)}
        className="mt-1"
        aria-label={`Mark "${todo.title}" as ${todo.completed ? "incomplete" : "complete"}`}
      />

      <div className="flex-1 min-w-0">
        {isEditing ? (
          <div className="space-y-2">
            <Input
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              placeholder="Task title"
              className="font-medium"
            />
            <Input
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              placeholder="Task description"
              className="text-sm"
            />
          </div>
        ) : (
          <>
            <h3
              className={`font-medium text-base truncate ${todo.completed ? "line-through text-muted-foreground" : ""}`}
            >
              {todo.title}
            </h3>
            {todo.description && <p className="text-sm text-muted-foreground truncate">{todo.description}</p>}
            <p className="text-xs text-muted-foreground mt-1">{todo.createdAt.toLocaleDateString()}</p>
          </>
        )}
      </div>

      <div className="flex gap-2 flex-shrink-0">
        {isEditing ? (
          <>
            <Button size="sm" variant="default" onClick={handleSave} className="gap-1">
              <Check className="h-4 w-4" />
              <span className="sr-only">Save</span>
            </Button>
            <Button size="sm" variant="outline" onClick={handleCancel} className="gap-1 bg-transparent">
              <X className="h-4 w-4" />
              <span className="sr-only">Cancel</span>
            </Button>
          </>
        ) : (
          <>
            <Button size="sm" variant="outline" onClick={() => setIsEditing(true)} className="gap-1">
              <Edit2 className="h-4 w-4" />
              <span className="sr-only">Edit</span>
            </Button>
            <Button size="sm" variant="destructive" onClick={() => onDelete(todo.id)} className="gap-1">
              <Trash2 className="h-4 w-4" />
              <span className="sr-only">Delete</span>
            </Button>
          </>
        )}
      </div>
    </div>
  )
}
