export const API_CONFIG = {
  useMocks:
    process.env.NODE_ENV === "development" || !process.env.NEXT_PUBLIC_API_URL,
  baseUrl: process.env.NEXT_PUBLIC_API_URL ?? "",
  timeout: 10000,
};
