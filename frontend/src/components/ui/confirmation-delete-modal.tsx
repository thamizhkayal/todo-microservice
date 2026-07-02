import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface ConfirmationDeleteModalProps {
    open: boolean
    todoTitle?: string
    isLoading?: boolean
    onCancel?: () => void
    onConfirm?: () => void
}

export function ConfirmationDeleteModal({
    open,
    todoTitle = 'this todo',
    isLoading = false,
    onCancel,
    onConfirm,
}: ConfirmationDeleteModalProps) {
    if (!open) {
        return null
    }

    return (
        <div className="fixed inset-0 z-40 grid place-items-center bg-slate-900/30 px-4">
            <Card className="z-50 w-full max-w-md">
                <h3 className="text-lg font-semibold text-[var(--color-text)]">Delete Todo</h3>
                <p className="mt-2 text-sm text-[var(--color-text-subtle)]">
                    Are you sure you want to delete{' '}
                    <span className="font-semibold">{todoTitle}</span>? This action cannot be
                    undone.
                </p>
                <div className="mt-6 flex items-center justify-end gap-3">
                    <Button variant="secondary" onClick={onCancel} disabled={isLoading}>
                        Cancel
                    </Button>
                    <Button variant="danger" onClick={onConfirm} disabled={isLoading}>
                        {isLoading ? 'Deleting...' : 'Delete'}
                    </Button>
                </div>
            </Card>
        </div>
    )
}
