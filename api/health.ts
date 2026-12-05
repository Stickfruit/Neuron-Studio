interface HealthResponse {
  status?: (code: number) => HealthResponse;
  json?: (body: unknown) => void;
  statusCode: number;
  setHeader: (name: string, value: string) => void;
  end: (chunk?: string) => void;
}

export default function handler(_req: unknown, res: HealthResponse) {
  if (typeof res.status === "function") {
    const next = res.status(200);
    if (typeof next.json === "function") {
      next.json({ ok: true });
      return;
    }
  }
  res.statusCode = 200;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify({ ok: true }));
}
