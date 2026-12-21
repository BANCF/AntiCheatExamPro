import { Question } from '../types/exam';

const QUESTION_BANK_STORAGE_KEY = 'anticheat_exam_bank_v1';

export async function loadDefaultQuestionBank(): Promise<Question[]> {
  const mod = await import('../data/defaultQuestionBank');
  return mod.DEFAULT_QUESTION_BANK;
}

export function getStoredQuestionBankSync(): Question[] {
  try {
    const raw = localStorage.getItem(QUESTION_BANK_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function getStoredQuestionBankAsync(): Promise<Question[]> {
  const defaultBank = await loadDefaultQuestionBank();
  try {
    const raw = localStorage.getItem(QUESTION_BANK_STORAGE_KEY);
    if (!raw) return defaultBank;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      const existingIds = new Set(parsed.map((q: Question) => q.id));
      const missing = defaultBank.filter((q) => !existingIds.has(q.id));
      if (missing.length > 0) {
        const merged = [...parsed, ...missing];
        saveQuestionBank(merged);
        return merged;
      }
      return parsed;
    }
    return defaultBank;
  } catch {
    return defaultBank;
  }
}

export function saveQuestionBank(bank: Question[]): void {
  try {
    localStorage.setItem(QUESTION_BANK_STORAGE_KEY, JSON.stringify(bank));
  } catch (err) {
    console.error('Failed to save question bank to localStorage:', err);
  }
}
