import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CvService } from '../../services/cv.service';

@Component({
  selector: 'app-cv-template',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cv-template.component.html',
  styleUrl: './cv-template.component.scss',
})
export class CvTemplateComponent {
  cvService = inject(CvService);
  cv = this.cvService.cvData;
}
