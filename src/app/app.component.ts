import { Component, ViewChild, ElementRef, inject } from '@angular/core';
import { CvFormComponent } from './components/cv-form/cv-form.component';
import { CvTemplateComponent } from './components/cv-template/cv-template.component';
import { PdfExportService } from './services/pdf-export.service';
import { CvService } from './services/cv.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CvFormComponent, CvTemplateComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  @ViewChild('cvTemplateRef', { read: ElementRef }) cvTemplateRef!: ElementRef;

  private pdfService = inject(PdfExportService);
  private cvService = inject(CvService);

  exporting = false;

  async exportPdf(): Promise<void> {
    this.exporting = true;
    const name = this.cvService.cvData().personalInfo.name || 'cv';
    const filename = `${name.replace(/\s+/g, '_')}_CV.pdf`;
    await this.pdfService.export(this.cvTemplateRef.nativeElement, filename);
    this.exporting = false;
  }
}
