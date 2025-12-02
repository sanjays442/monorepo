export const nowISO = () => new Date().toISOString();

export type ApiResponse<T> = { data: T; timestamp: string };
