"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { TodoForm } from "@/components/todo-form"
import { TodoList } from "@/components/todo-list"

export type Todo = {
  id: string
  title: string
  description: string
  completed: boolean
  createdAt: Date
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([])

  const addTodo = (title: string, description: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      title,
      description,
      completed: false,
      createdAt: new Date(),
    }
    setTodos([newTodo, ...todos])
  }

  const updateTodo = (id: string, title: string, description: string) => {
    setTodos(todos.map((todo) => (todo.id === id ? { ...todo, title, description } : todo)))
  }

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const toggleTodo = (id: string) => {
    setTodos(todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)))
  }

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <TodoForm onAdd={addTodo} />
          <TodoList todos={todos} onUpdate={updateTodo} onDelete={deleteTodo} onToggle={toggleTodo} />
        </div>
      </main>
      <Footer />
    </div>
  )
}
