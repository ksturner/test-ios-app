const port = Number(process.env.PORT ?? 3021);
const hostname = process.env.HOST ?? "0.0.0.0";

const server = Bun.serve({
  hostname,
  port,
  fetch(req) {
    const url = new URL(req.url);

    if (url.pathname === "/health") {
      return Response.json({
        ok: true,
        service: "server",
        timestamp: new Date().toISOString(),
      });
    }

    return Response.json({
      message: "test-ios-app server is running",
    });
  },
});

console.log(`Server listening on http://${hostname}:${server.port}`);
