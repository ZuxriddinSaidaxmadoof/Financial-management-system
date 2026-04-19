import React from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

interface TopbarProps {
    onMenuClick: () => void;
    sidebarOpen: boolean;
}

const PAGE_TITLES: Record<string, string> = {
    '/': 'Asosiy',
    '/transactions': 'Tranzaksiyalar',
    '/analytics': 'Analitika',
    '/categories': 'Kategoriyalar',
};

const Topbar: React.FC<TopbarProps> = ({ onMenuClick, sidebarOpen }) => {
    const { pathname } = useLocation();
    const title = PAGE_TITLES[pathname] ?? 'Panel';

    return (
        <header className="h-14 bg-white border-b border-slate-100 flex items-center px-5 gap-4 flex-shrink-0">
            {/* Hamburger (mobile) */}
            <button
                onClick={onMenuClick}
                className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors"
                aria-label="Toggle sidebar"
            >
                {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
            </button>

            {/* Page title */}
            <h1 className="text-sm font-semibold text-slate-900 tracking-tight">{title}</h1>

            {/* Spacer */}
            <div className="flex-1" />

            {/* Status badge */}
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 bg-income-50 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-income-500 animate-pulse" />
                <span className="text-xs font-medium text-income-700">Onlayn</span>
            </div>
        </header>
    );
};

export default Topbar;
