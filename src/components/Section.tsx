// EDIT: SHARED SECTION LAYOUT — adjust spacing for all content sections here.
export function Section({
  id,
  title,
  intro,
  children,
  className = "",
}: {
  id: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`px-6 py-24 sm:px-10 md:pl-10 md:pr-28 lg:pl-16 lg:pr-32 ${className}`}>
      <div className="mx-auto max-w-6xl">
        <h2 id={`${id}-title`} className="text-4xl sm:text-5xl">
          {title}
        </h2>
        {intro && <p className="mt-4 max-w-xl text-dim">{intro}</p>}
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
