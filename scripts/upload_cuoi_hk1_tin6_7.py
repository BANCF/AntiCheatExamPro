# -*- coding: utf-8 -*-
"""
Parse 4 docx files in `de/` for Grade 6 & Grade 7 Cuối Học Kì I (Tin học):
  - de/De_cuong_On_tap_Cuoi_HK1_Tin_6_HocSinh-v2.docx (50 câu: 44 TN + 6 Đ/S)
  - de/De_Kiem_Tra_Cuoi_HK1_Tin_6_Ma101-v3.docx      (34 câu: 32 TN + 2 Đ/S)
  - de/De_cuong_On_tap_Cuoi_HK1_Tin_7_HocSinh-v2.docx (50 câu: 44 TN + 6 Đ/S)
  - de/De_Kiem_Tra_Cuoi_HK1_Tin_7_Ma201-v2.docx      (34 câu: 32 TN + 2 Đ/S)

Updates:
  - src/data/defaultQuestionBank.ts (preserves DEFAULT_EXAM_CONFIG)
  - server_data/db.json (preserves config, submissions, teachers, classes)
"""

import json
import os
import re
import sys
import zipfile
import xml.etree.ElementTree as ET
from collections import Counter

sys.stdout.reconfigure(encoding='utf-8')

NS = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}

# ==================== VERIFIED ANSWER KEYS ====================

TIN6_DC_SC_KEYS = {
    1: 'B', 2: 'A', 3: 'C', 4: 'C', 5: 'C', 6: 'B', 7: 'B', 8: 'C', 9: 'B', 10: 'A',
    11: 'B', 12: 'B', 13: 'C', 14: 'B', 15: 'D', 16: 'C', 17: 'A', 18: 'B', 19: 'A', 20: 'B',
    21: 'A', 22: 'B', 23: 'C', 24: 'B', 25: 'B', 26: 'B', 27: 'B', 28: 'B', 29: 'B', 30: 'C',
    31: 'B', 32: 'B', 33: 'B', 34: 'B', 35: 'A', 36: 'B', 37: 'C', 38: 'B', 39: 'C', 40: 'A',
    41: 'B', 42: 'B', 43: 'C', 44: 'B',
}

TIN6_DC_TF_KEYS = {
    45: {'a': True,  'b': False, 'c': True,  'd': True},
    46: {'a': True,  'b': False, 'c': True,  'd': True},
    47: {'a': False, 'b': True,  'c': True,  'd': False},
    48: {'a': False, 'b': True,  'c': True,  'd': False},
    49: {'a': True,  'b': False, 'c': True,  'd': False},
    50: {'a': False, 'b': True,  'c': True,  'd': False},
}

TIN6_KT_SC_KEYS = {
    1: 'A', 2: 'A', 3: 'B', 4: 'D', 5: 'D', 6: 'B', 7: 'D', 8: 'C',
    9: 'D', 10: 'B', 11: 'B', 12: 'C', 13: 'A', 14: 'D', 15: 'A', 16: 'B',
    17: 'B', 18: 'C', 19: 'A', 20: 'D', 21: 'B', 22: 'B', 23: 'C', 24: 'C',
    25: 'D', 26: 'D', 27: 'A', 28: 'A', 29: 'C', 30: 'C', 31: 'A', 32: 'C',
}

TIN6_KT_TF_KEYS = {
    1: {'a': True,  'b': False, 'c': True,  'd': False},
    2: {'a': False, 'b': True,  'c': True,  'd': False},
}

TIN7_DC_SC_KEYS = {
    1: 'B', 2: 'C', 3: 'C', 4: 'C', 5: 'B', 6: 'C', 7: 'D', 8: 'B', 9: 'B', 10: 'A',
    11: 'C', 12: 'C', 13: 'A', 14: 'B', 15: 'B', 16: 'C', 17: 'A', 18: 'B', 19: 'B', 20: 'B',
    21: 'B', 22: 'B', 23: 'C', 24: 'B', 25: 'C', 26: 'B', 27: 'C', 28: 'B', 29: 'C', 30: 'B',
    31: 'B', 32: 'B', 33: 'B', 34: 'C', 35: 'B', 36: 'A', 37: 'C', 38: 'C', 39: 'B', 40: 'B',
    41: 'B', 42: 'B', 43: 'C', 44: 'B',
}

