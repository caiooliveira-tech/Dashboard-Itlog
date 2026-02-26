import { formatValue, formatCompactNumber } from '@/utils/formatters';
import { KPI_COLORS } from '@/constants/chartColors';
import {
    Package, DollarSign, ShoppingCart, AlertTriangle, Calendar, Clock,
    TrendingUp, TrendingDown, CheckCircle, FileText, XCircle, ArrowDownLeft,
    ArrowUpRight, Gift, RefreshCw, Tag, BarChart3, Receipt, RotateCcw, Truck,
} from 'lucide-react';
import type { KPIData } from '@/types/reports';

const iconMap: Record<string, React.FC<{ size?: number; className?: string }>> = {
    Package, DollarSign, ShoppingCart, AlertTriangle, Calendar, Clock,
    TrendingUp, TrendingDown, CheckCircle, FileText, XCircle, ArrowDownLeft,
    ArrowUpRight, Gift, RefreshCw, Tag, BarChart3, Receipt, RotateCcw, Truck,
};

interface KPICardProps {
    data: KPIData;
    index?: number;
    onClick?: () => void;
}

export default function KPICard({ data, index = 0, onClick }: KPICardProps) {
    const colors = KPI_COLORS[data.color] || KPI_COLORS.blue;
    const IconComp = iconMap[data.icon] || Package;
    const isPositive = (data.change ?? 0) >= 0;
    const displayValue =
        data.format === 'currency' && data.value >= 10000
            ? `R$ ${formatCompactNumber(data.value)}`
            : formatValue(data.value, data.format);

    return (
        <div
            role={onClick ? 'button' : undefined}
            tabIndex={onClick ? 0 : undefined}
            onClick={onClick}
            onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
            className={`kpi-card animate-slideUp group ${onClick ? 'cursor-pointer hover:ring-2 hover:ring-[var(--color-primary)]/30 transition-shadow' : ''}`}
            style={{ animationDelay: `${index * 80}ms`, animationFillMode: 'backwards' }}
        >
            <div
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: colors.bg }}
            >
                <span style={{ color: colors.icon }}>
                    <IconComp size={22} />
                </span>
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-[var(--color-text-muted)] uppercase tracking-wide truncate" title={data.label}>
                    {data.label}
                </p>
                <p className="text-xl font-bold text-[var(--color-text-primary)] mt-0.5 truncate" title={formatValue(data.value, data.format)}>
                    {displayValue}
                </p>
                {data.change !== undefined && (
                    <div className="flex items-center gap-1 mt-1">
                        {isPositive ? (
                            <TrendingUp size={12} className="text-green-500" />
                        ) : (
                            <TrendingDown size={12} className="text-red-500" />
                        )}
                        <span className={`text-xs font-medium ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                            {isPositive ? '+' : ''}{data.change}%
                        </span>
                        {data.changeLabel && (
                            <span className="text-xs text-gray-400">{data.changeLabel}</span>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
