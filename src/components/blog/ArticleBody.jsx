export default function ArticleBody({ article }) {
  return (
    <div className="max-w-[720px]">
      <p className="text-[19px] leading-relaxed text-foreground/80">{article.intro}</p>
      {article.sections.map((section) => (
        <section key={section.h2} className="mt-12">
          <h2 className="font-display text-[clamp(1.8rem,2.8vw,2.5rem)] leading-[1.05]">{section.h2}</h2>
          {section.p?.map((text) => (
            <p key={text} className="mt-4 text-[16px] leading-relaxed text-foreground/75">
              {text}
            </p>
          ))}
          {section.list && (
            <ul className="mt-5 space-y-3">
              {section.list.map((item) => (
                <li key={item} className="flex gap-3 text-[16px] leading-relaxed text-foreground/75">
                  <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}