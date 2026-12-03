export const customFetch: typeof fetch = async (input, init) => {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;
  const target =
    typeof input === "string" || input instanceof URL ? input.toString() : input.url;
  const url = new URL(target, baseUrl);

  return fetch(url, {
    ...init,
    credentials: "include",
  });
};
