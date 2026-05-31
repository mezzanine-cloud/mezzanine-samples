// Health endpoint the deploy workflow probes. Returns instantly with no
// downstream deps — true "is the process up and serving" check.
export function GET() {
  return Response.json({ ok: true, version: 'v1' });
}
