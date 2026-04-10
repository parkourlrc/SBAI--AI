import { describe, expect, it } from 'vitest';
import { mergeScores, rankPersonas } from './lib';
import { personaOrder, questions } from './data';

describe('mergeScores', () => {
  it('returns zero scores for empty answers', () => {
    const scores = mergeScores([], questions);
    expect(scores.gpt).toBe(0);
    expect(scores.claude).toBe(0);
  });

  it('adds expected scores for first question first option', () => {
    const scores = mergeScores([0], questions);
    expect(scores.claude).toBe(3);
    expect(scores.kimi).toBe(1);
    expect(scores.qwen).toBe(1);
  });

  it('boosts openclaw on the tenth question fourth option', () => {
    const scores = mergeScores([0,0,0,0,0,0,0,0,0,3], questions);
    expect(scores.openclaw).toBeGreaterThanOrEqual(2);
  });
});

describe('rankPersonas', () => {
  it('sorts by descending score', () => {
    const ranking = rankPersonas(mergeScores([1,1,1], questions));
    expect(ranking[0].score).toBeGreaterThanOrEqual(ranking[1].score);
  });

  it('preserves default order on ties', () => {
    const tied = personaOrder.reduce((acc, id) => {
      acc[id] = 1;
      return acc;
    }, {} as Record<(typeof personaOrder)[number], number>);
    const ranking = rankPersonas(tied);
    expect(ranking[0].id).toBe(personaOrder[0]);
  });
});
