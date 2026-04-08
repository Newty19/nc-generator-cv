import { Injectable } from '@angular/core';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

@Injectable({ providedIn: 'root' })
export class PdfExportService {
  async export(element: HTMLElement, filename = 'cv.pdf'): Promise<void> {
    const canvas = await html2canvas(element, {
      scale: 3,
      useCORS: true,
      backgroundColor: '#ffffff',
      logging: false,
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    const canvasRatio = canvas.height / canvas.width;
    const imgWidth = pageWidth;
    const imgHeight = pageWidth * canvasRatio;

    if (imgHeight <= pageHeight) {
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
    } else {
      // Multi-page support
      let yOffset = 0;
      const pageHeightInPixels = (canvas.width * pageHeight) / pageWidth;

      while (yOffset < canvas.height) {
        const pageCanvas = document.createElement('canvas');
        pageCanvas.width = canvas.width;
        pageCanvas.height = Math.min(pageHeightInPixels, canvas.height - yOffset);

        const ctx = pageCanvas.getContext('2d')!;
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, pageCanvas.width, pageCanvas.height);
        ctx.drawImage(canvas, 0, -yOffset);

        const pageImgData = pageCanvas.toDataURL('image/png');
        if (yOffset > 0) pdf.addPage();
        pdf.addImage(pageImgData, 'PNG', 0, 0, pageWidth, (pageCanvas.height * pageWidth) / pageCanvas.width);

        yOffset += pageHeightInPixels;
      }
    }

    pdf.save(filename);
  }
}
