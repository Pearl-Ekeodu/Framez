export class ValidationError extends Error {
  constructor(
    message: string,
    public readonly details?: { field: string; message: string }[],
  ) {
    super(message);
    this.name = 'ValidationError';
  }
}

export class AuthenticationError extends Error {
  constructor(message = 'You must be logged in to perform this action.') {
    super(message);
    this.name = 'AuthenticationError';
  }
}
