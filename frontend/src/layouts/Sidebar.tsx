import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    ArrowLeftRight,
    BarChart3,
    Tags,
    TrendingUp,
} from 'lucide-react';

interface SidebarProps {
    onNavigate?: () => void;
}

const navItems = [
    { to: '/', label: 'Asosiy', icon: LayoutDashboard, exact: true },
    { to: '/transactions', label: 'Tranzaksiyalar', icon: ArrowLeftRight },
    { to: '/analytics', label: 'Analitika', icon: BarChart3 },
    { to: '/categories', label: 'Kategoriyalar', icon: Tags },
];

const Sidebar: React.FC<SidebarProps> = ({ onNavigate }) => {
    return (
        <div className="flex flex-col h-full">
            {/* Logo */}
            <div className="flex items-center gap-3 px-5 py-5 border-b border-white/5">
                <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <TrendingUp size={16} className="text-white" />
                </div>
                <div className="min-w-0">
                    <p className="text-white text-sm font-semibold leading-tight truncate">Biznes Moliya</p>
                    <p className="text-slate-500 text-xs truncate">Boshqaruvchisi</p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-3 py-4 space-y-0.5">
                <p className="px-2 py-1.5 text-xs font-medium text-slate-600 uppercase tracking-wider mb-1">
                    Menyu
                </p>
                {navItems.map(({ to, label, icon: Icon, exact }) => (
                    <NavLink
                        key={to}
                        to={to}
                        end={exact}
                        onClick={onNavigate}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${isActive
                                ? 'bg-white/10 text-white'
                                : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                            }`
                        }
                    >
                        {({ isActive }) => (
                            <>
                                <Icon
                                    size={16}
                                    className={isActive ? 'text-indigo-400' : 'text-slate-500'}
                                />
                                {label}
                                {isActive && (
                                    <span className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-400" />
                                )}
                            </>
                        )}
                    </NavLink>
                ))}
            </nav>

            {/* Footer */}
            <div className="px-5 py-4 border-t border-white/5">
                <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-slate-700 flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-bold text-slate-300">B</span>
                    </div>
                    <div className="min-w-0">
                        <p className="text-white text-xs font-medium truncate">Mening Biznesim</p>
                        <p className="text-slate-600 text-xs truncate">O'zbekiston</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
