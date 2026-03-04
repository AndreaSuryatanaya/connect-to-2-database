export interface BaseResponse<T, M = unknown> {
  statusCode: number;
  message: string;
  data?: T;
  meta?: M;
}
