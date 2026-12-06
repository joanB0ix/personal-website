interface PageHeaderProps {
  kicker: string;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export function PageHeader({
  kicker,
  title,
  description,
  action,
}: PageHeaderProps) {
  return (
    <header className="mb-10 flex flex-col justify-between gap-4 border-b border-border pb-8 sm:flex-row sm:items-end">
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          {kicker}
        </p>
        <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight text-fg">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-7 text-fg-muted">
          {description}
        </p>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </header>
  );
}
