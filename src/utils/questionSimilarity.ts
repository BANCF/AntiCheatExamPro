import type { Question } from '../types/exam';

/**
 * Phát hiện câu hỏi trùng nội dung trong ngân hàng.
 *
 * Cùng một câu thường có mặt ở nhiều nguồn (đề cương, đề mẫu, đề giữa kì...) với ID khác nhau,
 * đôi khi được viết lại đôi chữ. Khi bốc đề, hai bản như vậy không được nằm chung một đề.
 *
 * Nguyên tắc: thà coi nhầm hai câu khác nhau là trùng (chỉ khiến chúng không cùng một đề)
 * còn hơn để học sinh gặp cùng một câu hai lần.
 */

// Chữ đệm không mang nghĩa phân biệt câu hỏi (đã viết thường).
const FILLER_WORDS = new Set([
  'sau', 'đây', 'nào', 'gì', 'là', 'một', 'các', 'những', 'được', 'của', 'trong', 'em', 'có', 'thể',
  'để', 'dùng', 'sử', 'dụng', 'khi', 'thì', 'và', 'với', 'cho', 'như', 'thường', 'hiện', 'nay', 'hãy',
  'bao', 'gồm', 'đó', 'này', 'ở', 'trên', 'thế', 'ra', 'sao'
]);
// Từ khóa phủ định / đối lập: câu có và câu không có là hai câu khác nhau.
const POLARITY_WORDS = ['không', 'sai', 'chưa'];

const fingerprintCache = new WeakMap<Question, Fingerprint>();

interface Fingerprint {
  type: Question['type'];
  prompt: string; // đề bài đã chuẩn hóa
  promptWords: Set<string>; // đề bài đã bỏ chữ đệm
  contentWords: Set<string>; // chữ trong các phương án / ý đúng sai
  numbers: string; // số, địa chỉ ô (B2, A1:A10...) trong đề bài
  polarity: string;
  emphasis: string; // chữ VIẾT HOA nhấn mạnh trong đề bài (TỔNG, LỚN NHẤT...)
  paperTags: string[]; // mã đề chính thức (ma_de_101...)
}

export function normalizeQuestionText(text: string): string {
  return String(text ?? '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/^\s*(câu|cau)\s*\d+\s*[.:)-]?\s*/i, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

function words(text: string): string[] {
  const n = normalizeQuestionText(text);
  return n ? n.split(' ') : [];
}

function jaccard(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 && b.size === 0) return 1;
  let shared = 0;
  for (const w of a) if (b.has(w)) shared++;
  return shared / (a.size + b.size - shared);
}

function fingerprint(q: Question): Fingerprint {
  const cached = fingerprintCache.get(q);
  if (cached) return cached;
  const promptAll = words(q.prompt);
  const parts = q.type === 'single_choice' ? q.options : q.items;
  const content = (Array.isArray(parts) ? parts : []).flatMap((p) => words(p?.text ?? ''));
  const fp: Fingerprint = {
    type: q.type,
    prompt: promptAll.join(' '),
    promptWords: new Set(promptAll.filter((w) => !FILLER_WORDS.has(w))),
    contentWords: new Set(content),
    numbers: (promptAll.join(' ').match(/[a-z]*\d+[a-z\d]*/g) || []).sort().join(','),
    polarity: POLARITY_WORDS.filter((w) => promptAll.includes(w)).join(','),
    emphasis: (String(q.prompt ?? '').normalize('NFC').match(/[\p{L}]+/gu) || [])
      .filter((w) => w.length >= 2 && w === w.toUpperCase() && w !== w.toLowerCase())
      .map((w) => w.toLowerCase())
      .sort()
      .join(','),
    paperTags: (Array.isArray(q.tags) ? q.tags : []).filter((t) => /^ma_de_/i.test(String(t)))
  };
  fingerprintCache.set(q, fp);
  return fp;
}

/** Hai câu có phải cùng một câu hỏi (trùng hoặc chỉ viết lại đôi chữ) không. */
export function areDuplicateQuestions(a: Question, b: Question): boolean {
  if (a === b || a.id === b.id) return true;
  const fa = fingerprint(a);
  const fb = fingerprint(b);
  if (fa.type !== fb.type) return false;
  // Khác số liệu hoặc khác phủ định: câu khác nhau (VD: vùng B2:D5 và B3:E6).
  if (fa.numbers !== fb.numbers || fa.polarity !== fb.polarity) return false;

  const contentSim = jaccard(fa.contentWords, fb.contentWords);
  // Cùng một mã đề chính thức: người soạn đã cố ý đặt hai câu khác nhau, chỉ trùng khi y hệt.
  if (fa.paperTags.some((t) => fb.paperTags.includes(t))) {
    return fa.prompt === fb.prompt && contentSim >= 0.99;
  }
  // Chữ viết hoa nhấn mạnh khác nhau (TỔNG / LỚN NHẤT / NHỎ NHẤT): câu khác nhau.
  if (fa.emphasis && fb.emphasis && fa.emphasis !== fb.emphasis) return false;
  if (fa.prompt === fb.prompt) {
    // Đề bài giống hệt: trùng, trừ khi đề bài chung chung mà nội dung khác hẳn
    // (VD hai câu đúng/sai cùng mở đầu "Đọc các phát biểu sau:").
    return fa.promptWords.size >= 6 || contentSim >= 0.2;
  }
  const promptSim = jaccard(fa.promptWords, fb.promptWords);
  return promptSim >= 0.35 && promptSim + contentSim >= 1.0;
}

/**
 * Lọc danh sách (đã xáo) chỉ giữ mỗi câu hỏi một bản: câu nào trùng với câu đã giữ thì bỏ.
 * Giữ nguyên thứ tự để kết quả vẫn ngẫu nhiên theo seed.
 */
export function pickDistinctQuestions<T extends Question>(questions: T[]): T[] {
  const kept: T[] = [];
  for (const q of questions) {
    if (!kept.some((k) => areDuplicateQuestions(k, q))) kept.push(q);
  }
  return kept;
}