TIN7_DC_TF_KEYS = {
    45: {'a': True,  'b': False, 'c': True,  'd': False},
    46: {'a': True,  'b': True,  'c': False, 'd': True},
    47: {'a': False, 'b': True,  'c': False, 'd': True},
    48: {'a': True,  'b': False, 'c': True,  'd': True},
    49: {'a': True,  'b': False, 'c': True,  'd': False},
    50: {'a': False, 'b': True,  'c': True,  'd': True},
}

TIN7_KT_SC_KEYS = {
    1: 'C', 2: 'B', 3: 'C', 4: 'B', 5: 'C', 6: 'B', 7: 'D', 8: 'A',
    9: 'D', 10: 'A', 11: 'D', 12: 'B', 13: 'C', 14: 'C', 15: 'A', 16: 'D',
    17: 'B', 18: 'B', 19: 'D', 20: 'A', 21: 'C', 22: 'A', 23: 'A', 24: 'D',
    25: 'D', 26: 'C', 27: 'C', 28: 'A', 29: 'D', 30: 'B', 31: 'A', 32: 'B',
}

TIN7_KT_TF_KEYS = {
    1: {'a': False, 'b': True,  'c': False, 'd': True},
    2: {'a': False, 'b': True,  'c': True,  'd': False},
}


# ==================== TOPIC TAG HELPERS ====================

def topic_tin6_dc(q_num: int) -> str:
    if q_num <= 10 or q_num == 45:
        return "cd1_may_tinh_va_cong_dong"
    if q_num <= 22 or q_num in (46, 47):
        return "cd2_mang_may_tinh_va_internet"
    return "cd3_luu_tru_tim_kiem_trao_doi"


def topic_tin6_kt_sc(q_num: int) -> str:
    if q_num in (1, 2, 3, 4, 17, 18, 29):
        return "cd1_may_tinh_va_cong_dong"
    if q_num in (5, 6, 7, 8, 19, 20, 21, 30):
        return "cd2_mang_may_tinh_va_internet"
    return "cd3_luu_tru_tim_kiem_trao_doi"


def topic_tin6_kt_tf(q_num: int) -> str:
    return "cd2_mang_may_tinh_va_internet" if q_num == 1 else "cd3_luu_tru_tim_kiem_trao_doi"


def topic_tin7_dc(q_num: int) -> str:
    if q_num <= 8 or q_num == 45:
        return "cd1_may_tinh_va_cong_dong"
    if q_num <= 12 or q_num == 46:
        return "cd2_mang_xa_hoi_trao_doi"
    if q_num <= 21 or q_num == 47:
        return "cd3_ung_xu_tren_mang"
    return "cd4_phan_mem_bang_tinh"


def topic_tin7_kt_sc(q_num: int) -> str:
    if q_num in (1, 2, 3, 17, 18, 29):
        return "cd1_may_tinh_va_cong_dong"
    if q_num in (4, 5, 19):
        return "cd2_mang_xa_hoi_trao_doi"
    if q_num in (6, 7, 8, 20, 21, 22):
        return "cd3_ung_xu_tren_mang"
    return "cd4_phan_mem_bang_tinh"


def topic_tin7_kt_tf(q_num: int) -> str:
    return "cd3_ung_xu_tren_mang" if q_num == 1 else "cd4_phan_mem_bang_tinh"


# ==================== XML PARSERS ====================

def extract_para_text(p_el) -> str:
    """Walk w:r elements preserving <w:tab/> as \\t and <w:br/> as \\n."""
    out = []
    for child in p_el:
        tag = child.tag.split('}')[-1]
        if tag == 'r':
            for sub in child:
                stag = sub.tag.split('}')[-1]
                if stag == 't' and sub.text:
                    out.append(sub.text)
                elif stag == 'tab':
                    out.append('\t')
                elif stag == 'br':
                    out.append('\n')
    return ''.join(out)


