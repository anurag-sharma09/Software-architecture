import type { SubjectId, TopicDepthContent } from '../syllabusData';
import { BIG_DATA_DEPTH } from './bigDataDepth';
import { CRYPTO_DEPTH } from './cryptoDepth';
import { CS701_DEPTH } from './cs701Depth';

export const SUBJECT_DEPTH: Record<SubjectId, Record<string, TopicDepthContent>> = {
  cs701: CS701_DEPTH,
  cs702d: BIG_DATA_DEPTH,
  cs703a: CRYPTO_DEPTH,
};

export function getTopicDepth(subjectId: SubjectId, topicId: string): TopicDepthContent | undefined {
  return SUBJECT_DEPTH[subjectId]?.[topicId];
}
