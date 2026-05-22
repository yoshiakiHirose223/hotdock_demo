type ProfileFormProps = {
  title?: string;
};

export function ProfileForm({ title = "ProfileForm" }: ProfileFormProps) {
  return (
    <section className="ProfileForm">
      <h2>{title}</h2>
      <p>This area represents the ProfileForm feature in the Hotdock demo web app.</p>
    </section>
  );
}
