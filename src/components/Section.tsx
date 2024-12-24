interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode
  variant?: "default" | "muted"
}

export function Section({
  children,
  variant = "default",
  className,
  ...props
}: SectionProps) {
  return (
    <section
      className={`relative overflow-hidden ${
        variant === "muted" ? "bg-slate-50" : "bg-white"
      } py-20`}
      {...props}
    >
      <div className="container relative mx-auto px-4">
        {children}
      </div>
    </section>
  )
}

