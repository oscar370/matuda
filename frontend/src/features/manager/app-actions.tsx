import { CleanApp } from "./clean-app";

export function AppActions() {
  return (
    <section className="flex flex-col items-start gap-2">
      <h2 className="font-bold">App actions</h2>

      <CleanApp />
    </section>
  );
}
