"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface CalendarProps {
  currentDate: Date
  selectedDate: Date
  onSelectDate: (date: Date) => void
  onMonthChange: (date: Date) => void
  todosMap: Map<string, { completed: number; total: number }>
}

export function Calendar({
  currentDate,
  selectedDate,
  onSelectDate,
  onMonthChange,
  todosMap,
}: CalendarProps) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const firstDayOfMonth = new Date(year, month, 1)
  const lastDayOfMonth = new Date(year, month + 1, 0)
  const startingDayOfWeek = firstDayOfMonth.getDay()
  const daysInMonth = lastDayOfMonth.getDate()

  const monthNames = [
    "JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE",
    "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"
  ]

  const dayNames = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"]

  const prevMonth = () => {
    onMonthChange(new Date(year, month - 1, 1))
  }

  const nextMonth = () => {
    onMonthChange(new Date(year, month + 1, 1))
  }

  const days: (number | null)[] = []
  for (let i = 0; i < startingDayOfWeek; i++) {
    days.push(null)
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i)
  }

  const formatDateKey = (date: Date) => {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
  }

  const isToday = (day: number) => {
    const date = new Date(year, month, day)
    date.setHours(0, 0, 0, 0)
    return date.getTime() === today.getTime()
  }

  const isSelected = (day: number) => {
    const date = new Date(year, month, day)
    return (
      date.getDate() === selectedDate.getDate() &&
      date.getMonth() === selectedDate.getMonth() &&
      date.getFullYear() === selectedDate.getFullYear()
    )
  }

  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={prevMonth}
          className="p-2 text-muted-foreground hover:text-primary transition-colors"
          aria-label="Previous month"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h2 className="text-sm tracking-[0.3em] font-light text-foreground">
          {monthNames[month]} {year}
        </h2>
        <button
          onClick={nextMonth}
          className="p-2 text-muted-foreground hover:text-primary transition-colors"
          aria-label="Next month"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Day names */}
      <div className="grid grid-cols-7 gap-1 mb-4">
        {dayNames.map((day) => (
          <div
            key={day}
            className="text-center text-[10px] tracking-[0.2em] text-muted-foreground font-light py-2"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Days grid */}
      <div className="grid grid-cols-7 gap-1">
        {days.map((day, index) => {
          if (day === null) {
            return <div key={`empty-${index}`} className="aspect-square" />
          }

          const dateKey = formatDateKey(new Date(year, month, day))
          const todoInfo = todosMap.get(dateKey)
          const hasUnfinished = todoInfo && todoInfo.total > todoInfo.completed

          return (
            <button
              key={day}
              onClick={() => onSelectDate(new Date(year, month, day))}
              className={cn(
                "aspect-square flex flex-col items-center justify-center relative transition-all duration-200",
                "text-sm font-light hover:bg-secondary",
                isToday(day) && "bg-primary text-primary-foreground hover:bg-primary/90",
                isSelected(day) && !isToday(day) && "ring-1 ring-primary",
                !isToday(day) && "text-foreground"
              )}
            >
              <span>{day}</span>
              {todoInfo && todoInfo.total > 0 && (
                <span
                  className={cn(
                    "absolute bottom-1 w-1 h-1 rounded-full",
                    hasUnfinished ? "bg-urgent" : "bg-primary"
                  )}
                />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
