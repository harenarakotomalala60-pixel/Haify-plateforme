import { curriculum } from "../src/data/curriculum.js";

const expectedDomains = 6;
const expectedLessonsPerDomain = 16;
const expectedAssessments = 42;
const errors = [];

if (curriculum.domains.length !== expectedDomains) errors.push("Expected six domains.");
if (curriculum.lessons.length !== expectedDomains * expectedLessonsPerDomain) errors.push("Expected 96 lessons.");
for (const domain of curriculum.domains) {
  const count = curriculum.lessons.filter((lesson) => lesson.domain_slug === domain.slug).length;
  if (count !== expectedLessonsPerDomain) errors.push(domain.slug + ": expected 16 lessons, got " + count);
}
if (curriculum.assessments.length !== expectedAssessments) errors.push("Expected 42 assessments.");
for (const exam of curriculum.assessments.filter((item) => item.kind === "final")) {
  if (exam.questions.length !== 7) errors.push(exam.title + ": final exam must contain seven questions.");
}
for (const lesson of curriculum.lessons) {
  for (const field of ["title", "summary", "content_md", "exercise", "correction"]) {
    if (!lesson[field] || !String(lesson[field]).trim()) errors.push("Missing " + field + " in " + lesson.title);
  }
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("HAIFY curriculum valid: 6 domains, 96 lessons, 36 monthly assessments and 6 final exams.");
