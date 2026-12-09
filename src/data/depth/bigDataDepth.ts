import type { TopicDepthContent } from '../syllabusData';
import { BIG_DATA_DEPTH_U1_U2 } from './bigDataDepthU1U2';
import { BIG_DATA_DEPTH_U3_U5 } from './bigDataDepthU3U5';

export const BIG_DATA_DEPTH: Record<string, TopicDepthContent> = {
  ...BIG_DATA_DEPTH_U1_U2,
  ...BIG_DATA_DEPTH_U3_U5,
};
