import { forwardRef, type ReactNode } from 'react';
import { FileDown, FileSpreadsheet } from 'lucide-react';

interface ReportContainerProps {
    title: string;
    subtitle?: string;
    onExportPDF?: () => void;
    onExportExcel?: () => void;
    children: ReactNode;
}

const ReportContainer = forwardRef<HTMLDivElement, ReportContainerProps>(
    ({ title, subtitle, onExportPDF, onExportExcel, children }, ref) => {
        return (
            <div ref={ref} className="space-y-6 animate-fadeIn">
                {/* Report Header */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <div>
                        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">{title}</h1>
                        {subtitle && (
                            <p className="text-sm text-[var(--color-text-secondary)] mt-1">{subtitle}</p>
                        )}
                    </div>
                    <div className="flex items-center gap-2">
                        {onExportExcel && (
                            <button onClick={onExportExcel} className="btn-secondary">
                                <FileSpreadsheet size={16} />
                                Exportar Excel
                            </button>
                        )}
                        {onExportPDF && (
                            <button onClick={onExportPDF} className="btn-primary">
                                <FileDown size={16} />
                                Exportar PDF
                            </button>
                        )}
                    </div>
                </div>

                {children}
            </div>
        );
    }
);

ReportContainer.displayName = 'ReportContainer';

export default ReportContainer;
