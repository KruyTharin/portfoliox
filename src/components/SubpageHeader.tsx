export function SubpageHeader({ title, description }: { title: string; description: string }) {
  return (
    <div className="mb-12">
      <h1>{title}</h1>
      <p className="text-foreground/75">{description}</p>
    </div>
  );
}
