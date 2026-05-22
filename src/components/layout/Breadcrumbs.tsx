type BreadcrumbsProps = {
  title?: string;
};

export function Breadcrumbs({ title = "Breadcrumbs" }: BreadcrumbsProps) {
  return (
    <section className="Breadcrumbs">
      <h2>{title}</h2>
      <p>This area represents the Breadcrumbs feature in the Hotdock demo web app.</p>
    </section>
  );
}