def extract_body_elements(docx_path: str):
    """Return ordered list of ('p', text) or ('tbl', [[cell_text, ...], ...])."""
    with zipfile.ZipFile(docx_path) as z:
        root = ET.fromstring(z.read('word/document.xml'))
    body = root.find('w:body', NS)
    elements = []
    for child in body:
        tag = child.tag.split('}')[-1]
        if tag == 'p':
            txt = extract_para_text(child).strip()
            if txt:
                elements.append(('p', txt))
        elif tag == 'tbl':
            rows = []
            for tr in child.findall('w:tr', NS):
                cells = []
                for tc in tr.findall('w:tc', NS):
                    parts = [extract_para_text(p).strip() for p in tc.findall('w:p', NS)]
                    cell_text = ' '.join(pt for pt in parts if pt).strip()
                    cells.append(cell_text)
                rows.append(cells)
            elements.append(('tbl', rows))
    return elements


def parse_single_choice_options(lines: list[str], q_num: int) -> dict[str, str]:
    opts: dict[str, str] = {}
    last_letter = None
    for raw_line in lines:
        segments = [seg.strip() for seg in raw_line.split('\t') if seg.strip()]
        for seg in segments:
            m = re.match(r'^([A-D])\.\s*(.+)$', seg)
            if m:
                letter = m.group(1)
                text = m.group(2).strip()
                if letter in opts:
                    raise ValueError(f"Duplicate option {letter} in Câu {q_num}: {seg!r}")
                opts[letter] = text
                last_letter = letter
            elif last_letter:
                opts[last_letter] = (opts[last_letter] + ' ' + seg).strip()
            else:
                raise ValueError(f"Unexpected text before option A in Câu {q_num}: {seg!r}")
    if set(opts.keys()) != {'A', 'B', 'C', 'D'}:
        raise ValueError(f"Câu {q_num} missing options: got {opts}")
    for letter, text in opts.items():
        if not text:
            raise ValueError(f"Empty option {letter} in Câu {q_num}")
        # Sanity check for leaked next option marker inside text
        if re.search(r'(?:^|\s)[BCD]\.\s+', text) and letter == 'A':
            raise ValueError(f"Possible tab-glued option in Câu {q_num} {letter}: {text!r}")
        if re.search(r'(?:^|\s)[CD]\.\s+', text) and letter == 'B':
            raise ValueError(f"Possible tab-glued option in Câu {q_num} {letter}: {text!r}")
        if re.search(r'(?:^|\s)D\.\s+', text) and letter == 'C':
            raise ValueError(f"Possible tab-glued option in Câu {q_num} {letter}: {text!r}")
    return opts


def parse_tf_table(rows: list[list[str]], q_num: int) -> dict[str, str]:
    items: dict[str, str] = {}
    for row in rows:
        if not row:
            continue
        first = row[0].strip()
        if not first:
            continue
        if first.lower() in ('phát biểu', 'nội dung phát biểu'):
            continue
        m = re.match(r'^([a-d])\)\s*(.+)$', first, re.DOTALL)
        if m:
            letter = m.group(1)
            text = re.sub(r'\s+', ' ', m.group(2)).strip()
            if letter in items:
                raise ValueError(f"Duplicate TF sub-item {letter} in Câu {q_num}")
            items[letter] = text
        else:
            raise ValueError(f"Unexpected TF table row in Câu {q_num}: {row!r}")
    if set(items.keys()) != {'a', 'b', 'c', 'd'}:
        raise ValueError(f"Câu {q_num} TF missing sub-items: got {items}")
    return items


