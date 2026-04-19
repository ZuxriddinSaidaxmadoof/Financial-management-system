import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface ErrorStateProps {
    message?: string;
    onRetry?: () => void;
}

const ErrorState: React.FC<ErrorStateProps> = ({
    message = 'Xatolik yuz berdi. Iltimos, qaytadan urinib ko\'ring.',
    onRetry,
}) => {
    return (
        <div className="flex flex-col items-center justify-center py-12 px-4 text-center animate-fade-in">
            <div className="w-12 h-12 bg-expense-50 rounded-2xl flex items-center justify-center mb-4">
                <AlertTriangle size={20} className="text-expense-500" />
            </div>
            <h3 className="text-sm font-semibold text-slate-700 mb-1">Ma'lumotlarni yuklab bo'lmadi</h3>
            <p className="text-xs text-slate-400 mb-4 max-w-xs">{message}</p>
            {onRetry && (
                <button onClick={onRetry} className="btn-secondary text-xs py-1.5">
                    <RefreshCw size={13} />
                    Qayta urinish
                </button>
            )}
        </div>
    );
};

export default ErrorState;
