import { Injectable } from '@angular/core';
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
import { StyleDictionary, TDocumentDefinitions } from 'pdfmake/interfaces';
import { CvData } from '../models/cv.model';

(pdfMake as any).vfs = (pdfFonts as any).pdfMake?.vfs ?? (pdfFonts as any).vfs;

const PAGE_WIDTH = 515;

type Col = { text: any; style?: string; bold?: boolean; italics?: boolean; width?: string | number };

@Injectable({ providedIn: 'root' })
export class PdfExportService {

  export(data: CvData, filename = 'cv.pdf'): void {
    pdfMake.createPdf(this.buildDocument(data)).download(filename);
  }

  // ── Document builder ──────────────────────────────────────────────────────

  private buildDocument(data: CvData): TDocumentDefinitions {
    const body: any[] = [];

    // Header
    body.push({ text: data.personalInfo.name || ' ', style: 'name', alignment: 'center', marginBottom: 3 });

    const contacts = [
      data.personalInfo.phone,
      data.personalInfo.email,
      data.personalInfo.linkedin,
      data.personalInfo.github,
    ].filter(Boolean).join(' | ');

    if (contacts) {
      body.push({ text: contacts, style: 'contact', alignment: 'center', marginBottom: 2 });
    }

    // Education
    if (data.education.some(e => e.institution)) {
      body.push(this.sectionHeader('EDUCATION'));
      for (const edu of data.education) {
        if (!edu.institution) continue;
        body.push(this.row(
          { text: edu.institution, style: 'entryBold', width: '*' },
          { text: edu.location,    style: 'entryRight', width: 'auto' },
        ));
        body.push(this.row(
          { text: edu.degree, style: 'entryItalic', width: '*' },
          { text: this.range(edu.startDate, edu.endDate), style: 'entryRightItalic', width: 'auto' },
          5,
        ));
      }
    }

    // Experience
    if (data.experience.some(e => e.title || e.company)) {
      body.push(this.sectionHeader('EXPERIENCE'));
      for (const exp of data.experience) {
        if (!exp.title && !exp.company) continue;
        const title = exp.isInternship ? `[Internship]${exp.title}` : exp.title;
        body.push(this.row(
          { text: title,      style: 'entryBold',       width: '*' },
          { text: this.range(exp.startDate, exp.endDate), style: 'entryRightItalic', width: 'auto' },
        ));
        body.push(this.row(
          { text: exp.company,  style: 'entryItalic',      width: '*' },
          { text: exp.location, style: 'entryRightItalic', width: 'auto' },
          2,
        ));
        const bullets = exp.bullets.filter(b => b?.trim());
        if (bullets.length) {
          body.push({ ul: bullets, style: 'bullet', marginBottom: 5 });
        }
      }
    }

    // Projects
    if (data.projects.some(p => p.name)) {
      body.push(this.sectionHeader('PROJECTS'));
      for (const proj of data.projects) {
        if (!proj.name) continue;
        const nameCell: Col = proj.technologies
          ? { text: [{ text: proj.name, bold: true }, { text: ' | ' }, { text: proj.technologies, italics: true }], width: '*' }
          : { text: proj.name, bold: true, width: '*' };
        body.push(this.row(
          nameCell,
          { text: proj.date, style: 'entryRightItalic', width: 'auto' },
          2,
        ));
        const bullets = proj.bullets.filter(b => b?.trim());
        if (bullets.length) {
          body.push({ ul: bullets, style: 'bullet', marginBottom: 5 });
        }
      }
    }

    // Technical Skills
    const skillLines: any[] = [];
    if (data.skills.languages)  skillLines.push(this.skillLine('Languages', data.skills.languages));
    if (data.skills.frameworks) skillLines.push(this.skillLine('Frameworks/Technologies', data.skills.frameworks));
    if (data.skills.tools)      skillLines.push(this.skillLine('Developer Tools', data.skills.tools));
    if (skillLines.length) {
      body.push(this.sectionHeader('TECHNICAL SKILLS'));
      body.push(...skillLines);
    }

    return {
      pageSize: 'A4',
      pageMargins: [50, 45, 50, 45],
      content: body,
      styles: this.styles(),
      defaultStyle: { fontSize: 10.5, lineHeight: 1.3 },
    };
  }

  // ── Helpers ───────────────────────────────────────────────────────────────

  private sectionHeader(title: string): object {
    return {
      stack: [
        { text: title, style: 'sectionTitle' },
        { canvas: [{ type: 'line', x1: 0, y1: 1, x2: PAGE_WIDTH, y2: 1, lineWidth: 0.5 }] },
      ],
      marginTop: 7,
      marginBottom: 5,
    };
  }

  private row(left: Col, right: Col, marginBottom = 1): object {
    return { columns: [left, right], marginBottom };
  }

  private range(start: string, end: string): string {
    if (start && end) return `${start} – ${end}`;
    return start || end || '';
  }

  private skillLine(label: string, value: string): object {
    return {
      text: [{ text: `${label}: `, bold: true }, { text: value }],
      style: 'skillLine',
    };
  }

  private styles(): StyleDictionary {
    return {
      name:             { fontSize: 22,   bold: true   },
      contact:          { fontSize:  9                  },
      sectionTitle:     { fontSize: 10.5, characterSpacing: 0.8 },
      entryBold:        { fontSize: 10.5, bold: true    },
      entryItalic:      { fontSize: 10,   italics: true },
      entryRight:       { fontSize: 10                  },
      entryRightItalic: { fontSize: 10,   italics: true },
      bullet:           { fontSize: 10,   lineHeight: 1.3 },
      skillLine:        { fontSize: 10,   lineHeight: 1.4 },
    };
  }
}
