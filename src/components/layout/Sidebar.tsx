import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useUIStore } from '@/stores/uiStore';
import { MODULES } from '@/constants/reportConfig';
import {
    LayoutDashboard, Package, DollarSign, FileText, ShoppingCart,
    Tag, Settings, ChevronDown, ChevronRight, PanelLeftClose, PanelLeft,
    Boxes, Receipt, ArrowDownLeft, ArrowUpRight, Gift, RefreshCw,
    ClipboardList, TrendingUp, Megaphone, Store, Layers, X, History, Calendar,
} from 'lucide-react';

const iconMap: Record<string, React.FC<{ size?: number; className?: string }>> = {
    LayoutDashboard, Package, DollarSign, FileText, ShoppingCart,
    Tag, Settings, Boxes, Receipt, ArrowDownLeft, ArrowUpRight,
    Gift, RefreshCw, ClipboardList, TrendingUp, Megaphone, Store, Layers, History, Calendar,
};

function getIcon(name: string, size = 18) {
    const Icon = iconMap[name];
    if (Icon) return <Icon size={size} />;
    return <Package size={size} />;
}

export default function Sidebar() {
    const { sidebarCollapsed, toggleSidebar, sidebarMobileOpen, toggleMobileSidebar } = useUIStore();
    const [expandedModules, setExpandedModules] = useState<string[]>([]);
    const location = useLocation();

    const toggleModule = (moduleId: string) => {
        setExpandedModules((prev) =>
            prev.includes(moduleId) ? prev.filter((id) => id !== moduleId) : [...prev, moduleId]
        );
    };

    const isModuleActive = (modulePath: string) => location.pathname.startsWith(modulePath);

    const sidebarContent = (
        <div className="flex flex-col h-full">
            {/* Logo */}
            <div className="flex items-center justify-between px-4 h-16 border-b border-white/10">
                {!sidebarCollapsed && (
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold text-sm">
                            IT
                        </div>
                        <span className="text-white font-semibold text-lg tracking-tight">ItLog</span>
                    </div>
                )}
                <button
                    onClick={toggleSidebar}
                    className="p-1.5 rounded-md text-gray-400 hover:text-white hover:bg-white/10 transition-colors hidden lg:block"
                >
                    {sidebarCollapsed ? <PanelLeft size={18} /> : <PanelLeftClose size={18} />}
                </button>
                <button
                    onClick={toggleMobileSidebar}
                    className="p-1.5 rounded-md text-gray-400 hover:text-white hover:bg-white/10 transition-colors lg:hidden"
                >
                    <X size={18} />
                </button>
            </div>

            {/* Dashboard Link */}
            <div className="px-3 pt-4 pb-2">
                <NavLink
                    to="/"
                    end
                    onClick={() => sidebarMobileOpen && toggleMobileSidebar()}
                    className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${isActive
                            ? 'bg-[var(--color-sidebar-active)] text-white shadow-lg shadow-blue-900/30'
                            : 'text-gray-400 hover:text-white hover:bg-white/5'
                        }`
                    }
                >
                    <LayoutDashboard size={18} />
                    {!sidebarCollapsed && <span>Dashboard</span>}
                </NavLink>
            </div>

            {/* Modules */}
            <nav className="flex-1 px-3 pb-4 overflow-y-auto space-y-1">
                {!sidebarCollapsed && (
                    <div className="px-3 pt-4 pb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                        Módulos
                    </div>
                )}

                {MODULES.map((module) => {
                    const isActive = isModuleActive(module.path);
                    const isExpanded = expandedModules.includes(module.id) || isActive;

                    return (
                        <div key={module.id}>
                            <button
                                onClick={() => toggleModule(module.id)}
                                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${isActive
                                    ? 'text-white bg-white/5'
                                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                {getIcon(module.icon, 18)}
                                {!sidebarCollapsed && (
                                    <>
                                        <span className="flex-1 text-left">{module.label}</span>
                                        {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                                    </>
                                )}
                            </button>

                            {isExpanded && !sidebarCollapsed && (
                                <div className="ml-4 pl-3 border-l border-white/10 space-y-0.5 mt-1 mb-2 animate-slideUp">
                                    {module.children.map((child) => (
                                        <NavLink
                                            key={child.id}
                                            to={child.path}
                                            onClick={() => sidebarMobileOpen && toggleMobileSidebar()}
                                            className={({ isActive: childActive }) =>
                                                `flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-all duration-200 ${childActive
                                                    ? 'text-white bg-[var(--color-sidebar-active)] font-medium'
                                                    : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'
                                                }`
                                            }
                                        >
                                            {getIcon(child.icon, 15)}
                                            <span>{child.label}</span>
                                        </NavLink>
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                })}
            </nav>

            {/* Footer */}
            {!sidebarCollapsed && (
                <div className="px-4 py-3 border-t border-white/10">
                    <div className="text-xs text-gray-500">
                        ItLog Dashboard v1.0
                    </div>
                </div>
            )}
        </div>
    );

    return (
        <>
            {/* Mobile Overlay */}
            {sidebarMobileOpen && (
                <div
                    className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm"
                    onClick={toggleMobileSidebar}
                />
            )}

            {/* Mobile Sidebar */}
            <aside
                className={`fixed top-0 left-0 h-full w-64 bg-[var(--color-sidebar)] z-50 transform transition-transform duration-300 lg:hidden ${sidebarMobileOpen ? 'translate-x-0' : '-translate-x-full'
                    }`}
            >
                {sidebarContent}
            </aside>

            {/* Desktop Sidebar */}
            <aside
                className={`hidden lg:block h-screen bg-[var(--color-sidebar)] transition-all duration-300 sticky top-0 ${sidebarCollapsed ? 'w-16' : 'w-64'
                    }`}
            >
                {sidebarContent}
            </aside>
        </>
    );
}
