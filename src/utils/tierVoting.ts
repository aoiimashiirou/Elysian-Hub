export type TierGrade = 'S+' | 'S' | 'A' | 'B' | 'C';

export const TIER_GRADES: readonly TierGrade[] = ['S+', 'S', 'A', 'B', 'C'] as const;

const GRADE_SCORE: Record<TierGrade, number> = {
  'S+': 5,
  S: 4,
  A: 3,
  B: 2,
  C: 1,
};

export interface TierConsensus {
  grade: TierGrade | null; // null means Unranked (no community votes yet)
  voteCount: number;
  label: string;
}

/**
 * Computes community consensus tier strictly from submitted votes.
 * Returns grade: null ('—') when zero votes have been cast so entries start unranked.
 */
export function computeCommunityTier(
  entryKey: string,
  votesMap: Record<string, TierGrade>
): TierConsensus {
  const userVote = votesMap[entryKey];
  if (!userVote) {
    return {
      grade: null,
      voteCount: 0,
      label: 'Unranked',
    };
  }
  const score = GRADE_SCORE[userVote];
  let grade: TierGrade = 'C';
  if (score >= 4.5) grade = 'S+';
  else if (score >= 3.5) grade = 'S';
  else if (score >= 2.5) grade = 'A';
  else if (score >= 1.5) grade = 'B';

  return {
    grade,
    voteCount: 1,
    label: `${grade} (1 vote)`,
  };
}

/**
 * Toggles a tier vote: clicking the currently selected grade clears the vote
 * back to unranked; clicking a new grade records/updates the vote.
 */
export function toggleTierVote(
  votesMap: Record<string, TierGrade>,
  entryKey: string,
  grade: TierGrade
): Record<string, TierGrade> {
  if (votesMap[entryKey] === grade) {
    const next = { ...votesMap };
    delete next[entryKey];
    return next;
  }
  return { ...votesMap, [entryKey]: grade };
}
