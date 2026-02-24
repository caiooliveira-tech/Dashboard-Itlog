import {
    PieChart as RechartsPie, Pie, Cell, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { CHART_COLOR_ARRAY } from '@/constants/chartColors';

interface PieChartProps {
    title: string;
    data: Array<Record<string, unknown>>;
    dataKey: string;
    nameKey: string;
    height?: number;
    showLegend?: boolean;
}

export default function PieChartComponent({
    title, data, dataKey, nameKey, height = 300, showLegend = true,
}: PieChartProps) {
    return (
        <div className="chart-container animate-fadeIn">
            <h3 className="text-sm font-semibold text-[var(--color-text-primary)] mb-4">{title}</h3>
            <ResponsiveContainer width="100%" height={height}>
                <RechartsPie>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={55}
                        outerRadius={90}
                        paddingAngle={3}
                        dataKey={dataKey}
                        nameKey={nameKey}
                        strokeWidth={0}
                    >
                        {data.map((entry, index) => (
                            <Cell
                                key={index}
                                fill={(entry as Record<string, unknown>).fill as string || CHART_COLOR_ARRAY[index % CHART_COLOR_ARRAY.length]}
                            />
                        ))}
                    </Pie>
                    <Tooltip
                        contentStyle={{ borderRadius: '8px', border: '1px solid #E2E8F0', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                    />
                    {showLegend && (
                        <Legend
                            verticalAlign="bottom"
                            height={36}
                            wrapperStyle={{ fontSize: 12, paddingTop: '8px' }}
                        />
                    )}
                </RechartsPie>
            </ResponsiveContainer>
        </div>
    );
}
