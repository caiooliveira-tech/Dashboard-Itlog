import {
    LineChart as RechartsLine, Line, XAxis, YAxis, CartesianGrid, Tooltip,
    ResponsiveContainer, Legend,
} from 'recharts';
import { formatCompactNumber, formatCurrency } from '@/utils/formatters';

interface SeriesItem {
    dataKey: string;
    name: string;
    color: string;
}

interface LineChartProps {
    title: string;
    data: Array<Record<string, unknown>>;
    xAxisKey: string;
    series: SeriesItem[];
    height?: number;
    formatAsCurrency?: boolean;
}

export default function LineChartComponent({
    title, data, xAxisKey, series, height = 300, formatAsCurrency = false,
}: LineChartProps) {
    const formatter = formatAsCurrency
        ? (v: number) => formatCurrency(v)
        : (v: number) => formatCompactNumber(v);

    return (
        <div className="chart-container animate-fadeIn">
            <h3 className="text-sm font-semibold text-[var(--color-text-primary)] mb-4">{title}</h3>
            <ResponsiveContainer width="100%" height={height}>
                <RechartsLine data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey={xAxisKey} tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: '#94A3B8' }} axisLine={false} tickLine={false} tickFormatter={formatCompactNumber} />
                    <Tooltip
                        contentStyle={{ borderRadius: '8px', border: '1px solid #E2E8F0', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                        formatter={(value: number | undefined) => [formatter(value ?? 0), '']}
                    />
                    {series.length > 1 && <Legend wrapperStyle={{ fontSize: 12 }} />}
                    {series.map((s) => (
                        <Line
                            key={s.dataKey}
                            type="monotone"
                            dataKey={s.dataKey}
                            name={s.name}
                            stroke={s.color}
                            strokeWidth={2.5}
                            dot={{ r: 3, fill: s.color }}
                            activeDot={{ r: 5, strokeWidth: 2 }}
                        />
                    ))}
                </RechartsLine>
            </ResponsiveContainer>
        </div>
    );
}
