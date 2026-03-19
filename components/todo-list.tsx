"use client"

import { Plus, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { useState } from "react"

export type Priority = "normal" | "urgent"

export interface Todo {
  id: string
  title: string
  completed: boolean
  priority: Priority
  date: string
}

interface TodoListProps {
  selectedDate: Date
  todos: Todo[]
  onAddTodo: (title: string, priority: Priority) => void
  onToggleTodo: (id: string) => void
  onDeleteTodo: (id: string) => void
}

export function TodoList({
  selectedDate,
  todos,
  onAddTodo,
  onToggleTodo,
  onDeleteTodo,
}: TodoListProps) {
  const [isAdding, setIsAdding] = useState(false)
  const [newTitle, setNewTitle] = useState("")
  const [newPriority, setNewPriority] = useState<Priority>("normal")

  const formatDate = (date: Date) => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const compareDate = new Date(date)
    compareDate.setHours(0, 0, 0, 0)

    if (today.getTime() === compareDate.getTime()) {
      return "TODAY"
    }

    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)
    if (tomorrow.getTime() === compareDate.getTime()) {
      return "TOMORROW"
    }

    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)
    if (yesterday.getTime() === compareDate.getTime()) {
      return "YESTERDAY"
    }

    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric",
    }).toUpperCase()
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (newTitle.trim()) {
      onAddTodo(newTitle.trim(), newPriority)
      setNewTitle("")
      setNewPriority("normal")
      setIsAdding(false)
    }
  }

  const sortedTodos = [...todos].sort((a, b) => {
    // Uncompleted first
    if (a.completed !== b.completed) {
      return a.completed ? 1 : -1
    }
    // Urgent first
    if (a.priority !== b.priority) {
      return a.priority === "urgent" ? -1 : 1
    }
    return 0
  })

  return (
    <div className="w-full">
      {/* Date Header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-sm tracking-[0.3em] font-light text-foreground">
          {formatDate(selectedDate)}
        </h2>
        <span className="text-xs tracking-wider text-muted-foreground">
          {todos.filter(t => t.completed).length}/{todos.length}
        </span>
      </div>

      {/* Todo Items */}
      <div className="space-y-3 mb-6">
        {sortedTodos.length === 0 && !isAdding && (
          <p className="text-sm text-muted-foreground font-light tracking-wide text-center py-8">
            No tasks for this day
          </p>
        )}
        {sortedTodos.map((todo) => (
          <div
            key={todo.id}
            className={cn(
              "group flex items-center gap-4 py-3 border-b border-border transition-all duration-200",
              todo.completed && "opacity-40"
            )}
          >
            <button
              onClick={() => onToggleTodo(todo.id)}
              className={cn(
                "w-5 h-5 border flex-shrink-0 flex items-center justify-center transition-all duration-200",
                todo.priority === "urgent" 
                  ? "border-urgent" 
                  : "border-primary",
                todo.completed && (
                  todo.priority === "urgent" 
                    ? "bg-urgent" 
                    : "bg-primary"
                )
              )}
              aria-label={todo.completed ? "Mark as incomplete" : "Mark as complete"}
            >
              {todo.completed && (
                <svg
                  className={cn(
                    "w-3 h-3",
                    todo.priority === "urgent" 
                      ? "text-black" 
                      : "text-primary-foreground"
                  )}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="square"
                    strokeLinejoin="miter"
                    strokeWidth={3}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              )}
            </button>
            <span
              className={cn(
                "text-sm font-light tracking-wide flex-1 min-w-0",
                todo.completed && "line-through",
                todo.priority === "urgent" && !todo.completed 
                  ? "text-urgent" 
                  : "text-foreground"
              )}
            >
              {todo.title}
            </span>
            <button
              type="button"
              onClick={() => onDeleteTodo(todo.id)}
              className={cn(
                "flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-sm",
                "text-muted-foreground/60 hover:text-destructive hover:bg-destructive/10",
                "active:scale-95 transition-colors duration-200",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              )}
              aria-label="할일 삭제"
            >
              <X className="w-4 h-4" strokeWidth={2} />
            </button>
          </div>
        ))}
      </div>

      {/* Add Todo Form */}
      {isAdding ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Task description..."
            className="w-full bg-transparent border-b border-border py-3 text-sm font-light tracking-wide text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
            autoFocus
          />
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setNewPriority("normal")}
              className={cn(
                "text-xs tracking-[0.2em] py-2 px-4 transition-all duration-200",
                newPriority === "normal"
                  ? "bg-primary text-primary-foreground"
                  : "border border-border text-muted-foreground hover:text-foreground"
              )}
            >
              NORMAL
            </button>
            <button
              type="button"
              onClick={() => setNewPriority("urgent")}
              className={cn(
                "text-xs tracking-[0.2em] py-2 px-4 transition-all duration-200",
                newPriority === "urgent"
                  ? "bg-urgent text-black"
                  : "border border-border text-muted-foreground hover:text-foreground"
              )}
            >
              URGENT
            </button>
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={!newTitle.trim()}
              className="flex-1 bg-primary text-primary-foreground py-3 text-xs tracking-[0.2em] hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ADD TASK
            </button>
            <button
              type="button"
              onClick={() => {
                setIsAdding(false)
                setNewTitle("")
                setNewPriority("normal")
              }}
              className="px-6 py-3 border border-border text-xs tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors"
            >
              CANCEL
            </button>
          </div>
        </form>
      ) : (
        <button
          onClick={() => setIsAdding(true)}
          className="w-full flex items-center justify-center gap-2 py-3 border border-dashed border-border text-muted-foreground hover:border-primary hover:text-primary transition-all duration-200"
        >
          <Plus className="w-4 h-4" />
          <span className="text-xs tracking-[0.2em]">ADD TASK</span>
        </button>
      )}
    </div>
  )
}
