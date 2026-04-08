import { Injectable, signal } from '@angular/core';
import { CvData, DEFAULT_CV_DATA } from '../models/cv.model';

@Injectable({ providedIn: 'root' })
export class CvService {
  cvData = signal<CvData>(structuredClone(DEFAULT_CV_DATA));

  update(data: CvData): void {
    this.cvData.set(structuredClone(data));
  }
}
