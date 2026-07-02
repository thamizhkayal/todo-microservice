'use client'

import { useEffect, useState } from 'react'
import { AxiosError } from 'axios'
import { Plus, Search } from 'lucide-react'
import { TodoCard } from '@/components/todo/todo-card'
import { ConfirmationDeleteModal } from '@/components/ui/confirmation-delete-modal'
import { EmptyState } from '@/components/ui/empty-state'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { authService } from '@/lib/auth-service'
import { todoService } from '@/lib/todo-service'
import type { Role, TodoItem } from '@/types'

function getErrorMessage(error: unknown, fallback: string) {
    if (error instanceof AxiosError) {
        return (error.response?.data as { message?: string } | undefined)?.message || fallback
    }

    if (error instanceof Error && error.message) {
        return error.message
    }

    return fallback
}

export default function TodosPage() {
    const [todos, setTodos] = useState<TodoItem[]>([])
    const [search, setSearch] = useState('')
    const [statusFilter, setStatusFilter] = useState('All')
    const [newTodoTitle, setNewTodoTitle] = useState('')
    const [role, setRole] = useState<Role>('USER')
    const [currentUserId, setCurrentUserId] = useState<string>('')
    const [isLoading, setIsLoading] = useState(true)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [activeTodoId, setActiveTodoId] = useState<string | null>(null)
    const [todoToDelete, setTodoToDelete] = useState<TodoItem | null>(null)
    const [error, setError] = useState<string>('')

    useEffect(() => {
        let isMounted = true

        const loadData = async () => {
            try {
                setIsLoading(true)
                setError('')

                const [user, items] = await Promise.all([
                    authService.refreshUser(),
                    todoService.getTodos(),
                ])

                if (!isMounted) {
                    return
                }

                setRole(user?.role || 'USER')
                setCurrentUserId(user?.id || '')
                setTodos(items)
            } catch (error: unknown) {
                if (!isMounted) {
                    return
                }

                const message = getErrorMessage(error, 'Failed to load todos.')
                setError(message)
            } finally {
                if (isMounted) {
                    setIsLoading(false)
                }
            }
        }

        void loadData()

        return () => {
            isMounted = false
        }
    }, [])

    const filteredTodos = todos.filter(todo => {
        const matchesSearch = todo.title.toLowerCase().includes(search.toLowerCase())
        const matchesStatus = statusFilter === 'All' || todo.status === statusFilter.toUpperCase()
        return matchesSearch && matchesStatus
    })

    const hasTodos = filteredTodos.length > 0

    const handleCreateTodo = async () => {
        const title = newTodoTitle.trim()

        if (!title) {
            setError('Enter a todo title before creating it.')
            return
        }

        try {
            setIsSubmitting(true)
            setError('')
            const createdTodo = await todoService.createTodo(title)
            setTodos(currentTodos => [createdTodo, ...currentTodos])
            setNewTodoTitle('')
        } catch (error: unknown) {
            const message = getErrorMessage(error, 'Failed to create todo.')
            setError(message)
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleCompleteTodo = async (todoId: string) => {
        try {
            setActiveTodoId(todoId)
            setError('')
            const updatedTodo = await todoService.completeTodo(todoId)
            setTodos(currentTodos =>
                currentTodos.map(todo => (todo.id === todoId ? updatedTodo : todo))
            )
        } catch (error: unknown) {
            const message = getErrorMessage(error, 'Failed to update todo.')
            setError(message)
        } finally {
            setActiveTodoId(null)
        }
    }

    const handleDeleteTodo = async () => {
        if (!todoToDelete) {
            return
        }

        try {
            setActiveTodoId(todoToDelete.id)
            setError('')
            await todoService.deleteTodo(todoToDelete.id)
            setTodos(currentTodos => currentTodos.filter(todo => todo.id !== todoToDelete.id))
            setTodoToDelete(null)
        } catch (error: unknown) {
            const message = getErrorMessage(error, 'Failed to delete todo.')
            setError(message)
        } finally {
            setActiveTodoId(null)
        }
    }

    return (
        <>
            <div className="grid gap-6">
                <section>
                    <h1 className="text-2xl font-bold tracking-tight text-[var(--color-text)]">
                        Todo Management
                    </h1>
                    <p className="mt-1 text-sm text-[var(--color-text-subtle)]">
                        Manage all todo items with role-based controls.
                    </p>
                </section>

                {error ? (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                        {error}
                    </div>
                ) : null}

                <section className="grid gap-3 rounded-2xl border border-[var(--color-border)] bg-white p-4 shadow-[0_10px_30px_rgba(15,23,42,0.06)] md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto_auto]">
                    <Input
                        id="new-todo"
                        placeholder="Add a new todo..."
                        value={newTodoTitle}
                        onChange={event => setNewTodoTitle(event.target.value)}
                        disabled={isSubmitting}
                    />

                    <div className="relative">
                        <Search className="pointer-events-none absolute left-3 top-[14px] h-4 w-4 text-[var(--color-text-muted)]" />
                        <Input
                            id="search"
                            placeholder="Search todos..."
                            className="pl-10"
                            value={search}
                            onChange={event => setSearch(event.target.value)}
                        />
                    </div>

                    <select
                        className="h-11 rounded-xl border border-[var(--color-border)] bg-white px-3 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-brand)]"
                        value={statusFilter}
                        onChange={event => setStatusFilter(event.target.value)}
                        aria-label="Filter Todos"
                    >
                        <option>All</option>
                        <option>Completed</option>
                        <option>Pending</option>
                    </select>

                    <Button className="gap-2" onClick={handleCreateTodo} disabled={isSubmitting}>
                        <Plus className="h-4 w-4" />
                        {isSubmitting ? 'Adding...' : 'Add Todo'}
                    </Button>
                </section>

                <section className="grid gap-4">
                    {isLoading ? (
                        <div className="rounded-2xl border border-[var(--color-border)] bg-white p-6 text-sm text-[var(--color-text-subtle)]">
                            Loading todos...
                        </div>
                    ) : hasTodos ? (
                        filteredTodos.map(todo => {
                            const isOwner = todo.ownerId === currentUserId

                            return (
                                <TodoCard
                                    key={todo.id}
                                    todo={todo}
                                    role={role}
                                    isOwner={isOwner}
                                    isPending={activeTodoId === todo.id}
                                    onComplete={handleCompleteTodo}
                                    onDelete={() => setTodoToDelete(todo)}
                                />
                            )
                        })
                    ) : (
                        <EmptyState
                            title="No todos found"
                            description="Try changing filters or create a new todo to get started."
                        />
                    )}
                </section>
            </div>

            <ConfirmationDeleteModal
                open={!!todoToDelete}
                todoTitle={todoToDelete?.title}
                isLoading={!!todoToDelete && activeTodoId === todoToDelete.id}
                onCancel={() => setTodoToDelete(null)}
                onConfirm={handleDeleteTodo}
            />
        </>
    )
}
