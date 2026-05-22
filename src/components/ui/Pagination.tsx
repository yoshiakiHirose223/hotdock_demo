type PaginationProps = {
  title?: string;
};

export function Pagination({ title = "Pagination" }: PaginationProps) {
  return (
    <section className="Pagination">
      <h2>{title}</h2>
      <p>This area represents the Pagination feature in the Hotdock demo web app.</p>
    </section>
  );
}
