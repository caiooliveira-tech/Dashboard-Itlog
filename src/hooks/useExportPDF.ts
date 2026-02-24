import { useCallback } from 'react';

interface ExportOptions {
    filename: string;
    title: string;
    filters?: Record<string, unknown>;
    orientation?: 'portrait' | 'landscape';
}

export function useExportPDF() {
    const exportToPDF = useCallback(async (
        contentRef: React.RefObject<HTMLDivElement | null>,
        options: ExportOptions
    ) => {
        const element = contentRef.current;
        if (!element) return;

        try {
            const html2canvas = (await import('html2canvas')).default;
            const jsPDF = (await import('jspdf')).default;

            const canvas = await html2canvas(element, {
                scale: 2,
                useCORS: true,
                logging: false,
                backgroundColor: '#ffffff',
            });

            const imgData = canvas.toDataURL('image/png');
            const isLandscape = options.orientation === 'landscape';
            const pdf = new jsPDF({
                orientation: isLandscape ? 'landscape' : 'portrait',
                unit: 'mm',
                format: 'a4',
            });

            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = pdf.internal.pageSize.getHeight();
            const margin = 10;
            const contentWidth = pdfWidth - 2 * margin;

            // Header
            pdf.setFillColor(31, 78, 121);
            pdf.rect(0, 0, pdfWidth, 25, 'F');
            pdf.setTextColor(255, 255, 255);
            pdf.setFontSize(16);
            pdf.setFont('helvetica', 'bold');
            pdf.text('ItLog', margin, 12);
            pdf.setFontSize(10);
            pdf.setFont('helvetica', 'normal');
            pdf.text(options.title, margin, 20);
            pdf.setFontSize(8);
            const dateStr = new Date().toLocaleDateString('pt-BR') + ' ' + new Date().toLocaleTimeString('pt-BR');
            pdf.text(`Gerado em: ${dateStr}`, pdfWidth - margin - 50, 12);

            // Content
            const imgWidth = contentWidth;
            const imgHeight = (canvas.height * imgWidth) / canvas.width;
            const startY = 30;
            let remainingHeight = imgHeight;
            let sourceY = 0;

            // First page
            const firstPageContentHeight = pdfHeight - startY - margin;
            const firstChunkHeight = Math.min(remainingHeight, firstPageContentHeight);
            const firstChunkSourceHeight = (firstChunkHeight / imgHeight) * canvas.height;

            pdf.addImage(imgData, 'PNG', margin, startY, imgWidth, imgHeight, undefined, 'FAST');

            if (imgHeight > firstPageContentHeight) {
                // Multi-page
                remainingHeight -= firstPageContentHeight;
                sourceY = firstPageContentHeight;

                while (remainingHeight > 0) {
                    pdf.addPage();
                    const pageContentHeight = pdfHeight - 2 * margin;
                    pdf.addImage(imgData, 'PNG', margin, margin - sourceY, imgWidth, imgHeight, undefined, 'FAST');
                    remainingHeight -= pageContentHeight;
                    sourceY += pageContentHeight;
                }
            }

            // Footer on last page
            pdf.setTextColor(148, 163, 184);
            pdf.setFontSize(7);
            pdf.text('ItLog Dashboard — Relatório gerado automaticamente', margin, pdfHeight - 5);

            pdf.save(`${options.filename}.pdf`);
        } catch (error) {
            console.error('Erro ao exportar PDF:', error);
        }
    }, []);

    return { exportToPDF };
}
