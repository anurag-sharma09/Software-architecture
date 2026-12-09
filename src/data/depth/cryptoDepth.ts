import type { TopicDepthContent } from '../syllabusData';
import { CRYPTO_DEPTH_U1_U2 } from './cryptoDepthU1U2';
import { CRYPTO_DEPTH_U3_U5 } from './cryptoDepthU3U5';

export const CRYPTO_DEPTH: Record<string, TopicDepthContent> = {
  ...CRYPTO_DEPTH_U1_U2,
  ...CRYPTO_DEPTH_U3_U5,
};
