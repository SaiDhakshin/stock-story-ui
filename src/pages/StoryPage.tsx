import StoryLayout from "../layouts/StoryLayout";

import StoryHero from "../components/StoryHero";
import ExecutiveSummary from "../components/ExecutiveSummary";
import Chapter from "../components/Chapter";
import StoryTimeline from "../components/StoryTimeline";

export default function StoryPage({
  research,
}: any) {
  if (!research) return null;

  return (
    <StoryLayout>

      <StoryHero
        company={research.company}
      />

      <ExecutiveSummary
        summary={research.summary}
      />

      <Chapter
        title="The Beginning"
        content={research.story}
      />

      <StoryTimeline
        timeline={research.timeline}
      />

      <Chapter
        title="The Moat"
        content={research.moat}
      />

      <Chapter
        title="The Risks"
        content={research.risks}
      />

      <Chapter
        title="The Next Chapter"
        content={research.future}
      />

      <Chapter
        title="Full Research Memo"
        content={research.report}
      />

    </StoryLayout>
  );
}