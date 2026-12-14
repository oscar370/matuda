export class AppError extends Error {
  constructor(message?: string, options?: ErrorOptions) {
    super(message, options);
  }
}

export class UnexpectedError extends AppError {
  constructor(options: ErrorOptions) {
    super("An unexpected error ocurred", options);
  }
}

export function notifyError(error: unknown) {
  const appError =
    error instanceof AppError ? error : new UnexpectedError({ cause: error });

  // Show toast with appError.message

  console.error(appError.cause);
}