def parse_study_guide(
    docx_path: str,
    grade: str,
    subject: str,
    term: str,
    id_prefix: str,
    opt_prefix: str,
    sub_prefix: str,
    base_tags: list[str],
    topic_fn,
    sc_keys: dict[int, str],
    tf_keys: dict[int, dict[str, bool]],
):
    elements = extract_body_elements(docx_path)
    p1_idx = next(i for i, (t, v) in enumerate(elements) if t == 'p' and 'I. TRẮC NGHIỆM NHIỀU LỰA CHỌN' in v)
    p2_idx = next(i for i, (t, v) in enumerate(elements) if t == 'p' and 'II. TRẮC NGHIỆM ĐÚNG/SAI' in v)

    questions = []

    # Part I: 1..44
    sc_section = elements[p1_idx + 1:p2_idx]
    q_starts = []
    for i, (t, v) in enumerate(sc_section):
        if t == 'p':
            m = re.match(r'^Câu\s+(\d+):\s*(.+)$', v)
            if m:
                q_starts.append((i, int(m.group(1)), m.group(2).strip()))

    assert [n for _, n, _ in q_starts] == list(range(1, 45)), f"Expected Câu 1..44 in {docx_path}, got {[n for _, n, _ in q_starts]}"

    for idx, (pos, q_num, prompt) in enumerate(q_starts):
        end_pos = q_starts[idx + 1][0] if idx + 1 < len(q_starts) else len(sc_section)
        opt_lines = [v for t, v in sc_section[pos + 1:end_pos] if t == 'p']
        opts = parse_single_choice_options(opt_lines, q_num)
        correct = sc_keys[q_num]
        questions.append({
            "id": f"{id_prefix}_{q_num}",
            "type": "single_choice",
            "prompt": prompt,
            "options": [
                {
                    "id": f"{opt_prefix}_{q_num}_{lt.lower()}",
                    "text": opts[lt],
                    "is_correct": (lt == correct),
                }
                for lt in ('A', 'B', 'C', 'D')
            ],
            "tags": base_tags + [topic_fn(q_num)],
            "grade": grade,
            "subject": subject,
            "term": term,
        })

    # Part II: 45..50
    tf_section = elements[p2_idx + 1:]
    tf_found = []
    i = 0
    while i < len(tf_section):
        t, v = tf_section[i]
        if t == 'p':
            m = re.match(r'^Câu\s+(\d+):\s*(.+)$', v)
            if m:
                q_num = int(m.group(1))
                prompt = m.group(2).strip()
                if i + 1 >= len(tf_section) or tf_section[i + 1][0] != 'tbl':
                    raise ValueError(f"Expected table right after TF Câu {q_num} in {docx_path}")
                sub_items = parse_tf_table(tf_section[i + 1][1], q_num)
                tf_keys_q = tf_keys[q_num]
                tf_found.append(q_num)
                questions.append({
                    "id": f"{id_prefix}_tf_{q_num}",
                    "type": "true_false",
                    "prompt": prompt,
                    "items": [
                        {
                            "id": f"{sub_prefix}_{q_num}_{lt}",
                            "text": sub_items[lt],
                            "is_correct": bool(tf_keys_q[lt]),
                        }
                        for lt in ('a', 'b', 'c', 'd')
                    ],
                    "tags": base_tags + ["dung_sai_chum", topic_fn(q_num)],
                    "grade": grade,
                    "subject": subject,
                    "term": term,
                })
                i += 2
                continue
        i += 1

    assert tf_found == list(range(45, 51)), f"Expected TF 45..50 in {docx_path}, got {tf_found}"
    return questions


def parse_exam_answer_tables(elements, hd_idx: int):
    """Parse teacher answer tables from HƯỚNG DẪN CHẤM section."""
    tables = [v for t, v in elements[hd_idx + 1:] if t == 'tbl']
    if len(tables) < 3:
        raise ValueError(f"Expected >= 3 tables in answer key section, got {len(tables)}")

    sc_table = tables[1]
    parsed_sc = {}
    for row in sc_table[1:]:
        for cell in row:
            m = re.match(r'^Câu\s+(\d+):\s*([A-D])\b', cell.strip())
            if m:
                parsed_sc[int(m.group(1))] = m.group(2)

    tf_table = tables[2]
    parsed_tf = {}
    for row in tf_table[1:]:
        if len(row) < 6:
            continue
        m = re.match(r'^Câu\s+(\d+)$', row[0].strip())
        if m:
            q_num = int(m.group(1))
            vals = {}
            for idx_lt, lt in enumerate(('a', 'b', 'c', 'd')):
                raw = row[2 + idx_lt].strip().lower()
                if raw in ('đúng', 'đ'):
                    vals[lt] = True
                elif raw in ('sai', 's'):
                    vals[lt] = False
                else:
                    raise ValueError(f"Unexpected TF answer cell {raw!r} for Câu {q_num} ý {lt}")
            parsed_tf[q_num] = vals

    return parsed_sc, parsed_tf


