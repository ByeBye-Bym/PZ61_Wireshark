"use strict";
const http = require("node:http");
const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "GET" && url.pathname === "/api/hello") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    return res.end(JSON.stringify({ message: "Привет, Wireshark!", id: 7 }));
  }
  if (req.method === "POST" && url.pathname === "/api/echo") {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    return req.on("end", () => {
      res.writeHead(201, { "Content-Type": "application/json; charset=utf-8" });
      res.end(JSON.stringify({ received: body }));
    });
  }
  res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify({ error: "Not Found" }));
});
server.listen(30561, "127.0.0.1", () =>
  console.log("Трафик: http://127.0.0.1:30561"),
);
