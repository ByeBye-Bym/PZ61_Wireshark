"use strict";
const http = require("node:http");
function request(method, path, body = "") {
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        hostname: "127.0.0.1",
        port: 30561,
        path,
        method,
        headers: body
          ? {
              "Content-Type": "text/plain; charset=utf-8",
              "Content-Length": Buffer.byteLength(body),
            }
          : {},
      },
      (res) => {
        let data = "";
        res.setEncoding("utf8");
        res.on("data", (chunk) => (data += chunk));
        res.on("end", () => {
          console.log(method, path, "=>", res.statusCode, data);
          resolve();
        });
      },
    );
    req.on("error", reject);
    req.end(body);
  });
}
async function main() {
  await request("GET", "/api/hello");
  await request("GET", "/api/missing");
  await request("POST", "/api/echo", "network-lab");
  console.log("Запросы завершены. Проверьте фильтр tcp.port == 30561");
}
main().catch((e) => {
  console.error(e.message);
  process.exitCode = 1;
});
