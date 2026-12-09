import type { TopicDepthContent } from '../syllabusData';
import { CS701_DEPTH_U1_U2 } from './cs701DepthU1U2';
import { CS701_DEPTH_U3_U5 } from './cs701DepthU3U5';

export const CS701_DEPTH: Record<string, TopicDepthContent> = {
  ...CS701_DEPTH_U1_U2,
  ...CS701_DEPTH_U3_U5,
};
