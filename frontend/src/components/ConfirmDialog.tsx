import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

interface ConfirmDialogProps {
    open: boolean;
    title: string;
    description?: string;
    confirmLabel?: string;
    onConfirm: () => void;
    onCancel: () => void;
    loading?: boolean;
}

const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
    open,
    title,
    description,
    confirmLabel = 'Delete',
    onConfirm,
    onCancel,
    loading,
}) => {
    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/40" onClick={onCancel} />
            <div className="relative bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 animate-fade-in">
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-expense-50 rounded-xl flex items-center justify-center flex-shrink-0">
                        <AlertTriangle size={18} className="text-expense-500" />
                    </div>
                    <div>
                        <h3 className="text-sm font-semibold text-slate-800">{title}</h3>
                        {description && <p className="text-xs text-slate-500 mt-0.5">{description}</p>}
                    </div>
                    <button
                        onClick={onCancel}
                        className="ml-auto p-1 rounded-lg text-slate-400 hover:bg-slate-100 transition-colors"
                    >
                        <X size={14} />
                    </button>
                </div>
                <div className="flex gap-2 justify-end">
                    <button onClick={onCancel} className="btn-secondary py-1.5 px-3 text-xs">
                        Bekor qilish
                    </button>
                    <button
                        onClick={onConfirm}
                        disabled={loading}
                        className="btn-danger py-1.5 px-3 text-xs"
                    >
                        {loading ? 'O\'chirilmoqda...' : confirmLabel === 'Delete' ? 'O\'chirish' : confirmLabel}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmDialog;
