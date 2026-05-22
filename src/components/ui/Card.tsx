type CardProps = {
  title?: string;
};

export function Card({ title = "Card" }: CardProps) {
  return (
    <section className="Card">
      <h2>{title}</h2>
      <p>This area represents the Card feature in the Hotdock demo web app.</p>
    </section>
  );
}
