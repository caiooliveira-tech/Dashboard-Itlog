import {
    AreaChart as RechartsArea, Area, XAxis, YAxis, CartesianGrid, Tooltip,
    ResponsiveContainer,
} from 'recharts';
import { formatCompactNumber, formatCurrency } from '@/utils/formatters';

interface AreaChartProps {
    title: string;
    data: Array<Record<string, unknown>>;
    xAxisKey: string;
    dataKey: string;
    color?: string;
    height?: number;
    formatAsCurrency?: boolean;
}

export default function AreaChartComponent({
    title, data, xAxisKey, dataKey, color = '#3B82F6', height = 300, formatAsCurrency = false,
}: AreaChartProps) {
    const formatter = formatAsCurrency
        ? (v: number) => formatCurrency(v)
        : (v: number) => formatCompactNumber(v);

    return (
        <div className="chart-container animate-fadeIn">
            <h3 className="text-sm font-semibold text-[var(--color-text-primary)] mb-4">{title}</h3>
            <ResponsiveContainer width="100%" height={height}>
                <RechartsArea data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                    <defs>
                        <linearGradient id={`gradient-${dataKey}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                            <stop offset="95%" stopColor={color} stopOpacity={0.02} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey={xAxisKey} tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: '#94A3B8' }} axisLine={false} tickLine={false} tickFormatter={formatCompactNumber} />
                    <Tooltip
                        contentStyle={{ borderRadius: '8px', border: '1px solid #E2E8F0', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                        formatter={(value: number | undefined) => [formatter(value ?? 0), '']}
                    />
                    <Area
                        type="monotone"
                        dataKey={dataKey}
                        stroke={color}
                        strokeWidth={2.5}
                        fill={`url(#gradient-${dataKey})`}
                        dot={{ r: 2, fill: color }}
                        activeDot={{ r: 5, strokeWidth: 2 }}
                    />
                </RechartsArea>
            </ResponsiveContainer>
        </div>
    );
}
