import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-interview-simulator",
  "title": "AI Interview Simulator - Run realistic behavioral, technical, and case mock interviews with STAR rubrics and feedback | Mô phỏng phỏng vấn tuyển dụng thực tế theo vị trí kèm chấm điểm STAR và gợi ý cải thiện",
  "description": "Run realistic behavioral, technical, and case mock interviews with STAR rubrics and feedback. Mô phỏng phỏng vấn tuyển dụng thực tế theo vị trí kèm chấm điểm STAR và gợi ý cải thiện. Target: Job Seekers, Students / Ứng viên, Sinh viên.",
  "prompts": [
    "Practice a live, turn-by-turn mock interview for a specific job title, company, or internship",
    "Generate a full interview preparation pack with likely questions and model answer outlines",
    "Get structured feedback on a drafted behavioral, technical, or case-study response"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

export function formatPromptChecklist(): string {
  return SKILL_SPEC.prompts.map((p, i) => `${i + 1}. [ ] ${p}`).join("\n");
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
