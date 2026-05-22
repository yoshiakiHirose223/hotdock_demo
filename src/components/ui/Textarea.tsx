type TextareaProps = {
  title?: string;
};

export function Textarea({ title = "Textarea" }: TextareaProps) {
  return (
    <section className="Textarea">
      <h2>{title}</h2>
      <p>This area represents the Textarea feature in the Hotdock demo web app.</p>
    </section>
  );
}
