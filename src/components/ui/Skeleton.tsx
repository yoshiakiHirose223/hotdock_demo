type SkeletonProps = {
  title?: string;
};

export function Skeleton({ title = "Skeleton" }: SkeletonProps) {
  return (
    <section className="Skeleton">
      <h2>{title}</h2>
      <p>This area represents the Skeleton feature in the Hotdock demo web app.</p>
    </section>
  );
}
