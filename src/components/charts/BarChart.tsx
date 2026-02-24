import {
    BarChart as RechartsBar, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
    ResponsiveContainer, Cell,
} from 'recharts';
import { CHART_COLOR_ARRAY } from '@/constants/chartColors';
import { formatCompactNumber, formatCurrency } from '@/utils/formatters';

interface BarChartProps {
    title: string;
    data: Array<Record<string, unknown>>;
    xAxisKey: string;
    dataKey: string;
    color?: string;
    horizontal?: boolean;
    height?: number;
    formatAsCurrency?: boolean;
    colorful?: boolean;
}

export default function BarChartComponent({
    title, data, xAxisKey, dataKey, color = '#3B82F6',
    horizontal = false, height = 300, formatAsCurrency = false, colorful = false,
}: BarChartProps) {
    const formatter = formatAsCurrency
        ? (v: number) => formatCurrency(v)
        : (v: number) => formatCompactNumber(v);

    return (
        <div className="chart-container animate-fadeIn">
            <h3 className="text-sm font-semibold text-[var(--color-text-primary)] mb-4">{title}</h3>
            <ResponsiveContainer width="100%" height={height}>
                {horizontal ? (
                    <RechartsBar data={data} layout="vertical" margin={{ top: 5, right: 30, left: 60, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" horizontal={false} />
                        <XAxis type="number" tick={{ fontSize: 12, fill: '#94A3B8' }} tickFormatter={formatCompactNumber} />
                        <YAxis
                            type="category" dataKey={xAxisKey} tick={{ fontSize: 12, fill: '#64748B' }}
                            width={100}
                        />
                        <Tooltip
                            contentStyle={{ borderRadius: '8px', border: '1px solid #E2E8F0', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                            formatter={(value: number | undefined) => [formatter(value ?? 0), '']}
                        />
                        <Bar dataKey={dataKey} radius={[0, 4, 4, 0]} maxBarSize={24}>
                            {data.map((_, index) => (
                                <Cell key={index} fill={colorful ? CHART_COLOR_ARRAY[index % CHART_COLOR_ARRAY.length] : color} />
                            ))}
                        </Bar>
                    </RechartsBar>
                ) : (
                    <RechartsBar data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                        <XAxis dataKey={xAxisKey} tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 12, fill: '#94A3B8' }} axisLine={false} tickLine={false} tickFormatter={formatCompactNumber} />
                        <Tooltip
                            contentStyle={{ borderRadius: '8px', border: '1px solid #E2E8F0', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                            formatter={(value: number | undefined) => [formatter(value ?? 0), '']}
                        />
                        <Bar dataKey={dataKey} radius={[4, 4, 0, 0]} maxBarSize={40}>
                            {data.map((_, index) => (
                                <Cell key={index} fill={colorful ? CHART_COLOR_ARRAY[index % CHART_COLOR_ARRAY.length] : color} />
                            ))}
                        </Bar>
                    </RechartsBar>
                )}
            </ResponsiveContainer>
        </div>
    );
}
