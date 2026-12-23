// Skill tags are derived from the resume skills in resumeData.js so the two cannot drift apart.
import { technicalSkills } from './resumeData.js';

// Split on commas that are not inside parentheses, e.g. "AWS (Bedrock, Lambda), Docker".
const splitSkills = (items) => items.split(/,\s*(?![^()]*\))/);

export const skillCategories = technicalSkills.map(({ category, items }) => ({
  title: category,
  skills: splitSkills(items).map((name) => ({ name })),
}));
