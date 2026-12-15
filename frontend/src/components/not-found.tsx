import { buttonVariants } from "@heroui/react";
import { Link } from "@tanstack/react-router";

export function NotFound() {
  return (
    <main className="flex h-dvh w-full flex-col items-center justify-center gap-2">
      <span>Page not found</span>
      <Link to="/" className={buttonVariants({ variant: "secondary" })}>
        Go home
      </Link>
    </main>
  );
}
