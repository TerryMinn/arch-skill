export type ServerActionResponseType<T> = {
  data: T | null;
  error: string | null;
  message: string;
  statusCode: number;
  success: boolean;
};
