import { personaOrder, personas, type PersonaId, type Question } from './data';

export function mergeScores(answers: number[], questions: Question[]) {
  const total = Object.fromEntries(personaOrder.map((id) => [id, 0])) as Record<PersonaId, number>;
  answers.forEach((choiceIndex, questionIndex) => {
    const option = questions[questionIndex]?.options?.[choiceIndex];
    if (!option) return;
    Object.entries(option.scores).forEach(([id, score]) => {
      total[id as PersonaId] += Number(score || 0);
    });
  });
  return total;
}

export function rankPersonas(scoreMap: Record<PersonaId, number>) {
  return [...personaOrder]
    .sort((a, b) => {
      const diff = scoreMap[b] - scoreMap[a];
      if (diff !== 0) return diff;
      return personaOrder.indexOf(a) - personaOrder.indexOf(b);
    })
    .map((id) => ({ ...personas[id], score: scoreMap[id] }));
}
