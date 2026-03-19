"use client"

import { useState, useEffect } from "react"
import { Calendar } from "@/components/calendar"
import { TodoList, type Todo, type Priority } from "@/components/todo-list"
import { subscribeTodos, addTodo, toggleTodo, deleteTodo } from "@/lib/todos"

export default function Home() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [todos, setTodos] = useState<Todo[]>([])

  useEffect(() => {
    const unsubscribe = subscribeTodos(setTodos)
    return () => unsubscribe()
  }, [])

  const formatDateKey = (date: Date) => {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
  }

  const selectedDateKey = formatDateKey(selectedDate)

  const filteredTodos = todos.filter((todo) => todo.date === selectedDateKey)

  const todosMap = new Map<string, { completed: number; total: number }>()
  todos.forEach((todo) => {
    const existing = todosMap.get(todo.date) || { completed: 0, total: 0 }
    existing.total++
    if (todo.completed) existing.completed++
    todosMap.set(todo.date, existing)
  })

  const handleAddTodo = async (title: string, priority: Priority) => {
    await addTodo(title, priority, selectedDateKey)
  }

  const handleToggleTodo = async (id: string) => {
    const todo = todos.find((t) => t.id === id)
    if (todo) await toggleTodo(id, todo.completed)
  }

  const handleDeleteTodo = async (id: string) => {
    await deleteTodo(id)
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-6 py-12 lg:py-16">
        {/* Header */}
        <header className="mb-12 lg:mb-16">
          <h1 className="text-xl tracking-[0.5em] font-extralight text-foreground">
            TODŌ
          </h1>
        </header>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Calendar Section */}
          <section className="order-1">
            <Calendar
              currentDate={currentDate}
              selectedDate={selectedDate}
              onSelectDate={setSelectedDate}
              onMonthChange={setCurrentDate}
              todosMap={todosMap}
            />
          </section>

          {/* Todo List Section */}
          <section className="order-2">
            <TodoList
              selectedDate={selectedDate}
              todos={filteredTodos}
              onAddTodo={handleAddTodo}
              onToggleTodo={handleToggleTodo}
              onDeleteTodo={handleDeleteTodo}
            />
          </section>
        </div>

        {/* Footer */}
        <footer className="mt-16 lg:mt-24 pt-8 border-t border-border">
          <p className="text-[10px] tracking-[0.3em] text-muted-foreground text-center">
            CHECK YOUR TASKS IN 30 SECONDS
          </p>
        </footer>
      </div>
    </main>
  )
}
