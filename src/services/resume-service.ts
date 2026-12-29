import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { getSupabaseClient } from './supabase-client';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

export type UserResume = {
  id: string;
  title: string;
  extractedText: string;
  createdAt: string;
  isDefault: boolean;
};

async function getAuthenticatedResumeOwnerId() {
  const { data, error } = await getSupabaseClient().auth.getUser();

  if (error) throw error;
  if (!data.user) throw new Error('Sign in before saving a CV.');

  return data.user.id;
}

export async function extractPdfText(file: File): Promise<string> {
  if (!file.name.toLowerCase().endsWith('.pdf')) {
    throw new Error('Choose a PDF file.');
  }

  const loadingTask = pdfjsLib.getDocument({
    data: new Uint8Array(await file.arrayBuffer()),
  });

  try {
    const document = await loadingTask.promise;
    const extractedPages: string[] = [];

    for (let pageNumber = 1; pageNumber <= document.numPages; pageNumber += 1) {
      const page = await document.getPage(pageNumber);
      const textContent = await page.getTextContent();
      const pageText = textContent.items
        .map((item) => ('str' in item ? item.str : ''))
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim();

      if (pageText) extractedPages.push(pageText);
    }

    const extractedText = extractedPages.join('\n\n').trim();
    if (!extractedText) {
      throw new Error(
        'No selectable text was found. Scanned PDFs need OCR before they can be saved.',
      );
    }

    return extractedText;
  } finally {
    await loadingTask.destroy();
  }
}

export async function savePdfResume(file: File): Promise<UserResume> {
  const extractedText = await extractPdfText(file);
  const userId = await getAuthenticatedResumeOwnerId();
  const supabase = getSupabaseClient();
  const { data: existingResumes, error: existingResumesError } = await supabase
    .from('resumes')
    .select('id')
    .eq('user_id', userId)
    .limit(1);

  if (existingResumesError) throw existingResumesError;

  const title = file.name.replace(/\.pdf$/i, '').trim() || 'My CV';
  const { data, error } = await supabase
    .from('resumes')
    .insert({
      user_id: userId,
      title,
      extracted_text: extractedText,
      is_default: existingResumes.length === 0,
    })
    .select('id, title, extracted_text, created_at, is_default')
    .single();

  if (error) throw error;

  return {
    id: data.id,
    title: data.title,
    extractedText: data.extracted_text,
    createdAt: data.created_at,
    isDefault: data.is_default,
  };
}

export async function setPrimaryResume(resumeId: string): Promise<void> {
  const { error } = await getSupabaseClient().rpc('set_primary_resume', {
    target_resume_id: resumeId,
  });

  if (error) throw error;
}

export async function loadUserResumes(): Promise<UserResume[]> {
  const userId = await getAuthenticatedResumeOwnerId();
  const { data, error } = await getSupabaseClient()
    .from('resumes')
    .select('id, title, extracted_text, created_at, is_default')
    .eq('user_id', userId)
    .order('updated_at', { ascending: false });

  if (error) throw error;

  return data.map((resume) => ({
    id: resume.id,
    title: resume.title,
    extractedText: resume.extracted_text,
    createdAt: resume.created_at,
    isDefault: resume.is_default,
  }));
}
