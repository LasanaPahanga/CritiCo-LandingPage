import type { IncomingMessage } from "node:http";

// Reads a form post as plain fields. The site's forms send multipart FormData (the kit's form script);
// JSON and urlencoded bodies are read too. Files starting with "_" are not routes on Vercel.
export async function readFields(req: IncomingMessage): Promise<Record<string, string>> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
  const body = Buffer.concat(chunks);
  const type = String(req.headers["content-type"] ?? "");

  if (type.includes("application/json")) {
    const data = JSON.parse(body.toString("utf8") || "{}") as Record<string, unknown>;
    return Object.fromEntries(Object.entries(data).map(([k, v]) => [k, typeof v === "string" ? v : ""]));
  }

  // multipart/form-data and application/x-www-form-urlencoded, parsed by the web Request API
  const form = await new Request("http://localhost/", { method: "POST", headers: { "content-type": type }, body }).formData();
  const fields: Record<string, string> = {};
  form.forEach((value, key) => {
    if (typeof value === "string") fields[key] = value;
  });
  return fields;
}
