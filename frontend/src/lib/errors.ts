import { toast } from "@heroui/react";

export class AppError extends Error {
  constructor(message?: string, options?: ErrorOptions) {
    super(message, options);
  }
}

export class UnexpectedError extends AppError {
  constructor(options: ErrorOptions) {
    super("An unexpected error occurred", options);
  }
}

export function notifyError(error: unknown, message?: string) {
  const appError =
    error instanceof AppError ? error : new UnexpectedError({ cause: error });

  toast.danger(message ?? appError.message);

  console.error(appError.cause ?? appError);
}
