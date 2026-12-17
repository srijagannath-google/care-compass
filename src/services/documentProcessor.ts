import { DocumentExtractionResult } from '../types/index.ts';
import { SAMPLE_DOCUMENTS } from '../data/sampleDocuments.ts';

export class DocumentProcessorService {
  /**
   * Processes a document by ID or text content/title
   */
  async processDocument(rawText?: string, title?: string): Promise<DocumentExtractionResult> {
    // Artificial latency for multi-modal processing realism
    await new Promise((resolve) => setTimeout(resolve, 800));

    if (title || rawText) {
      const searchTarget = ((title || '') + ' ' + (rawText || '')).toLowerCase();
      
      if (searchTarget.includes('discharge') || searchTarget.includes('hospital') || searchTarget.includes('stroke') || searchTarget.includes('arthur')) {
        return { ...SAMPLE_DOCUMENTS[0] };
      } else if (searchTarget.includes('cog') || searchTarget.includes('alzheimer') || searchTarget.includes('carmen') || searchTarget.includes('elena') || searchTarget.includes('memory')) {
        return { ...SAMPLE_DOCUMENTS[1] };
      } else if (searchTarget.includes('dd214') || searchTarget.includes('military') || searchTarget.includes('vance') || searchTarget.includes('marcus') || searchTarget.includes('veteran')) {
        return { ...SAMPLE_DOCUMENTS[2] };
      } else if (searchTarget.includes('asset') || searchTarget.includes('bank') || searchTarget.includes('brenda') || searchTarget.includes('kinship') || searchTarget.includes('medicaid')) {
        return { ...SAMPLE_DOCUMENTS[3] };
      }
    }

    return { ...SAMPLE_DOCUMENTS[0] };
  }

  /**
   * Processes an uploaded File from user dropzone
   */
  async processUploadedDocument(file: File): Promise<DocumentExtractionResult> {
    await new Promise((resolve) => setTimeout(resolve, 1200));

    const name = file.name.toLowerCase();
    let matched = SAMPLE_DOCUMENTS[0];

    if (name.includes('discharge') || name.includes('hospital') || name.includes('stroke') || name.includes('medical')) {
      matched = SAMPLE_DOCUMENTS[0];
    } else if (name.includes('cog') || name.includes('alzheimer') || name.includes('dementia') || name.includes('memory')) {
      matched = SAMPLE_DOCUMENTS[1];
    } else if (name.includes('dd214') || name.includes('dd-214') || name.includes('military') || name.includes('veteran')) {
      matched = SAMPLE_DOCUMENTS[2];
    } else if (name.includes('asset') || name.includes('bank') || name.includes('medicaid') || name.includes('financial')) {
      matched = SAMPLE_DOCUMENTS[3];
    }

    const customResult: DocumentExtractionResult = {
      ...matched,
      id: 'doc_user_' + Date.now(),
      documentId: 'USER-' + Math.floor(1000 + Math.random() * 9000),
      fileName: file.name,
      fileSize: (file.size / (1024 * 1024)).toFixed(1) + ' MB',
      uploadTimestamp: new Date().toLocaleString('en-US', {
        month: 'short',
        day: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        timeZoneName: 'short'
      })
    };

    return customResult;
  }
}

export const documentProcessor = new DocumentProcessorService();

export function processUploadedDocument(file: File): Promise<DocumentExtractionResult> {
  return documentProcessor.processUploadedDocument(file);
}