def parse_sample_exam(
    docx_path: str,
    grade: str,
    subject: str,
    term: str,
    id_prefix: str,
    opt_prefix: str,
    sub_prefix: str,
    base_tags: list[str],
    sc_topic_fn,
    tf_topic_fn,
    expected_sc_keys: dict[int, str],
    expected_tf_keys: dict[int, dict[str, bool]],
):
    elements = extract_body_elements(docx_path)
    p1_idx = next(i for i, (t, v) in enumerate(elements) if t == 'p' and 'PHẦN I.' in v)
    p2_idx = next(i for i, (t, v) in enumerate(elements) if t == 'p' and 'PHẦN II.' in v)
    hd_idx = next(i for i, (t, v) in enumerate(elements) if t == 'p' and 'HƯỚNG DẪN CHẤM' in v)

    # Cross-check parsed teacher answer tables against verified keys
    parsed_sc_keys, parsed_tf_keys = parse_exam_answer_tables(elements, hd_idx)
    if parsed_sc_keys != expected_sc_keys:
        raise AssertionError(
            f"SC answer key mismatch in {docx_path}!\n"
            f"  Parsed:   {sorted(parsed_sc_keys.items())}\n"
            f"  Expected: {sorted(expected_sc_keys.items())}"
        )
    if parsed_tf_keys != expected_tf_keys:
        raise AssertionError(
            f"TF answer key mismatch in {docx_path}!\n"
            f"  Parsed:   {parsed_tf_keys}\n"
            f"  Expected: {expected_tf_keys}"
        )

    questions = []

    # Part I: 1..32
    sc_section = elements[p1_idx + 1:p2_idx]
    q_starts = []
    for i, (t, v) in enumerate(sc_section):
        if t == 'p':
            m = re.match(r'^Câu\s+(\d+):\s*(.+)$', v)
            if m:
                q_starts.append((i, int(m.group(1)), m.group(2).strip()))

    assert [n for _, n, _ in q_starts] == list(range(1, 33)), f"Expected Câu 1..32 in {docx_path}, got {[n for _, n, _ in q_starts]}"

    for idx, (pos, q_num, prompt) in enumerate(q_starts):
        end_pos = q_starts[idx + 1][0] if idx + 1 < len(q_starts) else len(sc_section)
        opt_lines = [v for t, v in sc_section[pos + 1:end_pos] if t == 'p']
        opts = parse_single_choice_options(opt_lines, q_num)
        correct = parsed_sc_keys[q_num]
        questions.append({
            "id": f"{id_prefix}_{q_num}",
            "type": "single_choice",
            "prompt": prompt,
            "options": [
                {
                    "id": f"{opt_prefix}_{q_num}_{lt.lower()}",
                    "text": opts[lt],
                    "is_correct": (lt == correct),
                }
                for lt in ('A', 'B', 'C', 'D')
            ],
            "tags": base_tags + [sc_topic_fn(q_num)],
            "grade": grade,
            "subject": subject,
            "term": term,
        })

    # Part II: 1..2
    tf_section = elements[p2_idx + 1:hd_idx]
    tf_found = []
    i = 0
    while i < len(tf_section):
        t, v = tf_section[i]
        if t == 'p':
            m = re.match(r'^Câu\s+(\d+):\s*(.+)$', v)
            if m:
                q_num = int(m.group(1))
                prompt = m.group(2).strip()
                if i + 1 >= len(tf_section) or tf_section[i + 1][0] != 'tbl':
                    raise ValueError(f"Expected table right after TF Câu {q_num} in {docx_path}")
                sub_items = parse_tf_table(tf_section[i + 1][1], q_num)
                tf_keys_q = parsed_tf_keys[q_num]
                tf_found.append(q_num)
                questions.append({
                    "id": f"{id_prefix}_tf_{q_num}",
                    "type": "true_false",
                    "prompt": prompt,
                    "items": [
                        {
                            "id": f"{sub_prefix}_{q_num}_{lt}",
                            "text": sub_items[lt],
                            "is_correct": bool(tf_keys_q[lt]),
                        }
                        for lt in ('a', 'b', 'c', 'd')
                    ],
                    "tags": base_tags + ["dung_sai_chum", tf_topic_fn(q_num)],
                    "grade": grade,
                    "subject": subject,
                    "term": term,
                })
                i += 2
                continue
        i += 1

    assert tf_found == [1, 2], f"Expected TF [1, 2] in {docx_path}, got {tf_found}"
    return questions


