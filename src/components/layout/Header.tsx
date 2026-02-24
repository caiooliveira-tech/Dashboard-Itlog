import { User, Menu } from 'lucide-react';
import { useUIStore } from '@/stores/uiStore';

export default function Header() {
    const { toggleMobileSidebar } = useUIStore();

    return (
        <header className="h-16 bg-white border-b border-[var(--color-border)] flex items-center justify-between px-4 lg:px-6 sticky top-0 z-30">
            <div className="flex items-center gap-3">
                <button
                    onClick={toggleMobileSidebar}
                    className="lg:hidden p-2 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors"
                >
                    <Menu size={20} />
                </button>
            </div>

            <div className="flex items-center gap-2">
                {/* Profile */}
                <div className="flex items-center gap-3">
                    <div className="hidden sm:block text-right">
                        <p className="text-sm font-medium text-gray-700">Admin</p>
                        <p className="text-xs text-gray-400">admin@itlog.com.br</p>
                    </div>
                    <button className="w-9 h-9 rounded-full bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-light)] text-white flex items-center justify-center">
                        <User size={16} />
                    </button>
                </div>
            </div>
        </header>
    );
}
