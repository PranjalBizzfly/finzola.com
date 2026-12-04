import { Errors, validate } from "./validation";

// Shared by the form API routes: check the data and report errors field by field.
export async function checkForm(request: Request, rules: Parameters<typeof validate>[0]) {
  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return Response.json({ ok: false, errors: {} satisfies Errors }, { status: 400 });
  }
  const errors = validate(rules, body as Record<string, unknown>);
  const ok = Object.keys(errors).length === 0;
  return Response.json({ ok, errors }, { status: ok ? 200 : 422 });
}
