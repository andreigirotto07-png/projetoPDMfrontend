import { headers } from "next/headers";

export async function POST(request: Request) {
  const requestHeaders = await headers();
  const body = await request.text();

  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/ai`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Cookie: requestHeaders.get("cookie") ?? "",
      "x-vercel-ai-ui-message-stream":
        requestHeaders.get("x-vercel-ai-ui-message-stream") ?? "v1",
    },
    body,
    cache: "no-store",
  });

  return new Response(response.body, {
    status: response.status,
    headers: {
      "Content-Type": response.headers.get("content-type") ?? "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      "X-Accel-Buffering": "no",
    },
  });
}
