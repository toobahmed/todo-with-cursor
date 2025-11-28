"use client"

import type { Todo } from "@/app/page"
import { TodoItem } from "./todo-item"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface TodoListProps {
  todos: Todo[]
  onUpdate: (id: string, title: string, description: string) => void
  onDelete: (id: string) => void
  onToggle: (id: string) => void
}

export function TodoList({ todos, onUpdate, onDelete, onToggle }: TodoListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Tasks</CardTitle>
        <CardDescription>
          {todos.length === 0
            ? "No tasks yet. Create one to get started!"
            : `You have ${todos.length} task${todos.length !== 1 ? "s" : ""}`}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {todos.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">Start adding tasks to organize your day</p>
        ) : (
          <div className="space-y-2">
            {todos.map((todo) => (
              <TodoItem key={todo.id} todo={todo} onUpdate={onUpdate} onDelete={onDelete} onToggle={onToggle} />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
