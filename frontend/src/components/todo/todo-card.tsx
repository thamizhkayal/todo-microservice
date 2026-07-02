import { CalendarDays, CheckCircle2, Trash2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import type { Role, TodoItem } from '@/types'

interface TodoCardProps {
    todo: TodoItem
    role: Role
    isOwner: boolean
    isPending?: boolean
    onComplete?: (todoId: string) => void
    onDelete?: (todoId: string) => void
}

export function TodoCard({
    todo,
    role,
    isOwner,
    isPending = false,
    onComplete,
    onDelete,
}: TodoCardProps) {
    const canDelete = role === 'ADMIN' || isOwner
    const canComplete = todo.status !== 'COMPLETED'

    return (
        <Card className="grid gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-base font-semibold text-(--color-text)">{todo.title}</h3>
                <Badge variant={todo.status === 'COMPLETED' ? 'success' : 'warning'}>
                    {todo.status === 'COMPLETED' ? 'Completed' : 'Pending'}
                </Badge>
            </div>

            <p className="flex items-center gap-2 text-sm text-(--color-text-subtle)">
                <CalendarDays className="h-4 w-4" />
                Created on {todo.createdAt}
            </p>

            <div className="flex flex-wrap items-center gap-2">
                {canComplete ? (
                    <Button
                        variant="secondary"
                        className="gap-2"
                        onClick={() => onComplete?.(todo.id)}
                        disabled={isPending}
                    >
                        <CheckCircle2 className="h-4 w-4" />
                        {isPending ? 'Updating...' : 'Complete'}
                    </Button>
                ) : null}

                {canDelete ? (
                    <Button
                        variant="danger"
                        className="gap-2"
                        onClick={() => onDelete?.(todo.id)}
                        disabled={isPending}
                    >
                        <Trash2 className="h-4 w-4" />
                        {isPending ? 'Working...' : 'Delete'}
                    </Button>
                ) : null}
            </div>
        </Card>
    )
}
