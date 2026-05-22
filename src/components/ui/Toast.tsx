type ToastProps = {
  title?: string;
};

export function Toast({ title = "Toast" }: ToastProps) {
  return (
    <section className="Toast">
      <h2>{title}</h2>
      <p>This area represents the Toast feature in the Hotdock demo web app.</p>
    </section>
  );
}
