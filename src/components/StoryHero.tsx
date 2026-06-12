interface Props {
  company: string;
}

export default function StoryHero({
  company,
}: Props) {
  return (
    <section className="mb-20">
      <p className="uppercase tracking-widest text-zinc-500">
        Stock Story
      </p>

      <h1 className="text-6xl font-bold mt-4">
        The Story of {company}
      </h1>

      <p className="mt-6 text-xl text-zinc-400">
        A narrative exploration of the
        company, its origins, growth,
        challenges, and future.
      </p>
    </section>
  );
}