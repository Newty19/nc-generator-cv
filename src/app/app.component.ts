import { Component, inject } from '@angular/core';
import { CvFormComponent } from './components/cv-form/cv-form.component';
import { CvTemplateComponent } from './components/cv-template/cv-template.component';
import { PdfExportService } from './services/pdf-export.service';
import { CvService } from './services/cv.service';
import { CvData } from './models/cv.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CvFormComponent, CvTemplateComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  private pdfService = inject(PdfExportService);
  private cvService  = inject(CvService);

  exporting = false;
  year = new Date().getFullYear();

  // ── PDF ───────────────────────────────────────────────────────────────────

  exportPdf(): void {
    this.exporting = true;
    const data     = this.cvService.cvData();
    const name     = data.personalInfo.name || 'cv';
    const filename = `${name.replace(/\s+/g, '_')}_CV.pdf`;
    this.pdfService.export(data, filename);
    this.exporting = false;
  }

  // ── JSON SAVE ─────────────────────────────────────────────────────────────

  saveJson(): void {
    this.cvService.saveToJson();
  }

  // ── JSON LOAD ─────────────────────────────────────────────────────────────

  loadJson(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file  = input.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string) as CvData;
        this.cvService.loadFromJson(data);
      } catch {
        alert('El archivo JSON no es válido.');
      }
    };
    reader.readAsText(file);

    // Reset so the same file can be loaded again
    input.value = '';
  }
}
