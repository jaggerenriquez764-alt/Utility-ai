import jsPDF from 'jspdf';
import { Document, Packer, Paragraph, TextRun } from 'docx';

export interface PdfOptions {
  filename?: string;
  pageSize?: 'a4' | 'letter';
  orientation?: 'portrait' | 'landscape';
  align?: 'left' | 'center' | 'right';
  fontSize?: number;
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function sanitizeFilename(filename: string): string {
  if (!filename) return 'download';
  // preserve extension if there
  const parts = filename.split('.');
  const ext = parts.length > 1 ? '.' + parts.pop() : '';
  const base = parts.join('.');
  const cleanBase = base.replace(/[^a-z0-9-]/gi, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
  return `${cleanBase || 'document'}${ext}`;
}

export function exportAsTxt(content: string, filename: string = 'utility-ai-document.txt') {
  const blob = new Blob([content], { type: 'text/plain' });
  downloadBlob(blob, sanitizeFilename(filename));
}

export async function generatePdfBlob(content: string, options: PdfOptions = {}): Promise<Blob> {
  const {
    pageSize = 'a4',
    orientation = 'portrait',
    align = 'left',
    fontSize = 12
  } = options;

  const doc = new jsPDF({
    orientation: orientation === 'portrait' ? 'p' : 'l',
    unit: 'pt',
    format: pageSize
  });

  doc.setFontSize(fontSize);

  const margin = 40;
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const maxLineWidth = pageWidth - margin * 2;

  // Split text by newlines first
  const rawLines = content.split('\n');
  const lines: string[] = [];
  rawLines.forEach(line => {
    if (line.trim() === '') {
      lines.push('');
    } else {
      const wrapped = doc.splitTextToSize(line, maxLineWidth);
      lines.push(...wrapped);
    }
  });

  let cursorY = margin + fontSize;

  lines.forEach((line: string) => {
    if (cursorY > pageHeight - margin) {
      doc.addPage();
      cursorY = margin + fontSize;
    }
    
    if (line !== '') {
      let cursorX = margin;
      if (align === 'center') {
        const lineWidth = doc.getTextWidth(line);
        cursorX = (pageWidth - lineWidth) / 2;
      } else if (align === 'right') {
        const lineWidth = doc.getTextWidth(line);
        cursorX = pageWidth - margin - lineWidth;
      }

      doc.text(line, cursorX, cursorY);
    }
    cursorY += fontSize * 1.5; // Line height
  });

  const arrayBuffer = doc.output('arraybuffer');
  return new Blob([arrayBuffer], { type: 'application/pdf' });
}

export async function exportAsPdf(content: string, options: PdfOptions = {}) {
  const filename = sanitizeFilename(options.filename || 'utility-ai-document.pdf');
  if (!filename.endsWith('.pdf')) {
    options.filename = filename + '.pdf';
  }
  const blob = await generatePdfBlob(content, options);
  downloadBlob(blob, filename.endsWith('.pdf') ? filename : filename + '.pdf');
}

export async function exportAsDocx(content: string, filename: string = 'utility-ai-document.docx') {
  const paragraphs = content.split('\n').map(line => {
    return new Paragraph({
      children: [new TextRun(line)]
    });
  });

  const doc = new Document({
    sections: [{
      properties: {},
      children: paragraphs
    }]
  });

  const blob = await Packer.toBlob(doc);
  const safeFilename = sanitizeFilename(filename);
  downloadBlob(blob, safeFilename.endsWith('.docx') ? safeFilename : safeFilename + '.docx');
}
