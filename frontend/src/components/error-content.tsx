import type { ErrorComponentProps } from "@tanstack/react-router";
import { useEffect } from "react";

// `reset` is not used yet: the Solid version had no retry action.
export function ErrorContent(props: ErrorComponentProps) {
  useEffect(() => {
    console.error(props.error);
  }, [props.error]);

  return <div>An unexpected error occurred</div>;
}
