import type { ErrorComponentProps } from "@tanstack/react-router";
import { useEffect } from "react";

export function ErrorContent(props: ErrorComponentProps) {
  useEffect(() => {
    console.error(props.error);
  }, [props.error]);

  return <div>An unexpected error occurred</div>;
}