def validate_questions(qs: list[dict]):
    ids = set()
    for q in qs:
        qid = q['id']
        if qid in ids:
            raise ValueError(f"Duplicate id: {qid}")
        ids.add(qid)
        assert q.get('prompt', '').strip(), f"Empty prompt in {qid}"
        assert q.get('grade') in ('Lớp 6', 'Lớp 7'), f"Invalid grade in {qid}"
        assert q.get('subject') == 'Tin học', f"Invalid subject in {qid}"
        assert q.get('term') == 'Cuối kì I', f"Invalid term in {qid}"
        if q['type'] == 'single_choice':
            opts = q['options']
            assert len(opts) == 4, f"{qid}: expected 4 options"
            assert sum(1 for o in opts if o.get('is_correct') is True) == 1, f"{qid}: must have exactly 1 correct option"
            for o in opts:
                assert o.get('text', '').strip(), f"{qid}: empty option text"
        elif q['type'] == 'true_false':
            items = q['items']
            assert len(items) == 4, f"{qid}: expected 4 sub-items"
            for it in items:
                assert it.get('text', '').strip(), f"{qid}: empty item text"
                assert isinstance(it.get('is_correct'), bool), f"{qid}: is_correct must be bool"
        else:
            raise ValueError(f"Unknown type in {qid}: {q['type']}")


