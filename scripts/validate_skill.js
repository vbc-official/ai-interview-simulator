#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
