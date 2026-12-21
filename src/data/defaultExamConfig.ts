import { ExamConfig } from '../types/exam';

export const DEFAULT_EXAM_CONFIG: ExamConfig = {
  exam_id: 'exam_tin7_giuaki1',
  title: 'Đề Cương Ôn Tập Giữa Học Kì I - Môn Tin Học 7',
  duration_minutes: 45,
  max_violations_allowed: 3,
  total_questions_to_pick: 20,
  distribution: {
    single_choice: 16,
    true_false: 4
  },
  access_pin: '',
  variants_count: 12,
  base_code: 101,
  session_salt: 2026
};
