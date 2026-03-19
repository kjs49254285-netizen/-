import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
  type Unsubscribe,
} from "firebase/firestore"
import { db } from "./firebase"
import type { Todo, Priority } from "@/components/todo-list"

const COLLECTION = "todos"

export function subscribeTodos(callback: (todos: Todo[]) => void): Unsubscribe {
  const q = query(collection(db, COLLECTION), orderBy("createdAt", "asc"))
  return onSnapshot(q, (snapshot) => {
    const todos: Todo[] = snapshot.docs.map((d) => ({
      id: d.id,
      title: d.data().title as string,
      completed: d.data().completed as boolean,
      priority: d.data().priority as Priority,
      date: d.data().date as string,
    }))
    callback(todos)
  })
}

export async function addTodo(
  title: string,
  priority: Priority,
  date: string
): Promise<void> {
  await addDoc(collection(db, COLLECTION), {
    title,
    priority,
    date,
    completed: false,
    createdAt: Date.now(),
  })
}

export async function toggleTodo(id: string, completed: boolean): Promise<void> {
  await updateDoc(doc(db, COLLECTION, id), { completed: !completed })
}

export async function deleteTodo(id: string): Promise<void> {
  await deleteDoc(doc(db, COLLECTION, id))
}
