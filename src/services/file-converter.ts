import { convertImage } from './image-converter';
import { generatePdfBlob, exportAsDocx, sanitizeFilename, downloadBlob } from './export';
import { Packer, Document, Paragraph, TextRun } from 'docx';

export interface ConverterOption {
  id: string;
  sourceType: string | string[]; // MIME or extension
  targetType: string;
  targetMime: string;
  label: string;
  category: 'Image' | 'Text' | 'Document';
}

export const CONVERTERS: ConverterOption[] = [
  { id: 'img-to-jpg', sourceType: ['image/jpeg', 'image/png', 'image/webp', 'image/jfif', '.jfif'], targetType: 'jpg', targetMime: 'image/jpeg', label: 'to JPG', category: 'Image' },
  { id: 'img-to-png', sourceType: ['image/jpeg', 'image/png', 'image/webp', 'image/jfif', '.jfif'], targetType: 'png', targetMime: 'image/png', label: 'to PNG', category: 'Image' },
  { id: 'txt-to-pdf', sourceType: ['text/plain', '.txt'], targetType: 'pdf', targetMime: 'application/pdf', label: 'to PDF', category: 'Text' },
  { id: 'txt-to-docx', sourceType: ['text/plain', '.txt'], targetType: 'docx', targetMime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', label: 'to DOCX', category: 'Text' },
];

export function getAvailableConverters(file: File): ConverterOption[] {
  const mime = file.type.toLowerCase();
  const extMatch = file.name.match(/\.[0-9a-z]+$/i);
  const ext = extMatch ? extMatch[0].toLowerCase() : '';

  return CONVERTERS.filter(c => {
    const sources = Array.isArray(c.sourceType) ? c.sourceType : [c.sourceType];
    return sources.includes(mime) || sources.includes(ext);
  });
}

export async function convertFile(file: File, targetId: string): Promise<Blob> {
  const converter = CONVERTERS.find(c => c.id === targetId);
  if (!converter) throw new Error("Unknown converter ID");

  if (converter.category === 'Image') {
    const res = await convertImage(file, {
      format: converter.targetMime as any,
      quality: 0.9,
      backgroundColor: '#FFFFFF'
    });
    return res.blob;
  }

  if (converter.category === 'Text') {
    const text = await file.text();
    if (converter.targetType === 'pdf') {
      return generatePdfBlob(text, { pageSize: 'a4', orientation: 'portrait' });
    }
    if (converter.targetType === 'docx') {
      const paragraphs = text.split('\n').map(line => {
        return new Paragraph({ children: [new TextRun(line)] });
      });
      const doc = new Document({
        sections: [{ properties: {}, children: paragraphs }]
      });
      return await Packer.toBlob(doc);
    }
  }

  throw new Error("Conversion not implemented");
}
