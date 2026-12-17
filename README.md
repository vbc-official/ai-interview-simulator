# AI Interview Simulator

> **EN:** Run realistic behavioral, technical, and case mock interviews with STAR rubrics and feedback | **VI:** Mô phỏng phỏng vấn tuyển dụng thực tế theo vị trí kèm chấm điểm STAR và gợi ý cải thiện
> **Target Users / Đối tượng:** Job Seekers, Students / Ứng viên, Sinh viên | **Group:** Global Bilingual | **Categories:** `Education, Business`

Run realistic behavioral, technical, and case mock interviews with STAR rubrics and feedback. Mô phỏng phỏng vấn tuyển dụng thực tế theo vị trí kèm chấm điểm STAR và gợi ý cải thiện.

---

## When to Use / Khi nào sử dụng

- Practice a live, turn-by-turn mock interview for a specific job title, company, or internship.
- Generate a full interview preparation pack with likely questions and model answer outlines.
- Get structured feedback on a drafted behavioral, technical, or case-study response.
- Prepare for tricky interview moments: career gaps, weaknesses, salary expectations, or "Do you have any questions for us?".
- Luyện tập phỏng vấn mô phỏng từng lượt hỏi - đáp cho một vị trí, công ty hoặc kỳ thực tập cụ thể.

## Workflow / Quy trình thực hiện

1. **Session Calibration (Thiết lập phiên phỏng vấn)**
2. **Adaptive Questioning & Probing (Đặt câu hỏi & Đào sâu)**
3. **STAR Rubric Scoring (Chấm điểm theo khung STAR)**
4. **Upgraded Model Answer (Gợi ý nâng cấp câu trả lời)**
5. **Closing & Salary Coaching (Đàm phán lương & Câu hỏi cuối buổi)**

## Inside This Skill / Tài liệu bên trong

- [skills/ai-interview-simulator/SKILL.md](./skills/ai-interview-simulator/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-interview-simulator/references/templates.md](./skills/ai-interview-simulator/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-interview-simulator.git
```

### Antigravity (Plugin)
Copy `ai-interview-simulator/` into your plugins directory / Chép thư mục `ai-interview-simulator/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-interview-simulator\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-interview-simulator/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-interview-simulator/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-interview-simulator/SKILL.md` and bilingual templates in `skills/ai-interview-simulator/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Practice a live, turn-by-turn mock interview for a specific job title, company, or internship"*
- *"Generate a full interview preparation pack with likely questions and model answer outlines"*
- *"Get structured feedback on a drafted behavioral, technical, or case-study response"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
