type GitProviderStepProps = {
  title?: string;
};

export function GitProviderStep({ title = "GitProviderStep" }: GitProviderStepProps) {
  return (
    <section className="GitProviderStep">
      <h2>{title}</h2>
      <p>This area represents the GitProviderStep feature in the Hotdock demo web app.</p>
    </section>
  );
}
