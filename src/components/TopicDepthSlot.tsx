import { useContext } from 'react';
import { getTopicDepth } from '../data/depth';
import type { ReadingMode, SubjectId } from '../data/syllabusData';
import { TopicActionsContext } from './StudyPrimitives';
import { TopicDepthSection } from './TopicDepthSection';

export function TopicDepthSlot({
  subjectId,
  topicId,
  readingMode,
}: {
  subjectId: SubjectId;
  topicId: string;
  readingMode: ReadingMode;
}) {
  const ctx = useContext(TopicActionsContext);
  const depth = getTopicDepth(subjectId, topicId);
  if (!depth) {
    return null;
  }

  return (
    <TopicDepthSection
      depth={depth}
      readingMode={readingMode}
      onJumpToTopic={ctx.onJumpToTopic}
    />
  );
}
