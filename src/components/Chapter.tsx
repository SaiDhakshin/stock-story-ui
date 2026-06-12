import ReactMarkdown from "react-markdown";

interface Props {
  title: string;
  content: string;
}

export default function Chapter({
  title,
  content,
}: Props) {
  return (
    <section className="mb-20">
      <h2 className="text-4xl font-bold mb-8">
        {title}
      </h2>

      <div className="prose prose-invert max-w-none">
        <ReactMarkdown>
          {content}
        </ReactMarkdown>
      </div>
    </section>
  );
}