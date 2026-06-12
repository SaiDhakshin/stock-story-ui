interface TimelineItem {
  year: string;
  event: string;
}

interface Props {
  timeline: TimelineItem[];
}

export default function StoryTimeline({
  timeline,
}: Props) {
  return (
    <section className="mb-20">

      <h2 className="text-4xl font-bold mb-10">
        Timeline
      </h2>

      <div className="border-l border-zinc-700 pl-6">

        {timeline.map((item) => (
          <div
            key={`${item.year}-${item.event}`}
            className="mb-10"
          >
            <h3 className="font-bold text-xl">
              {item.year}
            </h3>

            <p className="text-zinc-300 mt-2">
              {item.event}
            </p>
          </div>
        ))}

      </div>

    </section>
  );
}