import {cases, categories} from './scenarios.js';

export function sanitize(value) {
  if (!Array.isArray(value)) return [];
  return value.filter(row => {
    const item = cases.find(c => c.id === row?.id);
    return item && Number.isInteger(row.answer) && item.choices[row.answer]
      && Number.isSafeInteger(row.time) && row.time > 0 && row.time <= 8640000000000000;
  });
}
export const isCorrect = row => cases.find(c => c.id === row.id).correct === row.answer;
export const percent = (n, total) => total ? Math.round(n / total * 100) : 0;

export function summarize(rows) {
  const latest = new Map(rows.map(row => [row.id, row]));
  const answers = [...latest.values()];
  const right = answers.filter(isCorrect).length;
  const byCategory = categories.map((_, i) => {
    const subset = answers.filter(row => cases.find(c => c.id === row.id).category === i);
    return {total: subset.length, right: subset.filter(isCorrect).length};
  });
  return {latest, right, total:latest.size, points:right*10, accuracy:percent(right,latest.size), byCategory};
}

// Новые задачи идут первыми, затем ошибки, затем уже решённые.
export function training(rows) {
  const {latest} = summarize(rows);
  const priority = c => latest.has(c.id) ? Number(isCorrect(latest.get(c.id)))+1 : 0;
  const shuffled = [...cases];
  for(let i=shuffled.length-1; i>0; i--) {
    const j=Math.floor(Math.random()*(i+1));
    [shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];
  }
  return shuffled.sort((a,b)=>priority(a)-priority(b)).slice(0,6);
}
