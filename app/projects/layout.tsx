export default function ProjectsLayout({
  children,
}: LayoutProps<"/projects">) {
  return (
    <section>
      <h2 className="px-8 pt-6 text-sm font-semibold uppercase tracking-wide text-zinc-400">
        Project area
      </h2>
      {children}
    </section>
  );
}
