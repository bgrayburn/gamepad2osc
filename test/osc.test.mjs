import assert from "node:assert/strict";
import { createServer } from "node:http";
import { once } from "node:events";
import test from "node:test";
import OSC from "osc-js";

test(
  "sends a gamepad-style OSC message over WebSocket",
  { timeout: 5000 },
  async (t) => {
    const host = "127.0.0.1";
    const http = createServer();
    const server = new OSC({
      plugin: new OSC.WebsocketServerPlugin({ server: http }),
    });
    server.open();
    t.after(() => {
      server.close();
      http.close();
    });

    http.listen(0, host);
    await once(http, "listening", { signal: t.signal });
    const client = new OSC();
    t.after(() => client.close());

    const received = new Promise((resolve) =>
      server.on("/gamepad/axis", resolve),
    );
    await new Promise((resolve, reject) => {
      client.on("open", resolve);
      client.on("error", reject);
      client.open({ host, port: http.address().port });
    });
    client.send(new OSC.Message("/gamepad/axis", 0.5));

    assert.deepEqual((await received).args, [0.5]);
  },
);
