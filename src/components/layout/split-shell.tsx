export interface SplitShellProps {
  spine: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

/** Two-column desktop frame with a pinned left spine and scrolling editorial canvas. */
export function SplitShell({ spine, children, footer }: SplitShellProps) {
  return (
    <div className="mx-auto min-h-dvh max-w-6xl lg:grid lg:grid-cols-[304px_minmax(0,1fr)]">
      {spine}
      <div className="flex min-h-dvh min-w-0 flex-col px-5 pt-8 pb-10 sm:px-8 lg:px-14 lg:py-12">
        <main
          id="main-content"
          tabIndex={-1}
          className="flex-1 focus:outline-none"
        >
          <div className="max-w-2xl">{children}</div>
        </main>
        {footer ? <div className="max-w-2xl">{footer}</div> : null}
      </div>
    </div>
  );
}