def main():
    tin6_dc = parse_study_guide(
        docx_path="de/De_cuong_On_tap_Cuoi_HK1_Tin_6_HocSinh-v2.docx",
        grade="Lớp 6",
        subject="Tin học",
        term="Cuối kì I",
        id_prefix="q_tin6_ck1_dc",
        opt_prefix="opt_t6_ck1_dc",
        sub_prefix="sub_t6_ck1_dc",
        base_tags=["tin_hoc_6", "cuoi_ki_1", "de_cuong_cuoi_ki_1"],
        topic_fn=topic_tin6_dc,
        sc_keys=TIN6_DC_SC_KEYS,
        tf_keys=TIN6_DC_TF_KEYS,
    )
    print(f"Parsed Tin 6 Đề cương: {len(tin6_dc)} câu")

    tin6_kt = parse_sample_exam(
        docx_path="de/De_Kiem_Tra_Cuoi_HK1_Tin_6_Ma101-v3.docx",
        grade="Lớp 6",
        subject="Tin học",
        term="Cuối kì I",
        id_prefix="q_tin6_ck1_kt",
        opt_prefix="opt_t6_ck1_kt",
        sub_prefix="sub_t6_ck1_kt",
        base_tags=["tin_hoc_6", "cuoi_ki_1", "de_thi_mau_cuoi_ki_1", "ma_de_101"],
        sc_topic_fn=topic_tin6_kt_sc,
        tf_topic_fn=topic_tin6_kt_tf,
        expected_sc_keys=TIN6_KT_SC_KEYS,
        expected_tf_keys=TIN6_KT_TF_KEYS,
    )
    print(f"Parsed Tin 6 Đề thi mẫu (Mã 101): {len(tin6_kt)} câu [answer key verified against docx]")

    tin7_dc = parse_study_guide(
        docx_path="de/De_cuong_On_tap_Cuoi_HK1_Tin_7_HocSinh-v2.docx",
        grade="Lớp 7",
        subject="Tin học",
        term="Cuối kì I",
        id_prefix="q_tin7_ck1_dc",
        opt_prefix="opt_t7_ck1_dc",
        sub_prefix="sub_t7_ck1_dc",
        base_tags=["tin_hoc_7", "cuoi_ki_1", "de_cuong_cuoi_ki_1"],
        topic_fn=topic_tin7_dc,
        sc_keys=TIN7_DC_SC_KEYS,
        tf_keys=TIN7_DC_TF_KEYS,
    )
    print(f"Parsed Tin 7 Đề cương: {len(tin7_dc)} câu")

    tin7_kt = parse_sample_exam(
        docx_path="de/De_Kiem_Tra_Cuoi_HK1_Tin_7_Ma201-v2.docx",
        grade="Lớp 7",
        subject="Tin học",
        term="Cuối kì I",
        id_prefix="q_tin7_ck1_kt",
        opt_prefix="opt_t7_ck1_kt",
        sub_prefix="sub_t7_ck1_kt",
        base_tags=["tin_hoc_7", "cuoi_ki_1", "de_thi_mau_cuoi_ki_1", "ma_de_201"],
        sc_topic_fn=topic_tin7_kt_sc,
        tf_topic_fn=topic_tin7_kt_tf,
        expected_sc_keys=TIN7_KT_SC_KEYS,
        expected_tf_keys=TIN7_KT_TF_KEYS,
    )
    print(f"Parsed Tin 7 Đề thi mẫu (Mã 201): {len(tin7_kt)} câu [answer key verified against docx]")

    new_questions = tin6_dc + tin6_kt + tin7_dc + tin7_kt
    validate_questions(new_questions)
    print(f"Validated all {len(new_questions)} new questions.")

    # Idempotently update src/data/defaultQuestionBank.ts
    ts_path = "src/data/defaultQuestionBank.ts"
    with open(ts_path, "r", encoding="utf-8") as f:
        orig_ts = f.read()

    m = re.search(
        r"export const DEFAULT_QUESTION_BANK: Question\[\] = (\[.*?\]);\s*export const DEFAULT_EXAM_CONFIG",
        orig_ts,
        re.DOTALL,
    )
    if not m:
        raise RuntimeError("Could not locate DEFAULT_QUESTION_BANK in src/data/defaultQuestionBank.ts")

    current_bank = json.loads(m.group(1))
    replace_prefixes = ("q_tin6_ck1_dc_", "q_tin6_ck1_kt_", "q_tin7_ck1_dc_", "q_tin7_ck1_kt_")
    preserved_bank = [q for q in current_bank if not q.get("id", "").startswith(replace_prefixes)]
    final_bank = preserved_bank + new_questions

    prefix = orig_ts[:m.start(1)]
    suffix = orig_ts[m.end(1):]
    new_ts = prefix + json.dumps(final_bank, ensure_ascii=False, indent=2) + suffix

    with open(ts_path, "w", encoding="utf-8") as f:
        f.write(new_ts)
    print(f"Updated {ts_path}: {len(preserved_bank)} preserved + {len(new_questions)} new = {len(final_bank)} total")

    # Idempotently update server_data/db.json
    db_path = "server_data/db.json"
    if os.path.exists(db_path):
        with open(db_path, "r", encoding="utf-8") as f:
            db = json.load(f)
        db["bank"] = final_bank
        with open(db_path, "w", encoding="utf-8") as f:
            json.dump(db, f, ensure_ascii=False, indent=2)
        print(f"Updated {db_path}: bank count = {len(db['bank'])}")

    print("\nBreakdown by (grade, subject, term, type):")
    counts = Counter((q.get('grade'), q.get('subject'), q.get('term'), q.get('type')) for q in final_bank)
    for k, v in sorted(counts.items(), key=lambda x: str(x[0])):
        print(f"  {k} -> {v}")


if __name__ == "__main__":
    main()
