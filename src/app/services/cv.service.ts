import { Injectable, signal } from '@angular/core';
import { CvData, DEFAULT_CV_DATA } from '../models/cv.model';

@Injectable({ providedIn: 'root' })
export class CvService {
  cvData = signal<CvData>(structuredClone(DEFAULT_CV_DATA));

  // Increments every time data is loaded from a JSON file,
  // so the form component knows it needs to rebuild its FormArrays.
  loadTrigger = signal(0);

  update(data: CvData): void {
    this.cvData.set(structuredClone(data));
  }

  loadFromJson(data: CvData): void {
    this.cvData.set(structuredClone(data));
    this.loadTrigger.update(n => n + 1);
  }

  saveToJson(): void {
    const json = JSON.stringify(this.cvData(), null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    const name = this.cvData().personalInfo.name || 'cv';
    a.href     = url;
    a.download = `${name.replace(/\s+/g, '_')}_data.json`;
    a.click();
    URL.revokeObjectURL(url);
  }
}
