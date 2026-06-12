import ReactMarkdown from "react-markdown";

interface Props {
  summary: string;
}

export default function ExecutiveSummary({
  summary,
}: Props) {
  return (
    <section className="mb-20 p-8 rounded-xl bg-zinc-900">

      <h2 className="text-3xl font-bold mb-6">
        Executive Summary
      </h2>

      <div className="prose prose-invert max-w-none">
        <ReactMarkdown>
          {summary}
        </ReactMarkdown>
      </div>

    </section>
  );
}