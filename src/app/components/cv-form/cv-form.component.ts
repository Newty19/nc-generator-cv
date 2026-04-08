import { Component, effect, inject, OnInit, untracked } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormArray,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CvService } from '../../services/cv.service';
import { CvData } from '../../models/cv.model';

@Component({
  selector: 'app-cv-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './cv-form.component.html',
  styleUrl: './cv-form.component.scss',
})
export class CvFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  cvService = inject(CvService);

  form!: FormGroup;

  constructor() {
    // Rebuild the entire form whenever a JSON is loaded
    effect(() => {
      this.cvService.loadTrigger(); // track the signal
      untracked(() => {
        if (this.form) {
          this.rebuildForm(this.cvService.cvData());
        }
      });
    });
  }

  ngOnInit(): void {
    this.form = this.buildForm(this.cvService.cvData());
    this.subscribeToChanges();
  }

  private rebuildForm(data: CvData): void {
    this.form = this.buildForm(data);
    this.subscribeToChanges();
  }

  private subscribeToChanges(): void {
    this.form.valueChanges.subscribe((val) => this.cvService.update(val as CvData));
  }

  private buildForm(data: CvData): FormGroup {
    return this.fb.group({
      personalInfo: this.fb.group({
        name:     [data.personalInfo.name,     Validators.required],
        phone:    [data.personalInfo.phone],
        email:    [data.personalInfo.email,    Validators.email],
        linkedin: [data.personalInfo.linkedin],
        github:   [data.personalInfo.github],
      }),
      education:  this.fb.array(data.education.map((e) => this.buildEducationGroup(e))),
      experience: this.fb.array(data.experience.map((e) => this.buildExperienceGroup(e))),
      projects:   this.fb.array(data.projects.map((p) => this.buildProjectGroup(p))),
      skills: this.fb.group({
        languages:  [data.skills.languages],
        frameworks: [data.skills.frameworks],
        tools:      [data.skills.tools],
      }),
    });
  }

  // ── BUILDERS ──────────────────────────────────────────────────────────────

  private buildEducationGroup(e?: Partial<CvData['education'][0]>): FormGroup {
    return this.fb.group({
      institution: [e?.institution ?? ''],
      location:    [e?.location    ?? ''],
      degree:      [e?.degree      ?? ''],
      startDate:   [e?.startDate   ?? ''],
      endDate:     [e?.endDate     ?? ''],
    });
  }

  private buildExperienceGroup(e?: Partial<CvData['experience'][0]>): FormGroup {
    return this.fb.group({
      title:        [e?.title        ?? ''],
      company:      [e?.company      ?? ''],
      location:     [e?.location     ?? ''],
      startDate:    [e?.startDate    ?? ''],
      endDate:      [e?.endDate      ?? ''],
      isInternship: [e?.isInternship ?? false],
      bullets: this.fb.array((e?.bullets ?? ['']).map((b) => this.fb.control(b))),
    });
  }

  private buildProjectGroup(p?: Partial<CvData['projects'][0]>): FormGroup {
    return this.fb.group({
      name:         [p?.name         ?? ''],
      technologies: [p?.technologies ?? ''],
      date:         [p?.date         ?? ''],
      bullets: this.fb.array((p?.bullets ?? ['']).map((b) => this.fb.control(b))),
    });
  }

  // ── GETTERS ───────────────────────────────────────────────────────────────

  get educationArray(): FormArray  { return this.form.get('education')  as FormArray; }
  get experienceArray(): FormArray { return this.form.get('experience') as FormArray; }
  get projectsArray(): FormArray   { return this.form.get('projects')   as FormArray; }

  bulletsArray(group: FormGroup): FormArray {
    return group.get('bullets') as FormArray;
  }

  // ── ADD / REMOVE ──────────────────────────────────────────────────────────

  addEducation(): void  { this.educationArray.push(this.buildEducationGroup()); }
  removeEducation(i: number): void { this.educationArray.removeAt(i); }

  addExperience(): void { this.experienceArray.push(this.buildExperienceGroup()); }
  removeExperience(i: number): void { this.experienceArray.removeAt(i); }

  addProject(): void    { this.projectsArray.push(this.buildProjectGroup()); }
  removeProject(i: number): void { this.projectsArray.removeAt(i); }

  addBullet(group: FormGroup): void { this.bulletsArray(group).push(this.fb.control('')); }
  removeBullet(group: FormGroup, i: number): void { this.bulletsArray(group).removeAt(i); }

  // ── HELPERS ───────────────────────────────────────────────────────────────

  asFormGroup(control: any): FormGroup { return control as FormGroup; }
}
